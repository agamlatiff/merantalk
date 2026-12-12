import { useState, useMemo, useEffect, useRef, useCallback } from 'react'
import { useParams, useNavigate, useLocation } from 'react-router-dom'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowsClockwise,
  BookOpen,
  CaretDown,
  CaretLeft,
  CaretRight,
  Check,
  CheckCircle,
  Eye,
  EyeSlash,
  Lightbulb,
  ListBullets,
  LockSimple,
  SpeakerHigh,
  Target,
  WarningCircle,
  XCircle,
} from '@phosphor-icons/react'
import { AppLeftSidebar } from '@/shared/components/layout/left-sidebar/AppLeftSidebar'
import { AppTopBar } from '@/shared/components/layout/top-bar/AppTopBar'
import { Button3D } from '@/shared/components/ui/Button3D'
import { DidYouKnowCallout } from '@/shared/components/ui/DidYouKnowCallout'
import { Skeleton } from '@/shared/components/ui/Skeleton'
import { useUser } from '@/features/user/hooks/useUser'
import {
  curriculumService,
  CURRICULUM_QUERY_KEY,
  GRAMMAR_POINTS_QUERY_KEY,
} from '@/features/curriculum/services/curriculumService'
import type { GrammarPoint, UnitNodeResponse } from '@/features/curriculum/types/curriculum'
import { extractApiErrorMessage } from '@/shared/services/api'
import {
  useActiveLanguageCode,
  useActiveLanguageId,
} from '@/features/exercise/hooks/useActiveSpeechLocale'
import { resolveSpeechLocale } from '@/features/exercise/utils/exerciseHelpers'
import {
  formatCompactLevelLabel,
  getDefaultBeginnerLevel,
  getLanguageTrackConfig,
} from '@/shared/constants/languageCatalog'
import { audioService } from '@/shared/services/audioService'
import { triggerHaptic } from '@/shared/utils/haptics'
import {
  LEVEL_ACCENT_STYLES,
  DEFAULT_LEVEL_ACCENT,
  formatCategoryLabel,
  isGrammarPointDueForReview,
  renderCategoryIcon,
} from '@/features/curriculum/constants/grammarStyles'
import { resolveGrammarDidYouKnow } from '@/features/curriculum/constants/grammarDidYouKnow'
import { GRAMMAR_SLOT_PRESETS } from '@/features/curriculum/constants/grammarSlotPresets'
import { GrammarFormulaVisual } from '@/features/curriculum/components/GrammarFormulaVisual'
import { GrammarWordBreakdownSection } from '@/features/curriculum/components/GrammarWordBreakdownSection'
import { GrammarMiniQuizCard } from '@/features/curriculum/components/GrammarMiniQuizCard'
import { GrammarSlotPlayground } from '@/features/curriculum/components/GrammarSlotPlayground'
import { GrammarOutlineDrawer } from '@/features/curriculum/components/GrammarOutlineDrawer'
import { GuestLoginPromptModal } from '@/features/auth/components/GuestLoginPromptModal'
import { TierUpgradeBanner } from '@/shared/components/ui/TierUpgradeBanner'
import { checkLevelAccess, isUserPro } from '@/shared/utils/levelAccess'

type MobileWorkbenchTab = 'learn' | 'practice'

function resolveLinkedPracticeTarget(
  point: GrammarPoint | null,
  units?: UnitNodeResponse[]
) {
  if (!point?.practice_lesson_slug) return null
  const targetSlug = point.practice_lesson_slug.toLowerCase()
  for (const unit of units ?? []) {
    const match = (unit.lessons ?? []).find((l) => l.slug?.toLowerCase() === targetSlug)
    if (match) {
      return {
        lessonSlugOrId: match.slug || match.id,
        lessonTitle: match.title,
        unitOrder: unit.order_index,
        isUnlocked: match.is_unlocked,
      }
    }
  }
  return {
    lessonSlugOrId: point.practice_lesson_slug,
    lessonTitle: point.practice_lesson_title || 'Latihan Terkait',
    unitOrder: point.practice_unit_order || 0,
    isUnlocked: false,
  }
}

export const GrammarDetailPage = () => {
  const { id } = useParams<{ id: string }>()
  const targetId = (id ?? '').trim().toLowerCase()
  const navigate = useNavigate()
  const location = useLocation()
  const queryClient = useQueryClient()
  const { data: userData } = useUser()
  const isAuthenticated = Boolean(userData.isAuthenticated && userData.user)
  const userIdKey = userData.user?.id ?? 'anonymous'
  const activeLanguageCode = useActiveLanguageCode()
  const activeLanguageId = useActiveLanguageId()
  const effectiveLanguageCode =
    targetId.startsWith('en-') || targetId.startsWith('gp-en-')
      ? 'en-us'
      : targetId.startsWith('de-') || targetId.startsWith('gp-de-')
        ? 'de'
        : targetId.startsWith('zh-') || targetId.startsWith('gp-zh-')
          ? 'zh'
          : targetId.startsWith('fr-') || targetId.startsWith('gp-fr-')
            ? 'fr'
            : activeLanguageCode
  const trackConfig = getLanguageTrackConfig(effectiveLanguageCode)
  const speechLocale = resolveSpeechLocale(effectiveLanguageCode)
  const effectiveHtmlLang = trackConfig.htmlLang
  const isCefrGrammar = trackConfig.examFramework === 'CEFR'
  const defaultBeginnerLevel = getDefaultBeginnerLevel(effectiveLanguageCode)
  const levelFrameworkLabel = trackConfig.examFramework
  const readingToggleLabel = trackConfig.readingToggleLabel

  const [showRomaji, setShowRomaji] = useState(() => !isCefrGrammar)
  const [prevIsCefr, setPrevIsCefr] = useState(isCefrGrammar)
  const [playingExampleKey, setPlayingExampleKey] = useState<string | null>(null)
  const [isFormulaCopied, setIsFormulaCopied] = useState(false)
  const [checkError, setCheckError] = useState<string | null>(null)
  const [isGuestGrammarModalOpen, setIsGuestGrammarModalOpen] = useState(false)
  const [mobileTab, setMobileTab] = useState<MobileWorkbenchTab>(() =>
    location.hash === '#grammar-mini-quiz' ? 'practice' : 'learn'
  )
  const [isOutlineOpen, setIsOutlineOpen] = useState(false)
  const [prevTargetId, setPrevTargetId] = useState(targetId)
  const [prevHash, setPrevHash] = useState(location.hash)

  const copyTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const learningCardTopRef = useRef<HTMLDivElement | null>(null)

  if (isCefrGrammar !== prevIsCefr) {
    setPrevIsCefr(isCefrGrammar)
    setShowRomaji(!isCefrGrammar)
  }

  if (targetId !== prevTargetId) {
    setPrevTargetId(targetId)
    setPrevHash(location.hash)
    setPlayingExampleKey(null)
    setIsFormulaCopied(false)
    setCheckError(null)
    setMobileTab(location.hash === '#grammar-mini-quiz' ? 'practice' : 'learn')
    setIsOutlineOpen(false)
  } else if (location.hash !== prevHash) {
    setPrevHash(location.hash)
    if (location.hash === '#grammar-mini-quiz') {
      setMobileTab('practice')
    }
  }

  useEffect(() => {
    audioService.stopSpeech()
    if (copyTimerRef.current) {
      clearTimeout(copyTimerRef.current)
      copyTimerRef.current = null
    }
    return () => {
      audioService.stopSpeech()
      if (copyTimerRef.current) {
        clearTimeout(copyTimerRef.current)
        copyTimerRef.current = null
      }
    }
  }, [targetId])

  // Fetch all grammar points (shared TanStack cache with /grammar)
  const {
    data: grammarPoints = [],
    isLoading,
    isFetching,
    isError,
    refetch,
  } = useQuery({
    queryKey: [...GRAMMAR_POINTS_QUERY_KEY, userIdKey, effectiveLanguageCode],
    queryFn: ({ signal }) =>
      curriculumService.getGrammarPointsByFilter(effectiveLanguageCode, undefined, { signal }),
    staleTime: 1000 * 60 * 5,
  })

  const pointLevelHint = useMemo(() => {
    const found = grammarPoints.find(
      (p) => p.id === targetId || p.code?.toLowerCase() === targetId.toLowerCase()
    )
    return (found?.level_code ?? defaultBeginnerLevel).toUpperCase()
  }, [defaultBeginnerLevel, grammarPoints, targetId])

  const pointLevelAccess = useMemo(
    () =>
      checkLevelAccess(pointLevelHint, {
        isAuthenticated,
        isPro: isUserPro(userData.user),
      }),
    [pointLevelHint, isAuthenticated, userData.user]
  )

  // Fetch active curriculum tree for the matching level so linked lesson unlock is accurate
  const guestLanguageOverride = !isAuthenticated ? activeLanguageId : undefined
  const { data: curriculumData, isLoading: isCurriculumLoading } = useQuery({
    queryKey: [
      ...CURRICULUM_QUERY_KEY,
      userIdKey,
      guestLanguageOverride || 'active',
      pointLevelHint,
    ],
    queryFn: ({ signal }) =>
      curriculumService.getCurriculum(guestLanguageOverride, { signal }, pointLevelHint),
    enabled: grammarPoints.length > 0 && pointLevelAccess.allowed,
    staleTime: 1000 * 60 * 5,
  })

  const checkMutation = useMutation({
    mutationFn: ({
      pointKey,
      correctCount,
      totalQuestions,
    }: {
      pointKey: string
      correctCount: number
      totalQuestions: number
    }) =>
      curriculumService.submitGrammarCheck(pointKey, {
        correct_count: correctCount,
        total_questions: totalQuestions,
      }),
    onMutate: () => {
      setCheckError(null)
    },
    onSuccess: () => {
      setCheckError(null)
      void queryClient.invalidateQueries({ queryKey: [...GRAMMAR_POINTS_QUERY_KEY] })
    },
    onError: (err) => {
      setCheckError(
        extractApiErrorMessage(err, 'Gagal menyimpan hasil kuis. Coba lagi ya.')
      )
    },
  })

  // Match point by ID or code (case-insensitive)
  const currentPointIndex = useMemo(
    () =>
      grammarPoints.findIndex(
        (p) =>
          p.id.toLowerCase() === targetId ||
          p.code.toLowerCase() === targetId ||
          p.id.replace(/-/g, '').toLowerCase() === targetId.replace(/-/g, '')
      ),
    [grammarPoints, targetId]
  )

  const currentPoint: GrammarPoint | null =
    currentPointIndex >= 0 ? grammarPoints[currentPointIndex] : null

  // Sibling points within the same JLPT level for next/prev navigation & outline drawer
  const siblingPoints = useMemo(() => {
    if (!currentPoint) return []
    const level = (currentPoint.level_code ?? 'N5').toUpperCase()
    return grammarPoints.filter((p) => (p.level_code ?? 'N5').toUpperCase() === level)
  }, [grammarPoints, currentPoint])

  const siblingIndex = useMemo(() => {
    if (!currentPoint) return -1
    return siblingPoints.findIndex((p) => p.id === currentPoint.id)
  }, [siblingPoints, currentPoint])

  const understoodInLevel = useMemo(
    () => siblingPoints.filter((p) => p.is_understood).length,
    [siblingPoints]
  )
  const levelProgressPct =
    siblingPoints.length > 0 ? Math.round((understoodInLevel / siblingPoints.length) * 100) : 0

  const prevPoint = siblingIndex > 0 ? siblingPoints[siblingIndex - 1] : null
  const nextPoint =
    siblingIndex >= 0 && siblingIndex < siblingPoints.length - 1
      ? siblingPoints[siblingIndex + 1]
      : null

  const linkedPracticeTarget = resolveLinkedPracticeTarget(currentPoint, curriculumData?.units)

  const handlePlayExample = useCallback(
    (exampleKey: string, japaneseText: string, rate?: number) => {
      triggerHaptic('tap')
      if (playingExampleKey === exampleKey) {
        audioService.stopSpeech()
        setPlayingExampleKey(null)
        return
      }
      audioService.stopSpeech()
      setPlayingExampleKey(exampleKey)
      const clear = () => setPlayingExampleKey((prev) => (prev === exampleKey ? null : prev))
      audioService.speakLanguage(japaneseText, speechLocale, clear, clear, rate)
    },
    [playingExampleKey, speechLocale]
  )

  const handleCopyFormula = useCallback(async (formula: string) => {
    triggerHaptic('tap')
    try {
      if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(formula)
      }
      setIsFormulaCopied(true)
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current)
      copyTimerRef.current = setTimeout(() => {
        setIsFormulaCopied(false)
      }, 1500)
    } catch {
      // Degrade gracefully
    }
  }, [])

  const handleNavigatePoint = useCallback(
    (targetPoint: GrammarPoint) => {
      triggerHaptic('tap')
      audioService.stopSpeech()
      setPlayingExampleKey(null)
      setIsFormulaCopied(false)
      setCheckError(null)
      navigate(`/grammar/${encodeURIComponent(targetPoint.code || targetPoint.id)}`)
      window.scrollTo({ top: 0, behavior: 'smooth' })
    },
    [navigate]
  )

  const handleChangeMobileTab = useCallback((nextTab: MobileWorkbenchTab, shouldScroll = false) => {
    triggerHaptic('tap')
    audioService.stopSpeech()
    setPlayingExampleKey(null)
    setMobileTab(nextTab)
    if (shouldScroll && learningCardTopRef.current) {
      learningCardTopRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }, [])

  const levelCode = (currentPoint?.level_code ?? defaultBeginnerLevel).toUpperCase()
  const isPro = isUserPro(userData.user)
  const detailAccess = checkLevelAccess(levelCode, { isAuthenticated, isPro })
  const accent = LEVEL_ACCENT_STYLES[levelCode] ?? DEFAULT_LEVEL_ACCENT
  const guide = currentPoint?.learning_guide
  const examples = currentPoint?.examples ?? []
  const isDueForReview = Boolean(currentPoint && isGrammarPointDueForReview(currentPoint))
  const hasQuiz = Boolean(guide?.quiz && guide.quiz.length > 0)
  const hasPlayground = Boolean(
    currentPoint?.code && GRAMMAR_SLOT_PRESETS[currentPoint.code.toUpperCase()]
  )
  const hasInteractivePracticeRail = hasPlayground || hasQuiz
  const effectiveMobileTab: MobileWorkbenchTab =
    mobileTab === 'practice' && !hasInteractivePracticeRail ? 'learn' : mobileTab

  const hasExtraGuideDetails = Boolean(
    (guide?.when_to_use && guide.when_to_use.length > 0) ||
      (guide?.steps && guide.steps.length > 0)
  )

  useEffect(() => {
    if (!isLoading && currentPoint && location.hash === '#grammar-mini-quiz') {
      const target = document.getElementById('grammar-mini-quiz')
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' })
      }
    }
  }, [currentPoint, isLoading, location.hash, effectiveMobileTab])

  const renderPracticeCtaCard = () => (
    <div className="p-4 sm:p-5 rounded-2xl border border-blue-200/80 bg-gradient-to-br from-blue-600 to-indigo-700 text-white flex flex-col gap-3.5 shadow-2xs">
      <div className="space-y-1 min-w-0">
        <h3 className="font-brand font-black text-sm sm:text-base">
          {linkedPracticeTarget?.isUnlocked
            ? 'Siap Latihan di Kurikulum!'
            : 'Terapkan di Kurikulum'}
        </h3>
        <p className="text-xs text-blue-100 leading-relaxed">
          {linkedPracticeTarget
            ? `${
                linkedPracticeTarget.unitOrder > 0
                  ? `Unit ${linkedPracticeTarget.unitOrder} • `
                  : ''
              }${linkedPracticeTarget.lessonTitle}`
            : 'Terapkan pola ini langsung di sesi latihan menulis, mendengar, dan bicara.'}
        </p>
      </div>
      <div>
        <Button3D
          variant="white"
          size="sm"
          loading={isCurriculumLoading}
          loadingText="Memeriksa..."
          icon={
            linkedPracticeTarget && !linkedPracticeTarget.isUnlocked ? (
              <LockSimple weight="bold" className="w-4 h-4 text-blue-600" />
            ) : (
              <ArrowRight weight="bold" className="w-4 h-4 text-blue-600" />
            )
          }
          onClick={() => {
            triggerHaptic('tap')
            if (linkedPracticeTarget?.isUnlocked) {
              navigate(`/learn/${encodeURIComponent(linkedPracticeTarget.lessonSlugOrId)}`)
            } else {
              navigate('/curriculum')
            }
          }}
          className="text-blue-700 font-brand font-black w-full"
        >
          {linkedPracticeTarget?.isUnlocked
            ? 'Mulai Latihan'
            : linkedPracticeTarget && linkedPracticeTarget.unitOrder > 0
              ? `Lihat Unit ${linkedPracticeTarget.unitOrder}`
              : 'Buka Kurikulum'}
        </Button3D>
      </div>
    </div>
  )

  return (
    <div className="min-h-screen bg-[#FAFAF9] text-slate-900 font-sans flex selection:bg-blue-600/20">
      <AppLeftSidebar />

      <main className="flex-1 min-w-0 w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-5 pb-24 md:pb-12 space-y-5">
        <AppTopBar
          breadcrumbs={[
            { label: 'Beranda', to: '/curriculum' },
            { label: 'Panduan Grammar', to: `/grammar?level=${encodeURIComponent(levelCode)}` },
            {
              label: formatCompactLevelLabel(levelFrameworkLabel, levelCode),
              to: `/grammar?level=${encodeURIComponent(levelCode)}`,
            },
            ...(currentPoint ? [{ label: currentPoint.title }] : []),
          ]}
          breadcrumbRightSlot={
            <button
              type="button"
              onClick={() => {
                triggerHaptic('tap')
                setShowRomaji((prev) => !prev)
              }}
              aria-pressed={showRomaji}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-brand font-bold border transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${
                showRomaji
                  ? 'bg-blue-50 text-blue-700 border-blue-200'
                  : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
              }`}
            >
              {showRomaji ? (
                <Eye weight="fill" className="w-4 h-4 text-blue-600" />
              ) : (
                <EyeSlash weight="bold" className="w-4 h-4 text-slate-500" />
              )}
              <span>{readingToggleLabel}: {showRomaji ? 'Tampil' : 'Sembunyi'}</span>
            </button>
          }
        />

        {/* Loading state skeleton (2-column workbench) */}
        {isLoading && (
          <div
            role="status"
            aria-label="Memuat detail materi grammar"
            className="space-y-5"
          >
            <header className="space-y-2.5 pt-1">
              <div className="flex flex-wrap items-center justify-between gap-2.5">
                <div className="flex items-center gap-2">
                  <Skeleton tone="blue" className="h-5 w-16 rounded-md" />
                  <Skeleton tone="soft" className="h-4 w-28 rounded-md" />
                  <Skeleton tone="emerald" className="h-4 w-16 rounded-md" />
                </div>
                <Skeleton className="h-8 w-44 rounded-xl border border-slate-200/80" />
              </div>
              <Skeleton className="h-8 w-2/3 sm:w-1/2 rounded-xl" />
              <Skeleton tone="soft" className="h-4 w-4/5 max-w-2xl rounded-md" />
            </header>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
              <div className="lg:col-span-7 space-y-4">
                <div className="rounded-2xl bg-white border border-slate-200/90 p-4 sm:p-5 space-y-3 shadow-2xs">
                  <Skeleton tone="blue" className="h-3.5 w-32 rounded-md" />
                  <div className="flex flex-wrap gap-2">
                    <Skeleton tone="blue" className="h-12 w-24 rounded-xl" />
                    <Skeleton tone="emerald" className="h-12 w-28 rounded-xl" />
                    <Skeleton tone="amber" className="h-12 w-24 rounded-xl" />
                  </div>
                </div>

                <div className="rounded-2xl bg-white border border-slate-200/90 p-4 sm:p-5 space-y-3 shadow-2xs">
                  <Skeleton className="h-4.5 w-48 rounded-md" />
                  <Skeleton tone="soft" className="h-28 w-full rounded-xl" />
                  <Skeleton tone="soft" className="h-24 w-full rounded-xl" />
                </div>

                <div className="rounded-2xl bg-white border border-slate-200/90 p-4 sm:p-5 space-y-3 shadow-2xs">
                  <Skeleton className="h-4.5 w-40 rounded-md" />
                  <Skeleton tone="soft" className="h-20 w-full rounded-xl" />
                </div>
              </div>

              <div className="lg:col-span-5 space-y-4">
                <div className="rounded-2xl bg-white border border-slate-200/90 p-4 sm:p-5 space-y-3 shadow-2xs">
                  <Skeleton tone="blue" className="h-4 w-36 rounded-md" />
                  <Skeleton tone="soft" className="h-20 w-full rounded-xl" />
                  <div className="flex flex-wrap gap-1.5">
                    <Skeleton tone="blue" className="h-9 w-24 rounded-xl" />
                    <Skeleton tone="soft" className="h-9 w-24 rounded-xl" />
                  </div>
                </div>

                <div className="rounded-2xl bg-white border border-slate-200/90 p-4 sm:p-5 space-y-3 shadow-2xs">
                  <Skeleton tone="soft" className="h-4 w-36 rounded-md" />
                  <Skeleton tone="soft" className="h-40 w-full rounded-xl" />
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Error state */}
        {!isLoading && isError && !currentPoint && (
          <div className="max-w-xl mx-auto bg-rose-50/70 border-2 border-rose-200 rounded-3xl p-8 text-center space-y-4">
            <h2 className="font-brand font-black text-base sm:text-lg text-rose-800">
              Gagal Memuat Materi Grammar
            </h2>
            <p className="text-xs sm:text-sm text-rose-700">
              Periksa koneksi internet kamu lalu coba muat ulang halaman ini.
            </p>
            <Button3D
              variant="rose"
              size="sm"
              loading={isFetching}
              loadingText="Memuat..."
              onClick={() => void refetch()}
            >
              Coba Lagi
            </Button3D>
          </div>
        )}

        {/* Not Found state */}
        {!isLoading && !isError && !currentPoint && (
          <div className="max-w-xl mx-auto bg-white border-2 border-slate-200/90 rounded-3xl p-8 sm:p-12 text-center space-y-4 shadow-[0_4px_0_0_#E2E8F0]">
            <div className="w-16 h-16 rounded-2xl bg-amber-50 border border-amber-200 text-amber-600 flex items-center justify-center mx-auto">
              <BookOpen weight="duotone" className="w-8 h-8" />
            </div>
            <div className="space-y-1">
              <h2 className="font-brand font-black text-lg sm:text-xl text-slate-900">
                Materi Grammar Tidak Ditemukan
              </h2>
              <p className="text-xs sm:text-sm text-slate-500 max-w-md mx-auto">
                Materi yang kamu tuju mungkin telah dipindahkan atau kode pola tidak cocok.
              </p>
            </div>
            <Button3D
              variant="blue"
              size="sm"
              icon={<ArrowLeft weight="bold" className="w-4 h-4" />}
              onClick={() => navigate(`/grammar?level=${encodeURIComponent(defaultBeginnerLevel)}`)}
            >
              Kembali ke Daftar Grammar
            </Button3D>
          </div>
        )}

        {/* Tier Gate when user directly opens a locked grammar URL */}
        {!isLoading && currentPoint && !detailAccess.allowed && detailAccess.reason !== 'ok' && (
          <TierUpgradeBanner
            levelCode={levelCode}
            reason={detailAccess.reason}
            languageCode={activeLanguageCode}
            featureLabel="Materi Grammar"
            onSelectFreeLevel={() => navigate(`/grammar?level=${encodeURIComponent(defaultBeginnerLevel)}`)}
          />
        )}

        {/* Main Split 2-Column Grammar Workbench */}
        {!isLoading && currentPoint && detailAccess.allowed && (
          <article ref={learningCardTopRef} className="space-y-4 scroll-mt-4">
            {/* Scheduled Smart Review Banner */}
            {isDueForReview && (
              <div className="rounded-2xl border border-amber-300 bg-amber-50/75 px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-2xs">
                <div className="flex items-center gap-3 min-w-0">
                  <span className="w-8 h-8 rounded-xl bg-amber-100 border border-amber-300 text-amber-700 flex items-center justify-center shrink-0">
                    <ArrowsClockwise weight="bold" className="w-4 h-4" />
                  </span>
                  <div className="min-w-0">
                    <p className="font-brand font-black text-xs sm:text-sm text-amber-950">
                      Waktunya Ulas Kembali Materi Ini!
                    </p>
                    <p className="text-[11px] font-medium text-amber-900/80">
                      Selesaikan ulang kuis {guide?.quiz?.length ?? 3} soal untuk memperbarui jadwal ulasan berikutnya.
                    </p>
                  </div>
                </div>
                {hasQuiz && (
                  <button
                    type="button"
                    onClick={() => {
                      handleChangeMobileTab('practice')
                      setTimeout(() => {
                        document
                          .getElementById('grammar-mini-quiz')
                          ?.scrollIntoView({ behavior: 'smooth', block: 'start' })
                      }, 60)
                    }}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-xs font-brand font-black transition-colors shrink-0 self-start sm:self-center cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-600 focus-visible:ring-offset-2"
                  >
                    <span>Lompat ke Tes Cepat</span>
                    <ArrowDown weight="bold" className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            )}

            {/* COMPACT WORKBENCH HEADER + UNIFIED STEPPER */}
            <header className="space-y-2.5 pt-1">
              <div className="flex flex-wrap items-center justify-between gap-2.5">
                <div className="flex flex-wrap items-center gap-2 text-xs">
                  <span
                    className={`px-2 py-0.5 rounded-md text-[11px] font-brand font-black tracking-wide border ${accent.badge}`}
                  >
                    {formatCompactLevelLabel(levelFrameworkLabel, levelCode)}
                  </span>
                  <span className="inline-flex items-center gap-1.5 font-brand font-bold text-slate-600">
                    {renderCategoryIcon(currentPoint.category, 'w-3.5 h-3.5 text-blue-600')}
                    <span>{formatCategoryLabel(currentPoint.category, effectiveLanguageCode)}</span>
                  </span>
                  {currentPoint.is_understood && (
                    <>
                      <span className="text-slate-300" aria-hidden="true">·</span>
                      <span className="inline-flex items-center gap-1 text-[11px] font-brand font-black text-emerald-700">
                        <CheckCircle weight="fill" className="w-3.5 h-3.5" />
                        <span>Paham</span>
                      </span>
                    </>
                  )}
                </div>

                {siblingPoints.length > 0 && (
                  <div className="inline-flex items-center rounded-xl bg-white border border-slate-200 shadow-2xs overflow-hidden">
                    <button
                      type="button"
                      disabled={!prevPoint}
                      onClick={() => prevPoint && handleNavigatePoint(prevPoint)}
                      aria-label={prevPoint ? `Materi sebelumnya: ${prevPoint.title}` : 'Materi pertama'}
                      className="h-8 px-2 text-slate-600 hover:bg-slate-50 hover:text-blue-700 disabled:opacity-35 disabled:pointer-events-none transition-colors cursor-pointer border-r border-slate-200"
                    >
                      <CaretLeft weight="bold" className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        triggerHaptic('tap')
                        setIsOutlineOpen(true)
                      }}
                      aria-expanded={isOutlineOpen}
                      aria-haspopup="dialog"
                      className="h-8 inline-flex items-center gap-1.5 px-3 hover:bg-slate-50 text-slate-700 hover:text-blue-700 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-blue-500"
                    >
                      <ListBullets weight="bold" className="w-3.5 h-3.5 text-blue-600 shrink-0" />
                      <span className="text-xs font-brand font-bold tabular-nums">
                        {siblingIndex + 1}/{siblingPoints.length}
                      </span>
                      <span className="hidden sm:inline text-[11px] font-semibold text-emerald-700 tabular-nums">
                        ({understoodInLevel} paham)
                      </span>
                      <CaretDown weight="bold" className="w-3 h-3 text-slate-400 shrink-0" />
                    </button>
                    <button
                      type="button"
                      disabled={!nextPoint}
                      onClick={() => nextPoint && handleNavigatePoint(nextPoint)}
                      aria-label={nextPoint ? `Materi berikutnya: ${nextPoint.title}` : 'Materi terakhir'}
                      className="h-8 px-2 text-slate-600 hover:bg-slate-50 hover:text-blue-700 disabled:opacity-35 disabled:pointer-events-none transition-colors cursor-pointer border-l border-slate-200"
                    >
                      <CaretRight weight="bold" className="w-3.5 h-3.5" />
                    </button>
                  </div>
                )}
              </div>

              <div className="space-y-1">
                <h1 className="font-brand font-black text-xl sm:text-2xl lg:text-[28px] text-slate-900 tracking-tight leading-snug">
                  {currentPoint.title}
                </h1>
                {currentPoint.explanation && (
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed max-w-3xl font-medium">
                    {currentPoint.explanation}
                  </p>
                )}
              </div>

              {/* Compact Mobile/Tablet Tab Bar (hidden on lg+ desktop where both rails sit side-by-side) */}
              {hasInteractivePracticeRail && (
                <div
                  role="tablist"
                  aria-label="Bagian materi tata bahasa"
                  className="lg:hidden grid grid-cols-2 gap-1.5 p-1 rounded-xl bg-slate-100 border border-slate-200/80"
                >
                  <button
                    type="button"
                    role="tab"
                    aria-selected={effectiveMobileTab === 'learn'}
                    onClick={() => handleChangeMobileTab('learn')}
                    className={`min-h-[38px] px-3 py-1.5 rounded-lg text-xs font-brand font-black inline-flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                      effectiveMobileTab === 'learn'
                        ? 'bg-white text-blue-700 shadow-2xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    <BookOpen weight={effectiveMobileTab === 'learn' ? 'fill' : 'bold'} className="w-3.5 h-3.5" />
                    <span>Materi &amp; Contoh</span>
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={effectiveMobileTab === 'practice'}
                    onClick={() => handleChangeMobileTab('practice')}
                    className={`min-h-[38px] px-3 py-1.5 rounded-lg text-xs font-brand font-black inline-flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                      effectiveMobileTab === 'practice'
                        ? 'bg-white text-blue-700 shadow-2xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    <Target weight={effectiveMobileTab === 'practice' ? 'fill' : 'bold'} className="w-3.5 h-3.5" />
                    <span>
                      {hasPlayground ? 'Rakit & Kuis' : `Cek Pemahaman (${guide?.quiz?.length ?? 3})`}
                    </span>
                  </button>
                </div>
              )}
            </header>

            {/* SPLIT 2-COLUMN WORKBENCH */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
              {/* LEFT RAIL: Pattern + Breakdowns + Analogy & Usage + Forms + Mistakes */}
              <div
                className={`lg:col-span-7 space-y-4 ${
                  effectiveMobileTab === 'learn' ? 'block' : 'hidden lg:block'
                }`}
              >
                {/* 1. Primary Formula Visual directly at top */}
                <GrammarFormulaVisual
                  formula={currentPoint.formula}
                  formulaParts={guide?.formula_parts}
                  formulaReading={currentPoint.formula_reading}
                  showRomaji={showRomaji}
                  isCopied={isFormulaCopied}
                  onCopy={() => void handleCopyFormula(currentPoint.formula)}
                  languageHtmlLang={effectiveHtmlLang}
                />

                {/* 2. Unified Word-by-Word Breakdowns & Clickable Word Audio */}
                <GrammarWordBreakdownSection
                  pointId={currentPoint.id}
                  breakdowns={guide?.breakdowns}
                  fallbackExamples={examples}
                  showRomaji={showRomaji}
                  playingExampleKey={playingExampleKey}
                  onPlayAudio={handlePlayExample}
                  languageHtmlLang={effectiveHtmlLang}
                />

                {/* 3. Calm Concept, Analogy & Practical Usage Rules (Open & Scannable) */}
                <section className="rounded-2xl bg-white border border-slate-200/90 p-4 sm:p-5 space-y-4 shadow-2xs">
                  <div className="space-y-2">
                    <div className="inline-flex items-center gap-1.5 text-[11px] font-brand font-black uppercase tracking-wider text-blue-700">
                      <span className="w-5 h-5 rounded-md bg-amber-50 border border-amber-200 flex items-center justify-center">
                        <Lightbulb weight="fill" className="w-3.5 h-3.5 text-amber-500" />
                      </span>
                      <span>Gampangnya Seperti Ini</span>
                    </div>
                    <p className="text-sm text-slate-700 font-medium leading-relaxed">
                      {guide?.analogy || currentPoint.explanation}
                    </p>
                  </div>

                  {hasExtraGuideDetails && (
                    <div className="pt-3.5 border-t border-slate-100 grid grid-cols-1 gap-4">
                      {guide?.when_to_use && guide.when_to_use.length > 0 && (
                        <div className="space-y-2">
                          <p className="text-[11px] font-brand font-black uppercase tracking-wider text-slate-500">
                            Kapan Dipakai?
                          </p>
                          <ul className="space-y-1.5">
                            {guide.when_to_use.map((item, idx) => (
                              <li
                                key={idx}
                                className="flex items-start gap-2 text-xs sm:text-[13px] text-slate-700 font-medium leading-relaxed"
                              >
                                <Check
                                  weight="bold"
                                  className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-1"
                                />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}

                      {guide?.steps && guide.steps.length > 0 && (
                        <div className="rounded-xl bg-[#FAFAF9] border border-slate-200/80 p-3.5 space-y-2">
                          <p className="text-[11px] font-brand font-black uppercase tracking-wider text-slate-500">
                            Langkah Praktis
                          </p>
                          <ol className="space-y-1.5">
                            {guide.steps.map((step, idx) => (
                              <li
                                key={idx}
                                className="flex items-start gap-2 text-xs sm:text-[13px] text-slate-700 leading-relaxed"
                              >
                                <span className="w-4 h-4 rounded-full bg-blue-600 text-white text-[10px] font-brand font-black flex items-center justify-center shrink-0 mt-0.5">
                                  {idx + 1}
                                </span>
                                <span className="font-medium">{step}</span>
                              </li>
                            ))}
                          </ol>
                        </div>
                      )}
                    </div>
                  )}
                </section>

                {/* Fallback cultural note only when no structured guide exists */}
                {!guide && (
                  <DidYouKnowCallout {...resolveGrammarDidYouKnow(currentPoint, effectiveLanguageCode)} />
                )}

                {/* 4. Variasi Bentuk (Open Grid with clean TTS buttons) */}
                {guide?.forms && guide.forms.length > 0 && (
                  <section className="bg-white border border-slate-200/90 rounded-2xl p-4 sm:p-5 space-y-3 shadow-2xs">
                    <div className="flex items-center justify-between gap-2">
                      <h2 className="inline-flex items-center gap-2 font-brand font-black text-sm sm:text-base text-slate-900">
                        <ArrowsClockwise weight="bold" className="w-4 h-4 text-blue-600" />
                        <span>Variasi Bentuk ({guide.forms.length})</span>
                      </h2>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {guide.forms.map((form, idx) => {
                        const audioKey = `form-${currentPoint.id}-${idx}`
                        const isPlaying = playingExampleKey === audioKey
                        return (
                          <div
                            key={`${form.label}-${idx}`}
                            className="rounded-xl border border-slate-200/80 bg-[#FAFAF9] p-3.5 space-y-1.5"
                          >
                            <div className="flex items-center justify-between gap-2">
                              <span className="text-[11px] font-brand font-black text-blue-700">
                                {form.label}
                              </span>
                              <button
                                type="button"
                                onClick={() => handlePlayExample(audioKey, form.jp)}
                                aria-label={`Dengarkan contoh ${form.label}`}
                                aria-pressed={isPlaying}
                                className={`w-7 h-7 rounded-lg border flex items-center justify-center transition-colors cursor-pointer shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${
                                  isPlaying
                                    ? 'bg-blue-600 text-white border-blue-700'
                                    : 'bg-white text-slate-600 border-slate-200 hover:bg-blue-50 hover:text-blue-600'
                                }`}
                              >
                                <SpeakerHigh weight="fill" className="w-3.5 h-3.5" />
                              </button>
                            </div>
                            <p lang={effectiveHtmlLang} className="text-sm sm:text-[15px] font-bold text-slate-900 leading-snug">
                              {form.jp}
                            </p>
                            {showRomaji && form.reading && (
                              <p className="font-mono text-[11px] font-semibold text-blue-700 break-words">
                                {form.reading}
                              </p>
                            )}
                            <p className="text-xs font-medium text-slate-600 leading-snug">
                              {form.id}
                            </p>
                          </div>
                        )
                      })}
                    </div>
                  </section>
                )}

                {/* 5. Jangan Sampai Ketuker! (Side-by-side comparison) */}
                {guide?.mistakes && guide.mistakes.length > 0 && (
                  <section className="bg-white border border-slate-200/90 rounded-2xl p-4 sm:p-5 space-y-3 shadow-2xs">
                    <h2 className="inline-flex items-center gap-2 font-brand font-black text-sm sm:text-base text-slate-900">
                      <WarningCircle weight="fill" className="w-4 h-4 text-rose-500" />
                      <span>Jangan Sampai Ketuker! ({guide.mistakes.length})</span>
                    </h2>

                    <div className="space-y-2.5">
                      {guide.mistakes.map((mistake, idx) => (
                        <div
                          key={idx}
                          className="rounded-xl border border-slate-200/80 bg-[#FAFAF9] p-3.5 space-y-2"
                        >
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                            <div className="rounded-lg bg-rose-50/90 border border-rose-200 px-3 py-2 space-y-0.5">
                              <span className="inline-flex items-center gap-1 text-[10px] font-brand font-black uppercase tracking-wider text-rose-700">
                                <XCircle weight="fill" className="w-3 h-3" />
                                <span>Kurang Tepat</span>
                              </span>
                              <p
                                lang={effectiveHtmlLang}
                                className="text-xs sm:text-sm font-bold text-rose-950 line-through decoration-rose-400"
                              >
                                {mistake.wrong}
                              </p>
                            </div>

                            <div className="rounded-lg bg-emerald-50/90 border border-emerald-200 px-3 py-2 space-y-0.5">
                              <span className="inline-flex items-center gap-1 text-[10px] font-brand font-black uppercase tracking-wider text-emerald-700">
                                <CheckCircle weight="fill" className="w-3 h-3" />
                                <span>Yang Benar</span>
                              </span>
                              <p
                                lang={effectiveHtmlLang}
                                className="text-xs sm:text-sm font-bold text-emerald-950"
                              >
                                {mistake.right}
                              </p>
                            </div>
                          </div>

                          <p className="text-xs text-slate-700 font-medium leading-relaxed">
                            {mistake.why}
                          </p>
                        </div>
                      ))}
                    </div>
                  </section>
                )}

                {/* Mobile-only jump button to practice tab */}
                {hasInteractivePracticeRail && (
                  <div className="lg:hidden pt-1">
                    <Button3D
                      variant="blue"
                      size="md"
                      icon={<ArrowRight weight="bold" className="w-4 h-4" />}
                      onClick={() => handleChangeMobileTab('practice', true)}
                      className="w-full"
                    >
                      {hasPlayground
                        ? 'Lanjut: Rakit Kalimat & Kuis'
                        : `Lanjut: Cek Pemahaman (${guide?.quiz?.length ?? 3} Soal)`}
                    </Button3D>
                  </div>
                )}

                {/* When no interactive right rail exists, render curriculum CTA cleanly */}
                {!hasInteractivePracticeRail && renderPracticeCtaCard()}
              </div>

              {/* RIGHT STICKY WORKBENCH RAIL: Interactive Builder + 3-Question Check + Curriculum CTA */}
              {hasInteractivePracticeRail && (
                <aside
                  className={`lg:col-span-5 space-y-4 lg:sticky lg:top-5 ${
                    effectiveMobileTab === 'practice' ? 'block' : 'hidden lg:block'
                  }`}
                >
                  <GrammarSlotPlayground
                    key={`builder-${currentPoint.id}`}
                    pointId={currentPoint.id}
                    pointCode={currentPoint.code}
                    breakdowns={guide?.breakdowns}
                    showRomaji={showRomaji}
                    playingExampleKey={playingExampleKey}
                    onPlayAudio={handlePlayExample}
                    languageHtmlLang={effectiveHtmlLang}
                  />

                  {hasQuiz && guide?.quiz && (
                    <div id="grammar-mini-quiz" className="scroll-mt-6">
                      <GrammarMiniQuizCard
                        key={`quiz-${currentPoint.id}`}
                        questions={guide.quiz}
                        isAlreadyUnderstood={Boolean(currentPoint.is_understood)}
                        nextReviewAt={currentPoint.next_review_at}
                        isSubmitting={checkMutation.isPending}
                        submitError={checkError}
                        onSubmitResult={(correctCount, totalQuestions) => {
                          if (!isAuthenticated) {
                            setIsGuestGrammarModalOpen(true)
                            return
                          }
                          checkMutation.mutate({
                            pointKey: currentPoint.code || currentPoint.id,
                            correctCount,
                            totalQuestions,
                          })
                        }}
                        onRetrySubmit={(correctCount, totalQuestions) => {
                          if (!isAuthenticated) {
                            setIsGuestGrammarModalOpen(true)
                            return
                          }
                          checkMutation.mutate({
                            pointKey: currentPoint.code || currentPoint.id,
                            correctCount,
                            totalQuestions,
                          })
                        }}
                      />
                    </div>
                  )}

                  {renderPracticeCtaCard()}

                  <div className="lg:hidden">
                    <button
                      type="button"
                      onClick={() => handleChangeMobileTab('learn', true)}
                      className="w-full inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-white border border-slate-200 hover:border-slate-300 text-xs font-brand font-bold text-slate-700 transition-colors cursor-pointer"
                    >
                      <ArrowLeft weight="bold" className="w-4 h-4" />
                      <span>Kembali: Materi &amp; Contoh</span>
                    </button>
                  </div>
                </aside>
              )}
            </div>

            {/* BOTTOM PREV / NEXT TOPIC NAVIGATION */}
            <nav
              aria-label="Navigasi antar materi grammar"
              className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2"
            >
              {prevPoint ? (
                <button
                  type="button"
                  onClick={() => handleNavigatePoint(prevPoint)}
                  className="text-left p-4 rounded-2xl bg-white border border-slate-200/90 hover:border-blue-300 hover:bg-blue-50/35 transition-colors cursor-pointer shadow-2xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                >
                  <span className="inline-flex items-center gap-1 text-[11px] font-brand font-extrabold uppercase tracking-wider text-slate-500">
                    <ArrowLeft weight="bold" className="w-3.5 h-3.5" />
                    <span>Materi Sebelumnya</span>
                  </span>
                  <p className="font-brand font-black text-sm text-slate-900 mt-0.5 line-clamp-1">
                    {prevPoint.title}
                  </p>
                </button>
              ) : (
                <div className="hidden sm:block" />
              )}

              {nextPoint && (
                <button
                  type="button"
                  onClick={() => handleNavigatePoint(nextPoint)}
                  className="text-right p-4 rounded-2xl bg-white border border-slate-200/90 hover:border-blue-300 hover:bg-blue-50/35 transition-colors cursor-pointer shadow-2xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                >
                  <span className="inline-flex items-center justify-end gap-1 text-[11px] font-brand font-extrabold uppercase tracking-wider text-blue-600">
                    <span>Materi Berikutnya</span>
                    <ArrowRight weight="bold" className="w-3.5 h-3.5" />
                  </span>
                  <p className="font-brand font-black text-sm text-slate-900 mt-0.5 line-clamp-1">
                    {nextPoint.title}
                  </p>
                </button>
              )}
            </nav>
          </article>
        )}
      </main>

      {/* Slide-over Outline Drawer */}
      {!isLoading && currentPoint && (
        <GrammarOutlineDrawer
          isOpen={isOutlineOpen}
          onClose={() => setIsOutlineOpen(false)}
          levelCode={levelCode}
          examFramework={levelFrameworkLabel}
          siblingPoints={siblingPoints}
          currentPointId={currentPoint.id}
          understoodInLevel={understoodInLevel}
          levelProgressPct={levelProgressPct}
          onSelectPoint={handleNavigatePoint}
        />
      )}

      {!isAuthenticated && (
        <GuestLoginPromptModal
          isOpen={isGuestGrammarModalOpen}
          onClose={() => setIsGuestGrammarModalOpen(false)}
          reason="grammar_check"
        />
      )}
    </div>
  )
}
