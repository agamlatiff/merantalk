import { Mera } from '@/shared/components/ui/Mera'
import { useCallback, useEffect, useMemo, useRef, useState, type FC, type TouchEvent } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, MotionConfig, motion } from 'motion/react'
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Check,
  CheckCircle,
  Eye,
  EyeSlash,
  Lightbulb,
  SpeakerHigh,
  Sparkle,
  Translate,
  Warning,
} from '@phosphor-icons/react'
import {
  shouldDisplaySpokenPreview,
  type LessonIntroDeck,
  type LessonIntroGrammarSummary,
  type LessonIntroItem,
  type StudyBatchSegment,
} from '@/features/exercise/constants/lessonIntroUtils'
import {
  ExerciseSessionHeader,
  type TimelineStepSegment,
} from '@/features/exercise/components/ExerciseSessionHeader'
import { useActiveSpeechLocale } from '@/features/exercise/hooks/useActiveSpeechLocale'
import { Button3D } from '@/shared/components/ui/Button3D'
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { audioService } from '@/shared/services/audioService'
import { useAudioStore } from '@/shared/store/audioStore'
import { triggerHaptic } from '@/shared/utils/haptics'
import { isIpaText } from '@/shared/utils/phonetics'

const SLOW_SPEECH_RATE = 0.58

type IntroSlideId = 'vocab' | 'grammar' | 'tips'

type BatchStudyStep =
  | { kind: 'item'; key: string; label: string; item: LessonIntroItem; itemIdx: number }
  | { kind: 'grammar'; key: string; label: string; grammar: LessonIntroGrammarSummary }

const SLIDE_TABS: Array<{ id: IntroSlideId; step: number; label: string }> = [
  { id: 'vocab', step: 1, label: 'Aksara & Kosakata' },
  { id: 'grammar', step: 2, label: 'Rumus & Pola' },
  { id: 'tips', step: 3, label: 'Jangan Tertukar!' },
]

function getSymbolSizeClass(symbol: string): string {
  const len = Array.from(symbol.trim()).length
  if (len <= 3) return 'text-6xl sm:text-7xl leading-none tracking-tight'
  if (len <= 10) return 'text-3xl sm:text-5xl leading-tight tracking-tight'
  if (len <= 22) return 'text-2xl sm:text-3xl leading-snug'
  return 'text-xl sm:text-2xl leading-snug'
}

function getPillLabel(symbol: string): string {
  const clean = symbol.trim()
  const chars = Array.from(clean)
  if (chars.length <= 12) return clean
  return `${chars.slice(0, 11).join('')}…`
}

export interface LessonIntroViewProps {
  lessonTitle: string
  xpReward: number
  deck: LessonIntroDeck
  batch?: StudyBatchSegment | null
  progressPercent?: number
  counterLabel?: string
  timelineSteps?: TimelineStepSegment[]
  speechLocale?: string
  languageCode?: string
  onExit: () => void
  onStartQuiz: () => void
}

/**
 * Learn-Before-Quiz focused study view:
 * - Strictly separates beginner primer steps from study cards so learners focus on one task per screen.
 * - Steps cleanly card-by-card with tap-to-hear 1.0x/0.6x audio, active-recall meaning toggle, and grammar focus.
 */
export const LessonIntroView: FC<LessonIntroViewProps> = (props) => {
  const resetKey = `${props.lessonTitle}::${props.batch?.batchNumber ?? 'legacy'}`
  return <LessonIntroViewInner key={resetKey} {...props} />
}

const LessonIntroViewInner: FC<LessonIntroViewProps> = ({
  lessonTitle,
  xpReward,
  deck,
  batch,
  progressPercent,
  counterLabel,
  speechLocale: speechLocaleProp,
  languageCode: languageCodeProp,
  onExit,
  onStartQuiz,
}) => {
  const [playingKey, setPlayingKey] = useState<string | null>(null)
  const [revealedIpaKeys, setRevealedIpaKeys] = useState<Record<string, boolean>>({})
  const [activeSlide, setActiveSlide] = useState<IntroSlideId>(
    deck.items.length > 0 ? 'vocab' : 'grammar'
  )
  const [guideStep, setGuideStep] = useState(0)
  const [guideDirection, setGuideDirection] = useState(1)
  const [guideDismissed, setGuideDismissed] = useState(false)
  const [studyStepIdx, setStudyStepIdx] = useState(0)
  const [studyDirection, setStudyDirection] = useState(1)
  const [visitedStepIndices, setVisitedStepIndices] = useState<number[]>([0])
  const [hideMeaning, setHideMeaning] = useState(false)

  const guideTouchStartXRef = useRef<number | null>(null)
  const manualInteractedRef = useRef(false)
  const activeSpeechLocale = useActiveSpeechLocale()
  const speechLocale = speechLocaleProp || activeSpeechLocale
  const htmlLang =
    languageCodeProp === 'zh' || speechLocale.startsWith('zh')
      ? 'zh-Hans'
      : languageCodeProp === 'ja' || speechLocale.startsWith('ja')
        ? 'ja'
        : languageCodeProp === 'de' || speechLocale.startsWith('de')
          ? 'de'
          : 'en'

  const batchNumber = batch?.batchNumber ?? 1
  const hasBeginnerGuide =
    Boolean(batch) &&
    batchNumber === 1 &&
    Boolean(deck.zeroBeginnerGuide && deck.zeroBeginnerGuide.cards.length > 0)
  const isShowingGuide = hasBeginnerGuide && !guideDismissed

  const studySteps: BatchStudyStep[] = useMemo(() => {
    if (!batch) return []
    const steps: BatchStudyStep[] = batch.items.map((item, idx) => ({
      kind: 'item',
      key: `item-${idx}-${item.symbol}`,
      label: getPillLabel(item.symbol),
      item,
      itemIdx: idx,
    }))
    if (batch.grammarSummary) {
      steps.push({
        kind: 'grammar',
        key: `grammar-${batch.grammarSummary.code}`,
        label: 'Rumus Pola',
        grammar: batch.grammarSummary,
      })
    }
    return steps
  }, [batch])

  const safeStudyIdx = Math.min(Math.max(studyStepIdx, 0), Math.max(0, studySteps.length - 1))
  const activeStudyStep = studySteps[safeStudyIdx] ?? null
  const isLastStudyStep = studySteps.length === 0 || safeStudyIdx >= studySteps.length - 1

  const toggleIpaKey = (key: string) => {
    setRevealedIpaKeys((prev) => ({ ...prev, [key]: !prev[key] }))
  }

  const handlePlay = useCallback(
    (key: string, text: string, rate?: number) => {
      if (!text.trim()) return
      manualInteractedRef.current = true
      triggerHaptic('tap')
      audioService.stopSpeech()
      setPlayingKey(key)
      const clear = () => setPlayingKey((prev) => (prev === key ? null : prev))
      audioService.speakLanguage(text, speechLocale, clear, clear, rate)
    },
    [speechLocale]
  )

  const markVisitedStep = useCallback((idx: number) => {
    setVisitedStepIndices((prev) => (prev.includes(idx) ? prev : [...prev, idx]))
  }, [])

  const goToStudyStep = useCallback(
    (nextIdx: number) => {
      if (studySteps.length === 0) return
      const clamped = Math.min(Math.max(nextIdx, 0), studySteps.length - 1)
      if (clamped === safeStudyIdx) return
      triggerHaptic('tap')
      audioService.stopSpeech()
      setPlayingKey(null)
      setStudyDirection(clamped > safeStudyIdx ? 1 : -1)
      setStudyStepIdx(clamped)
      setHideMeaning(false)
      markVisitedStep(clamped)
    },
    [markVisitedStep, safeStudyIdx, studySteps.length]
  )

  // Auto-play ONLY the currently focused item card, and never while the beginner primer is open
  const activeFocusedSpeakText =
    !isShowingGuide && activeStudyStep?.kind === 'item'
      ? activeStudyStep.item.speakText
      : ''
  const activeFocusedPlayKey =
    activeStudyStep?.kind === 'item'
      ? `batch-${batchNumber}-normal-${activeStudyStep.itemIdx}`
      : ''

  useEffect(() => {
    manualInteractedRef.current = false
    if (!activeFocusedSpeakText || !activeFocusedPlayKey) return

    let cancelled = false
    const startTimer = window.setTimeout(() => {
      if (cancelled || manualInteractedRef.current) return
      const { autoPlayVoice, audioMode } = useAudioStore.getState()
      if (!autoPlayVoice || audioMode === 'muted') return

      audioService.stopSpeech()
      setPlayingKey(activeFocusedPlayKey)
      const finish = () =>
        setPlayingKey((prev) => (prev === activeFocusedPlayKey ? null : prev))
      audioService.speakLanguage(activeFocusedSpeakText, speechLocale, finish, finish)
    }, 220)

    return () => {
      cancelled = true
      window.clearTimeout(startTimer)
      audioService.stopSpeech()
    }
  }, [activeFocusedPlayKey, activeFocusedSpeakText, speechLocale])

  // Keyboard arrow navigation within guide steps or study cards
  useEffect(() => {
    if (!batch) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.metaKey || event.ctrlKey || event.altKey) return
      const target = event.target as HTMLElement | null
      if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA')) return

      if (isShowingGuide && deck.zeroBeginnerGuide) {
        const total = deck.zeroBeginnerGuide.cards.length
        if (event.key === 'ArrowRight' && guideStep < total - 1) {
          event.preventDefault()
          setGuideDirection(1)
          setGuideStep((s) => Math.min(total - 1, s + 1))
        } else if (event.key === 'ArrowLeft' && guideStep > 0) {
          event.preventDefault()
          setGuideDirection(-1)
          setGuideStep((s) => Math.max(0, s - 1))
        }
        return
      }

      if (event.key === 'ArrowRight' && safeStudyIdx < studySteps.length - 1) {
        event.preventDefault()
        goToStudyStep(safeStudyIdx + 1)
      } else if (event.key === 'ArrowLeft' && safeStudyIdx > 0) {
        event.preventDefault()
        goToStudyStep(safeStudyIdx - 1)
      }
    }

    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [batch, deck.zeroBeginnerGuide, goToStudyStep, guideStep, isShowingGuide, safeStudyIdx, studySteps.length])

  const renderReadingChip = (reading: string, key: string, centered = false) => {
    if (!reading.trim()) return null
    if (!isIpaText(reading)) {
      return (
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 border border-blue-200/80 text-xs sm:text-sm font-brand font-black text-blue-700">
          {reading}
        </span>
      )
    }

    const isOpen = Boolean(revealedIpaKeys[key])
    return (
      <div className={`flex flex-wrap items-center gap-2 ${centered ? 'justify-center' : ''}`}>
        {isOpen && (
          <span className="inline-block px-3 py-1 rounded-full bg-blue-50 border border-blue-200 text-xs font-mono font-bold text-blue-700">
            {reading}
          </span>
        )}
        <button
          type="button"
          onClick={() => toggleIpaKey(key)}
          className="inline-flex items-center px-3 py-1 rounded-full border border-slate-200 bg-white hover:bg-blue-50 hover:border-blue-200 text-[11px] font-brand font-bold text-slate-600 hover:text-blue-700 transition-colors cursor-pointer"
        >
          {isOpen ? 'Sembunyikan Panduan Baca' : 'Lihat Panduan Baca'}
        </button>
      </div>
    )
  }

  const renderScriptHelperLink = () => {
    if (deck.kanaLinkScript) {
      return (
        <Link
          to={`/kana/${deck.kanaLinkScript}`}
          className="inline-flex items-center gap-1.5 text-xs font-brand font-black text-emerald-700 hover:text-emerald-800 px-3 py-2 rounded-xl hover:bg-emerald-50 transition-colors"
        >
          <Translate weight="bold" className="w-4 h-4" />
          Tabel{' '}
          {deck.kanaLinkScript === 'katakana'
            ? 'Katakana'
            : deck.kanaLinkScript === 'kanji'
              ? 'Kanji'
              : 'Hiragana'}
        </Link>
      )
    }
    if (speechLocale === 'de-DE') {
      return (
        <Link
          to="/alfabet/de"
          className="inline-flex items-center gap-1.5 text-xs font-brand font-black text-blue-700 hover:text-blue-800 px-3 py-2 rounded-xl hover:bg-blue-50 transition-colors"
        >
          <Translate weight="bold" className="w-4 h-4" />
          Huruf &amp; Bunyi Jerman
        </Link>
      )
    }
    if (speechLocale === 'en-US') {
      return (
        <Link
          to="/alfabet/en"
          className="inline-flex items-center gap-1.5 text-xs font-brand font-black text-blue-700 hover:text-blue-800 px-3 py-2 rounded-xl hover:bg-blue-50 transition-colors"
        >
          <Translate weight="bold" className="w-4 h-4" />
          Bunyi &amp; Ejaan Inggris
        </Link>
      )
    }
    if (speechLocale === 'zh-CN' || languageCodeProp === 'zh') {
      return (
        <Link
          to="/alfabet/zh"
          className="inline-flex items-center gap-1.5 text-xs font-brand font-black text-amber-700 hover:text-amber-800 px-3 py-2 rounded-xl hover:bg-amber-50 transition-colors"
        >
          <Translate weight="bold" className="w-4 h-4" />
          Studio Pinyin &amp; 4 Nada
        </Link>
      )
    }
    if (speechLocale === 'fr-FR' || languageCodeProp === 'fr') {
      return (
        <Link
          to="/alfabet/fr"
          className="inline-flex items-center gap-1.5 text-xs font-brand font-black text-blue-700 hover:text-blue-800 px-3 py-2 rounded-xl hover:bg-blue-50 transition-colors"
        >
          <Translate weight="bold" className="w-4 h-4" />
          Huruf &amp; Bunyi Prancis
        </Link>
      )
    }
    return null
  }

  // Focused Single-Phase Interleaved Mode
  if (batch) {
    const resolvedProgress = typeof progressPercent === 'number' ? progressPercent : 10
    const resolvedCounter =
      counterLabel || `Materi ${batch.batchNumber}/${batch.totalBatches}`
    const guide = deck.zeroBeginnerGuide
    const guideTotal = guide?.cards.length ?? 0
    const safeGuideStep = Math.min(Math.max(guideStep, 0), Math.max(0, guideTotal - 1))
    const activeGuideCard = guide?.cards[safeGuideStep]
    const isLastGuideStep = safeGuideStep >= guideTotal - 1

    const goToGuideStep = (nextIdx: number) => {
      if (guideTotal === 0) return
      const clamped = Math.min(Math.max(nextIdx, 0), guideTotal - 1)
      if (clamped === safeGuideStep) return
      triggerHaptic('tap')
      setGuideDirection(clamped > safeGuideStep ? 1 : -1)
      setGuideStep(clamped)
    }

    const handleGuideTouchStart = (e: TouchEvent<HTMLElement>) => {
      guideTouchStartXRef.current = e.touches[0]?.clientX ?? null
    }

    const handleGuideTouchEnd = (e: TouchEvent<HTMLElement>) => {
      const startX = guideTouchStartXRef.current
      guideTouchStartXRef.current = null
      if (startX === null) return
      const endX = e.changedTouches[0]?.clientX ?? startX
      const deltaX = endX - startX
      if (deltaX <= -44 && !isLastGuideStep) {
        goToGuideStep(safeGuideStep + 1)
      } else if (deltaX >= 44 && safeGuideStep > 0) {
        goToGuideStep(safeGuideStep - 1)
      }
    }

    const nextStudyLabel =
      safeStudyIdx + 1 < studySteps.length ? studySteps[safeStudyIdx + 1].label : ''

    return (
      <div className="min-h-screen h-screen flex flex-col bg-[#FAFAF9] text-slate-900 font-sans overflow-hidden">
        <ExerciseSessionHeader
          onExit={() => {
            audioService.stopSpeech()
            onExit()
          }}
          exitAriaLabel="Keluar ke Kurikulum"
          progressPercent={resolvedProgress}
          progressFillClass="bg-blue-500"
          counterLabel={resolvedCounter}
          rightSlot={
            <span className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-amber-50 border border-amber-200 text-xs font-black text-amber-700 shrink-0">
              <Sparkle weight="fill" className="w-4 h-4 text-amber-500" />+{xpReward} XP
            </span>
          }
        />

        <main className="flex-1 overflow-y-auto px-4 sm:px-6 py-5 sm:py-8 flex flex-col">
          <div className="max-w-xl w-full mx-auto my-auto space-y-4">
            {isShowingGuide && guide && activeGuideCard ? (
              /* PHASE 1: Dedicated Centered Zero-Beginner Primer (Zero Clutter Below) */
              <section
                aria-label={guide.title}
                onTouchStart={handleGuideTouchStart}
                onTouchEnd={handleGuideTouchEnd}
                className="bg-white rounded-3xl border border-slate-200/90 shadow-[0_10px_32px_-16px_rgba(15,23,42,0.14)] overflow-hidden"
              >
                <div className="flex items-center justify-between gap-3 px-5 sm:px-6 pt-5 pb-4 border-b border-slate-100">
                  <div className="flex items-center gap-3 min-w-0">
                    <Mera voice pose="curious" canNap className="size-11" />
                    <div className="min-w-0">
                      <p className="text-[11px] font-brand font-black uppercase tracking-wider text-blue-600 leading-none">
                        Bekal Pemula · {safeGuideStep + 1} dari {guideTotal}
                      </p>
                      <h1 className="text-sm sm:text-base font-brand font-extrabold text-slate-800 truncate mt-1">
                        {guide.title}
                      </h1>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      triggerHaptic('tap')
                      setGuideDismissed(true)
                    }}
                    className="text-xs font-brand font-bold text-slate-500 hover:text-slate-900 px-2.5 py-1.5 rounded-xl hover:bg-slate-100 transition-colors shrink-0 cursor-pointer"
                  >
                    Lewati
                  </button>
                </div>

                <div className="px-6 py-7 sm:px-8 sm:py-8 min-h-[220px] flex flex-col justify-center">
                  <MotionConfig reducedMotion="user">
                    <AnimatePresence mode="wait" initial={false}>
                      <motion.div
                        key={`${activeGuideCard.badge}-${safeGuideStep}`}
                        initial={{ opacity: 0, x: guideDirection * 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: guideDirection * -20 }}
                        transition={{ duration: 0.18, ease: 'easeOut' }}
                        className="space-y-4"
                      >
                        <span className="inline-flex items-center px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200/80 text-[11px] font-brand font-black uppercase tracking-wider text-emerald-700">
                          {activeGuideCard.badge}
                        </span>

                        <div className="space-y-2">
                          <h2 className="text-xl sm:text-2xl font-brand font-black text-slate-900 leading-snug">
                            {activeGuideCard.heading}
                          </h2>
                          <p className="text-sm sm:text-base font-medium text-slate-600 leading-relaxed">
                            {activeGuideCard.description}
                          </p>
                        </div>

                        <div className="rounded-2xl bg-slate-50 border border-slate-200/80 px-4 py-3 space-y-1">
                          <p className="text-[10px] font-brand font-black uppercase tracking-wider text-slate-400">
                            Contoh Nyata
                          </p>
                          <p className="text-sm font-bold text-slate-800 leading-relaxed break-words">
                            {activeGuideCard.example}
                          </p>
                        </div>
                      </motion.div>
                    </AnimatePresence>
                  </MotionConfig>
                </div>

                <div className="px-6 py-3.5 bg-slate-50/70 border-t border-slate-100 flex items-center justify-between gap-3">
                  <Tabs
                    value={String(safeGuideStep)}
                    onValueChange={(v) => goToGuideStep(Number(v))}
                    className="gap-0"
                  >
                    <TabsList
                      aria-label="Langkah panduan pemula"
                      className="h-auto bg-transparent border-0 p-0 gap-2"
                    >
                      {guide.cards.map((card, idx) => {
                        const isActive = idx === safeGuideStep
                        const isCompleted = idx < safeGuideStep
                        return (
                          <TabsTrigger
                            key={`guide-dot-${card.badge}-${idx}`}
                            value={String(idx)}
                            aria-label={`Langkah ${idx + 1}: ${card.heading}`}
                            className={`p-0 h-2 rounded-full transition-all cursor-pointer shadow-none data-[state=active]:shadow-none ${
                              isActive
                                ? 'w-8 bg-blue-600 data-[state=active]:bg-blue-600'
                                : isCompleted
                                  ? 'w-3 bg-blue-300 hover:bg-blue-400'
                                  : 'w-3 bg-slate-200 hover:bg-slate-300'
                            }`}
                          />
                        )
                      })}
                    </TabsList>
                  </Tabs>
                  <span className="text-[11px] font-bold text-slate-400">
                    Geser atau pakai panah ← →
                  </span>
                </div>
              </section>
            ) : (
              /* PHASE 2: One-Card-Per-Screen Interactive Study Focus */
              <>
                {/* Compact context header */}
                <header className="flex items-center justify-between gap-3 px-1">
                  <div className="flex items-center gap-3 min-w-0">
                    <Mera voice pose="curious" canNap className="size-11" />
                    <div className="min-w-0">
                      <p className="text-[11px] font-brand font-extrabold text-blue-600 truncate">
                        {resolvedCounter} · {lessonTitle}
                      </p>
                      <h1 className="text-base sm:text-lg font-brand font-black text-slate-900 leading-tight truncate">
                        {activeStudyStep?.kind === 'grammar'
                          ? 'Pahami Pola Kalimat Ini'
                          : 'Dengarkan & Hafalkan Satu per Satu'}
                      </h1>
                    </div>
                  </div>

                  {hasBeginnerGuide && (
                    <button
                      type="button"
                      onClick={() => {
                        triggerHaptic('tap')
                        audioService.stopSpeech()
                        setPlayingKey(null)
                        setGuideStep(0)
                        setGuideDismissed(false)
                      }}
                      className="text-xs font-brand font-bold text-blue-600 hover:text-blue-700 px-2.5 py-1.5 rounded-xl bg-blue-50/70 hover:bg-blue-100/80 transition-colors shrink-0 cursor-pointer"
                    >
                      Panduan 0
                    </button>
                  )}
                </header>

                {/* Compact pill switcher for cards in this batch */}
                {studySteps.length > 1 && (
                  <Tabs
                    value={String(safeStudyIdx)}
                    onValueChange={(v) => goToStudyStep(Number(v))}
                    className="gap-0"
                  >
                    <TabsList
                      aria-label="Pilih kartu materi"
                      className="h-auto bg-transparent border-0 p-0 flex-wrap justify-start gap-2"
                    >
                      {studySteps.map((step, idx) => {
                        const isActive = idx === safeStudyIdx
                        const isVisited = visitedStepIndices.includes(idx)
                        return (
                          <TabsTrigger
                            key={step.key}
                            value={String(idx)}
                            className={`px-3.5 py-2 rounded-2xl text-xs font-brand font-black border transition-all cursor-pointer data-[state=active]:bg-blue-600 data-[state=active]:border-blue-600 data-[state=active]:text-white data-[state=active]:shadow-sm ${
                              isActive
                                ? ''
                                : isVisited
                                  ? 'bg-white border-emerald-200 text-slate-700 hover:border-blue-300'
                                  : 'bg-white border-slate-200 text-slate-500 hover:border-slate-300 hover:text-slate-800'
                            }`}
                          >
                            <span
                              className={`w-4 h-4 rounded-full text-[10px] flex items-center justify-center shrink-0 ${
                                isActive
                                  ? 'bg-white/20 text-white'
                                  : isVisited
                                    ? 'bg-emerald-100 text-emerald-700'
                                    : 'bg-slate-100 text-slate-500'
                              }`}
                            >
                              {!isActive && isVisited ? (
                                <Check weight="bold" className="w-2.5 h-2.5" />
                              ) : (
                                idx + 1
                              )}
                            </span>
                            <span>{step.label}</span>
                          </TabsTrigger>
                        )
                      })}
                    </TabsList>
                  </Tabs>
                )}

                {/* Focused Hero Card */}
                {activeStudyStep && (
                  <MotionConfig reducedMotion="user">
                    <AnimatePresence mode="wait" initial={false}>
                      <motion.div
                        key={activeStudyStep.key}
                        initial={{ opacity: 0, x: studyDirection * 18 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: studyDirection * -18 }}
                        transition={{ duration: 0.16, ease: 'easeOut' }}
                      >
                        {activeStudyStep.kind === 'item' ? (
                          <article
                            className={`bg-white rounded-3xl border overflow-hidden shadow-[0_10px_32px_-16px_rgba(15,23,42,0.14)] transition-colors ${
                              playingKey === `batch-${batchNumber}-normal-${activeStudyStep.itemIdx}` ||
                              playingKey === `batch-${batchNumber}-slow-${activeStudyStep.itemIdx}`
                                ? 'border-blue-400 ring-2 ring-blue-100'
                                : 'border-slate-200/90'
                            }`}
                          >
                            {/* Card utility strip */}
                            <div className="flex items-center justify-between gap-2 px-5 pt-4 pb-2">
                              <span className="text-[11px] font-brand font-black uppercase tracking-wider text-slate-400">
                                Kartu {activeStudyStep.itemIdx + 1} dari {batch.items.length}
                              </span>
                              <button
                                type="button"
                                onClick={() => {
                                  triggerHaptic('tap')
                                  setHideMeaning((prev) => !prev)
                                }}
                                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl text-[11px] font-brand font-bold text-slate-500 hover:text-blue-700 hover:bg-blue-50 transition-colors cursor-pointer"
                              >
                                {hideMeaning ? (
                                  <>
                                    <Eye weight="bold" className="w-3.5 h-3.5" />
                                    Lihat Arti
                                  </>
                                ) : (
                                  <>
                                    <EyeSlash weight="bold" className="w-3.5 h-3.5" />
                                    Tutup Arti (Uji Diri)
                                  </>
                                )}
                              </button>
                            </div>

                            {/* Hero specimen + audio focus */}
                            <div className="px-6 pt-3 pb-6 text-center bg-gradient-to-b from-white to-slate-50/70 border-b border-slate-100 space-y-4">
                              <button
                                type="button"
                                onClick={() =>
                                  handlePlay(
                                    `batch-${batchNumber}-normal-${activeStudyStep.itemIdx}`,
                                    activeStudyStep.item.speakText
                                  )
                                }
                                aria-label={`Putar pengucapan ${activeStudyStep.item.symbol}`}
                                className="w-full py-3 px-2 rounded-2xl hover:bg-blue-50/50 active:scale-[0.99] transition-all cursor-pointer group"
                              >
                                <span
                                  lang={htmlLang}
                                  className={`block font-brand font-black text-slate-900 break-words ${getSymbolSizeClass(
                                    activeStudyStep.item.symbol
                                  )}`}
                                >
                                  {activeStudyStep.item.symbol}
                                </span>
                                <span className="inline-block mt-2 text-[11px] font-semibold text-slate-400 group-hover:text-blue-600 transition-colors">
                                  Ketuk huruf/kata untuk dengar lagi
                                </span>
                              </button>

                              {!hideMeaning &&
                                renderReadingChip(
                                  activeStudyStep.item.reading,
                                  `batch-${batchNumber}-ipa-${activeStudyStep.itemIdx}`,
                                  true
                                )}

                              {shouldDisplaySpokenPreview(activeStudyStep.item) && (
                                <div className="inline-flex max-w-full flex-wrap items-center justify-center gap-1.5 rounded-xl bg-amber-50/90 border border-amber-200/80 px-3 py-1.5 text-xs">
                                  <span className="font-brand font-black text-amber-800">
                                    Yang diucapkan:
                                  </span>
                                  <span
                                    lang={htmlLang}
                                    className="font-bold text-slate-800 break-words"
                                  >
                                    “{activeStudyStep.item.speakText}”
                                  </span>
                                </div>
                              )}

                              <div className="flex items-center justify-center gap-2.5 pt-1">
                                <button
                                  type="button"
                                  onClick={() =>
                                    handlePlay(
                                      `batch-${batchNumber}-normal-${activeStudyStep.itemIdx}`,
                                      activeStudyStep.item.speakText
                                    )
                                  }
                                  className={`h-10 px-5 rounded-full text-xs font-brand font-black inline-flex items-center gap-2 transition-all cursor-pointer ${
                                    playingKey === `batch-${batchNumber}-normal-${activeStudyStep.itemIdx}`
                                      ? 'bg-blue-600 text-white shadow-sm'
                                      : 'bg-blue-50 text-blue-700 hover:bg-blue-100 border border-blue-200/70'
                                  }`}
                                >
                                  <SpeakerHigh weight="fill" className="w-4 h-4" />
                                  {playingKey === `batch-${batchNumber}-normal-${activeStudyStep.itemIdx}`
                                    ? 'Memutar...'
                                    : 'Dengar Normal'}
                                </button>
                                <button
                                  type="button"
                                  onClick={() =>
                                    handlePlay(
                                      `batch-${batchNumber}-slow-${activeStudyStep.itemIdx}`,
                                      activeStudyStep.item.speakText,
                                      SLOW_SPEECH_RATE
                                    )
                                  }
                                  className={`h-10 px-4 rounded-full border text-xs font-brand font-black transition-all cursor-pointer ${
                                    playingKey === `batch-${batchNumber}-slow-${activeStudyStep.itemIdx}`
                                      ? 'bg-blue-600 border-blue-600 text-white shadow-sm'
                                      : 'bg-white border-slate-200 text-slate-600 hover:border-blue-300 hover:text-blue-700'
                                  }`}
                                >
                                  0.6× Pelan
                                </button>
                              </div>
                            </div>

                            {/* Meaning & mnemonic anchor */}
                            <div className="p-5 sm:p-6 space-y-3">
                              {hideMeaning ? (
                                <div className="rounded-2xl border border-dashed border-slate-300 bg-slate-50/70 px-4 py-4 text-center space-y-2">
                                  <p className="text-xs sm:text-sm font-semibold text-slate-600">
                                    Mode uji diri aktif — ingat bunyi &amp; artinya dulu!
                                  </p>
                                  <button
                                    type="button"
                                    onClick={() => setHideMeaning(false)}
                                    className="text-xs font-brand font-black text-blue-600 hover:underline cursor-pointer"
                                  >
                                    Tampilkan Jawaban &amp; Trik Ingat
                                  </button>
                                </div>
                              ) : (
                                <>
                                  <div className="space-y-0.5 text-center sm:text-left">
                                    <p className="text-[10px] font-brand font-black uppercase tracking-wider text-slate-400">
                                      Arti &amp; Cara Baca
                                    </p>
                                    <p className="text-base sm:text-lg font-brand font-black text-slate-900 leading-snug">
                                      {activeStudyStep.item.meaning}
                                    </p>
                                  </div>

                                  <div className="rounded-2xl bg-amber-50/65 border border-amber-200/70 px-4 py-3 flex items-start gap-2.5">
                                    <Lightbulb
                                      weight="fill"
                                      className="w-4 h-4 text-amber-500 shrink-0 mt-0.5"
                                    />
                                    <p className="text-xs sm:text-[13px] font-medium text-amber-950/90 leading-relaxed">
                                      {activeStudyStep.item.mnemonic}
                                    </p>
                                  </div>
                                </>
                              )}
                            </div>
                          </article>
                        ) : (
                          /* Dedicated Grammar Focus Card */
                          <article className="bg-white rounded-3xl border border-slate-200/90 p-5 sm:p-6 shadow-[0_10px_32px_-16px_rgba(15,23,42,0.14)] space-y-4">
                            <div className="flex flex-wrap items-center justify-between gap-2">
                              <div className="flex items-center gap-2.5 min-w-0">
                                <span className="w-8 h-8 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
                                  <BookOpen weight="bold" className="w-4 h-4" />
                                </span>
                                <div className="min-w-0">
                                  <p className="text-[10px] font-brand font-black uppercase tracking-wider text-blue-600 leading-none">
                                    Rumus Pola · {activeStudyStep.grammar.code}
                                  </p>
                                  <h2 className="text-sm sm:text-base font-brand font-black text-slate-900 truncate mt-0.5">
                                    {activeStudyStep.grammar.title}
                                  </h2>
                                </div>
                              </div>
                              <Link
                                to={`/grammar/${activeStudyStep.grammar.code}`}
                                className="text-xs font-brand font-bold text-blue-600 hover:text-blue-700 hover:underline shrink-0"
                              >
                                Detail Lengkap →
                              </Link>
                            </div>

                            <div className="rounded-2xl bg-blue-50/70 border border-blue-200/80 text-slate-900 px-4 py-4 space-y-1.5">
                              <p className="text-[10px] font-brand font-black uppercase tracking-wider text-blue-700">
                                Susunan Kalimat
                              </p>
                              <p className="text-base sm:text-lg font-brand font-black tracking-tight leading-relaxed text-slate-900">
                                {activeStudyStep.grammar.formula}
                              </p>
                              {activeStudyStep.grammar.formulaReading &&
                                (isIpaText(activeStudyStep.grammar.formulaReading) ? (
                                  <div className="pt-0.5 flex flex-wrap items-center gap-2">
                                    {revealedIpaKeys[`batch-${batchNumber}-formula-ipa`] && (
                                      <p className="text-xs font-mono font-semibold text-blue-700">
                                        {activeStudyStep.grammar.formulaReading}
                                      </p>
                                    )}
                                    <button
                                      type="button"
                                      onClick={() => toggleIpaKey(`batch-${batchNumber}-formula-ipa`)}
                                      className="text-[11px] font-brand font-bold text-blue-600 hover:text-blue-700 underline underline-offset-2 cursor-pointer"
                                    >
                                      {revealedIpaKeys[`batch-${batchNumber}-formula-ipa`]
                                        ? 'Sembunyikan Panduan Baca'
                                        : 'Lihat Panduan Baca'}
                                    </button>
                                  </div>
                                ) : (
                                  <p className="text-xs font-semibold text-slate-600">
                                    Cara baca: {activeStudyStep.grammar.formulaReading}
                                  </p>
                                ))}
                            </div>

                            <p className="text-xs sm:text-sm font-medium text-slate-600 leading-relaxed">
                              {activeStudyStep.grammar.explanation}
                            </p>

                            {activeStudyStep.grammar.examples?.[0] && (
                              <div className="rounded-2xl bg-slate-50 border border-slate-200/80 px-4 py-3 flex items-center justify-between gap-3">
                                <div className="min-w-0 space-y-0.5">
                                  <p className="text-[10px] font-brand font-black uppercase tracking-wider text-emerald-600">
                                    Contoh Nyata
                                  </p>
                                  <p
                                    lang={htmlLang}
                                    className="text-sm font-black text-slate-900 break-words"
                                  >
                                    {activeStudyStep.grammar.examples[0].jp}
                                  </p>
                                  <p className="text-xs text-slate-600">
                                    {activeStudyStep.grammar.examples[0].id}
                                  </p>
                                </div>
                                <button
                                  type="button"
                                  onClick={() =>
                                    handlePlay(
                                      `batch-${batchNumber}-grammar-ex`,
                                      activeStudyStep.grammar.examples![0].jp
                                    )
                                  }
                                  aria-label="Putar contoh kalimat"
                                  className={`h-9 px-3 rounded-full text-xs font-brand font-black inline-flex items-center gap-1.5 shrink-0 transition-all cursor-pointer ${
                                    playingKey === `batch-${batchNumber}-grammar-ex`
                                      ? 'bg-blue-600 text-white'
                                      : 'bg-blue-50 text-blue-700 hover:bg-blue-100'
                                  }`}
                                >
                                  <SpeakerHigh weight="fill" className="w-3.5 h-3.5" />
                                  Dengar
                                </button>
                              </div>
                            )}
                          </article>
                        )}
                      </motion.div>
                    </AnimatePresence>
                  </MotionConfig>
                )}

                {isLastStudyStep && batch.contrastiveTip && (
                  <div className="bg-amber-50/90 rounded-2xl border border-amber-300/90 px-4 py-3 flex items-start gap-2.5">
                    <Warning weight="fill" className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                    <p className="text-xs font-semibold text-amber-950 leading-relaxed">
                      <span className="font-black">Catatan Penting: </span>
                      {batch.contrastiveTip}
                    </p>
                  </div>
                )}
              </>
            )}
          </div>
        </main>

        {/* Single Unambiguous Bottom Action Bar */}
        <footer className="shrink-0 bg-white border-t-2 border-slate-200 px-4 sm:px-6 py-4">
          <div className="max-w-xl mx-auto flex flex-col-reverse sm:flex-row items-center justify-between gap-3">
            <div className="flex items-center justify-between sm:justify-start gap-3 w-full sm:w-auto">
              {isShowingGuide ? (
                safeGuideStep > 0 ? (
                  <button
                    type="button"
                    onClick={() => goToGuideStep(safeGuideStep - 1)}
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-brand font-bold text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition-colors cursor-pointer"
                  >
                    <ArrowLeft weight="bold" className="w-4 h-4" />
                    Kembali
                  </button>
                ) : (
                  renderScriptHelperLink() ?? (
                    <span className="text-xs font-semibold text-slate-400">
                      Panduan singkat
                    </span>
                  )
                )
              ) : safeStudyIdx > 0 ? (
                <button
                  type="button"
                  onClick={() => goToStudyStep(safeStudyIdx - 1)}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-brand font-bold text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition-colors cursor-pointer"
                >
                  <ArrowLeft weight="bold" className="w-4 h-4" />
                  Kartu Sebelumnya
                </button>
              ) : (
                renderScriptHelperLink()
              )}

              {(isShowingGuide || !isLastStudyStep) && (
                <button
                  type="button"
                  onClick={() => {
                    triggerHaptic('tap')
                    audioService.stopSpeech()
                    onStartQuiz()
                  }}
                  className="text-xs font-brand font-bold text-slate-500 hover:text-blue-700 px-2.5 py-1.5 rounded-lg hover:bg-blue-50 transition-colors cursor-pointer"
                >
                  Langsung Latihan →
                </button>
              )}
            </div>

            {isShowingGuide ? (
              <Button3D
                variant={isLastGuideStep ? 'emerald' : 'blue'}
                size="lg"
                onClick={() => {
                  triggerHaptic('tap')
                  if (isLastGuideStep) {
                    setGuideDismissed(true)
                  } else {
                    goToGuideStep(safeGuideStep + 1)
                  }
                }}
                className="w-full sm:w-auto text-sm"
              >
                <span>
                  {isLastGuideStep ? 'Mulai Kenalan Materi' : 'Lanjut Tips Berikutnya'}
                </span>
                <ArrowRight weight="bold" className="w-4 h-4" />
              </Button3D>
            ) : !isLastStudyStep ? (
              <Button3D
                variant="blue"
                size="lg"
                onClick={() => goToStudyStep(safeStudyIdx + 1)}
                className="w-full sm:w-auto text-sm normal-case"
              >
                <span>Lanjut: {nextStudyLabel}</span>
                <ArrowRight weight="bold" className="w-4 h-4" />
              </Button3D>
            ) : (
              <Button3D
                variant="emerald"
                size="lg"
                onClick={() => {
                  triggerHaptic('tap')
                  audioService.stopSpeech()
                  onStartQuiz()
                }}
                className="w-full sm:w-auto text-sm"
              >
                <span>Mulai Soal Latihan</span>
                <ArrowRight weight="bold" className="w-4 h-4" />
              </Button3D>
            )}
          </div>
        </footer>
      </div>
    )
  }

  // Fallback legacy 3-slide layout when invoked without a batch segment
  const currentSlideIndex = SLIDE_TABS.findIndex((t) => t.id === activeSlide)
  const headerProgressPercent =
    typeof progressPercent === 'number'
      ? progressPercent
      : activeSlide === 'vocab'
        ? 10
        : activeSlide === 'grammar'
          ? 20
          : 30

  const handlePrevSlide = () => {
    triggerHaptic('tap')
    if (currentSlideIndex > 0) {
      setActiveSlide(SLIDE_TABS[currentSlideIndex - 1].id)
    }
  }

  const handleNextSlide = () => {
    triggerHaptic('tap')
    if (currentSlideIndex < SLIDE_TABS.length - 1) {
      setActiveSlide(SLIDE_TABS[currentSlideIndex + 1].id)
    } else {
      onStartQuiz()
    }
  }

  return (
    <div className="min-h-screen h-screen flex flex-col bg-[#FAFAF9] text-slate-900 font-sans overflow-hidden">
      <ExerciseSessionHeader
        onExit={() => {
          audioService.stopSpeech()
          onExit()
        }}
        exitAriaLabel="Keluar ke Kurikulum"
        progressPercent={headerProgressPercent}
        progressFillClass="bg-blue-500"
        counterLabel={counterLabel || `Materi ${currentSlideIndex + 1}/3`}
        rightSlot={
          <span className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-amber-50 border border-amber-200 text-xs font-black text-amber-700 shrink-0">
            <Sparkle weight="fill" className="w-4 h-4 text-amber-500" />+{xpReward} XP
          </span>
        }
      />

      <main className="flex-1 overflow-y-auto px-4 sm:px-6 py-5 sm:py-7">
        <div className="max-w-3xl mx-auto space-y-5 pb-6">
          <div className="bg-white rounded-3xl border-2 border-blue-200/90 p-5 sm:p-6 shadow-xs flex flex-col sm:flex-row sm:items-center gap-4">
            <Mera voice pose="curious" canNap className="size-18 mx-auto sm:mx-0" />
            <div className="space-y-1.5 min-w-0 text-center sm:text-left">
              <span className="inline-flex items-center gap-1 text-[10px] font-brand font-black uppercase tracking-wider text-blue-600">
                <Sparkle weight="fill" className="w-3 h-3" />
                Pahami Materi Dulu • {lessonTitle}
              </span>
              <h1 className="text-lg sm:text-xl font-brand font-black text-slate-900 leading-snug">
                {deck.headline}
              </h1>
              <p className="text-xs sm:text-sm font-medium text-slate-600 leading-relaxed">
                {deck.subtitle}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2 p-1.5 rounded-2xl bg-slate-200/70 border border-slate-200">
            {SLIDE_TABS.map((tab) => {
              const isSelected = activeSlide === tab.id
              return (
                <button
                  key={tab.id}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => {
                    triggerHaptic('tap')
                    setActiveSlide(tab.id)
                  }}
                  className={`min-h-[42px] px-2.5 py-2 rounded-xl text-xs font-brand font-black transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                    isSelected
                      ? 'bg-white text-blue-700 shadow-xs border border-blue-200'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-white/50'
                  }`}
                >
                  <span
                    className={`w-5 h-5 rounded-full text-[10px] font-black flex items-center justify-center shrink-0 ${
                      isSelected ? 'bg-blue-600 text-white' : 'bg-slate-300/80 text-slate-700'
                    }`}
                  >
                    {tab.step}
                  </span>
                  <span className="truncate">{tab.label}</span>
                </button>
              )
            })}
          </div>

          {activeSlide === 'vocab' && (
            <div className="space-y-4">
              {deck.items.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {deck.items.map((item, idx) => {
                    const normalKey = `normal-${idx}`
                    const slowKey = `slow-${idx}`

                    return (
                      <div
                        key={`${item.symbol}-${idx}`}
                        className="bg-white rounded-3xl border-2 border-slate-200/90 p-4 sm:p-5 shadow-[0_3px_0_0_rgba(15,23,42,0.05)] space-y-3"
                      >
                        <div className="flex items-start justify-between gap-3">
                          <div className="min-w-0 space-y-1">
                            <span
                              lang={htmlLang}
                              className="text-2xl sm:text-3xl font-black text-slate-900 block leading-tight break-words"
                            >
                              {item.symbol}
                            </span>
                            {renderReadingChip(item.reading, `legacy-ipa-${idx}`)}
                            {shouldDisplaySpokenPreview(item) && (
                              <p className="text-[11px] font-semibold text-amber-800 bg-amber-50/90 border border-amber-200/80 rounded-lg px-2 py-0.5 inline-block">
                                Yang diucapkan:{' '}
                                <span lang={htmlLang} className="font-bold text-slate-800">
                                  “{item.speakText}”
                                </span>
                              </p>
                            )}
                            <p className="text-xs font-bold text-slate-700 pt-0.5">
                              {item.meaning}
                            </p>
                          </div>

                          <div className="flex items-center gap-1.5 shrink-0">
                            <button
                              type="button"
                              onClick={() => handlePlay(normalKey, item.speakText)}
                              aria-label={`Putar suara ${item.symbol}`}
                              className={`min-h-[38px] px-2.5 rounded-xl border-2 text-[11px] font-brand font-black inline-flex items-center gap-1 transition-colors cursor-pointer ${
                                playingKey === normalKey
                                  ? 'bg-blue-600 border-blue-700 text-white'
                                  : 'bg-blue-50 border-blue-200 text-blue-700 hover:bg-blue-100'
                              }`}
                            >
                              <SpeakerHigh weight="fill" className="w-3.5 h-3.5" />
                              Normal
                            </button>
                            <button
                              type="button"
                              onClick={() =>
                                handlePlay(slowKey, item.speakText, SLOW_SPEECH_RATE)
                              }
                              aria-label={`Putar pelan ${item.symbol}`}
                              className={`min-h-[38px] px-2 rounded-xl border-2 text-[11px] font-brand font-black transition-colors cursor-pointer ${
                                playingKey === slowKey
                                  ? 'bg-blue-600 border-blue-700 text-white'
                                  : 'bg-white border-slate-200 text-slate-600 hover:border-blue-300'
                              }`}
                            >
                              0.6x
                            </button>
                          </div>
                        </div>

                        <div className="rounded-2xl bg-amber-50/75 border border-amber-200/80 px-3 py-2 flex items-start gap-2">
                          <Lightbulb weight="fill" className="w-3.5 h-3.5 text-amber-500 shrink-0 mt-0.5" />
                          <p className="text-[11px] font-medium text-amber-950 leading-relaxed">
                            {item.mnemonic}
                          </p>
                        </div>
                      </div>
                    )
                  })}
                </div>
              ) : (
                <div className="bg-white rounded-3xl border-2 border-slate-200 p-6 text-center space-y-2">
                  <p className="text-sm font-bold text-slate-800">
                    Fokus sesi ini berpusat pada penerapan pola tata bahasa.
                  </p>
                  <p className="text-xs text-slate-500">
                    Klik tab <strong>2. Rumus &amp; Pola</strong> untuk mempelajari strukturnya.
                  </p>
                </div>
              )}
            </div>
          )}

          {activeSlide === 'grammar' && (
            <div className="bg-white rounded-3xl border-2 border-blue-200/90 p-5 sm:p-6 shadow-xs space-y-4">
              {deck.grammarSummary ? (
                <>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-blue-50 border border-blue-200 text-[11px] font-brand font-black text-blue-700">
                      <BookOpen weight="bold" className="w-3.5 h-3.5" />
                      {deck.grammarSummary.code}
                    </span>
                    <Link
                      to={`/grammar/${deck.grammarSummary.code}`}
                      className="text-xs font-bold text-blue-600 hover:text-blue-800 hover:underline"
                    >
                      Buka Detail Lengkap →
                    </Link>
                  </div>

                  <div className="space-y-1">
                    <h2 className="text-base sm:text-lg font-brand font-black text-slate-900">
                      {deck.grammarSummary.title}
                    </h2>
                    <p className="text-xs sm:text-sm font-medium text-slate-600 leading-relaxed">
                      {deck.grammarSummary.explanation}
                    </p>
                  </div>

                  <div className="rounded-2xl bg-blue-50/70 border border-blue-200/80 text-slate-900 p-4 space-y-1">
                    <p className="text-[10px] font-brand font-black uppercase tracking-wider text-blue-700">
                      Rumus Pola Kalimat
                    </p>
                    <p className="text-base sm:text-lg font-black tracking-wide text-slate-900">
                      {deck.grammarSummary.formula}
                    </p>
                    {deck.grammarSummary.formulaReading &&
                      (isIpaText(deck.grammarSummary.formulaReading) ? (
                        <div className="pt-1 flex flex-wrap items-center gap-2">
                          {revealedIpaKeys['legacy-formula-ipa'] && (
                            <p className="text-xs font-mono font-semibold text-blue-700">
                              {deck.grammarSummary.formulaReading}
                            </p>
                          )}
                          <button
                            type="button"
                            onClick={() => toggleIpaKey('legacy-formula-ipa')}
                            className="text-[11px] font-brand font-bold text-blue-600 hover:text-blue-700 underline underline-offset-2 cursor-pointer"
                          >
                            {revealedIpaKeys['legacy-formula-ipa']
                              ? 'Sembunyikan Panduan Baca'
                              : 'Panduan Baca'}
                          </button>
                        </div>
                      ) : (
                        <p className="text-xs font-semibold text-slate-600">
                          Cara baca: {deck.grammarSummary.formulaReading}
                        </p>
                      ))}
                  </div>

                  {deck.grammarSummary.examples && deck.grammarSummary.examples.length > 0 && (
                    <div className="space-y-2.5 pt-1">
                      <p className="text-[11px] font-brand font-black uppercase tracking-wider text-slate-500">
                        Contoh Penggunaan Nyata
                      </p>
                      <div className="space-y-2">
                        {deck.grammarSummary.examples.map((ex, idx) => {
                          const exKey = `gp-ex-${idx}`
                          return (
                            <div
                              key={`${ex.jp}-${idx}`}
                              className="rounded-2xl bg-slate-50 border border-slate-200 px-4 py-3 flex items-center justify-between gap-3"
                            >
                              <div className="space-y-0.5 min-w-0">
                                <p lang={htmlLang} className="text-sm sm:text-base font-black text-slate-900">
                                  {ex.jp}
                                </p>
                                {isIpaText(ex.reading) ? (
                                  <div className="flex flex-wrap items-center gap-1.5 py-0.5">
                                    {revealedIpaKeys[`gp-ex-ipa-${idx}`] && (
                                      <p className="text-xs font-mono font-bold text-blue-700">
                                        {ex.reading}
                                      </p>
                                    )}
                                    <button
                                      type="button"
                                      onClick={() => toggleIpaKey(`gp-ex-ipa-${idx}`)}
                                      className="text-[11px] font-brand font-bold text-slate-500 hover:text-blue-700 underline underline-offset-2 cursor-pointer"
                                    >
                                      {revealedIpaKeys[`gp-ex-ipa-${idx}`]
                                        ? 'Sembunyikan'
                                        : 'Panduan Baca'}
                                    </button>
                                  </div>
                                ) : (
                                  <p className="text-xs font-bold text-blue-700">{ex.reading}</p>
                                )}
                                <p className="text-xs font-medium text-slate-600">{ex.id}</p>
                              </div>
                              <button
                                type="button"
                                onClick={() => handlePlay(exKey, ex.jp)}
                                aria-label={`Putar contoh ${ex.jp}`}
                                className={`min-h-[38px] px-3 rounded-xl border-2 text-xs font-brand font-black inline-flex items-center gap-1 shrink-0 transition-colors cursor-pointer ${
                                  playingKey === exKey
                                    ? 'bg-blue-600 border-blue-700 text-white'
                                    : 'bg-white border-slate-200 text-slate-700 hover:border-blue-300'
                                }`}
                              >
                                <SpeakerHigh weight="fill" className="w-3.5 h-3.5" />
                                Putar
                              </button>
                            </div>
                          )
                        })}
                      </div>
                    </div>
                  )}
                </>
              ) : (
                <div className="space-y-2 text-center py-4">
                  <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto">
                    <Translate weight="bold" className="w-6 h-6" />
                  </div>
                  <h2 className="text-base font-brand font-black text-slate-900">
                    Fokus Pengenalan Bunyi &amp; Aksara Dasar
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-600 max-w-md mx-auto leading-relaxed">
                    Pada tahap ini belum ada rumus tata bahasa yang rumit — pastikan kamu hafal bentuk dan suara setiap karakter di Slide 1 terlebih dahulu.
                  </p>
                </div>
              )}
            </div>
          )}

          {activeSlide === 'tips' && (
            <div className="space-y-4">
              <div className="bg-amber-50/90 rounded-3xl border-2 border-amber-300 p-5 sm:p-6 space-y-2.5 shadow-xs">
                <div className="flex items-center gap-2 text-amber-900">
                  <Warning weight="fill" className="w-5 h-5 text-amber-600 shrink-0" />
                  <h2 className="text-base font-brand font-black">
                    Jangan Tertukar! (Catatan Kontras Kunci)
                  </h2>
                </div>
                <p className="text-xs sm:text-sm font-medium text-amber-950 leading-relaxed">
                  {deck.contrastiveTip ||
                    'Perhatikan detail garis huruf kembar dan peran partikel sebelum memilih jawaban pada kuis.'}
                </p>
              </div>

              <div className="bg-white rounded-3xl border-2 border-emerald-200/90 p-5 sm:p-6 space-y-3 shadow-xs">
                <p className="text-xs font-brand font-black uppercase tracking-wider text-emerald-700">
                  Ringkasan Persiapan Sesi Kuis
                </p>
                <ul className="space-y-2 text-xs sm:text-sm font-medium text-slate-700">
                  <li className="flex items-center gap-2.5">
                    <CheckCircle weight="fill" className="w-4 h-4 text-emerald-500 shrink-0" />
                    <span>Sudah mendengarkan pelafalan Normal &amp; 0.6x huruf/kata kunci</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <CheckCircle weight="fill" className="w-4 h-4 text-emerald-500 shrink-0" />
                    <span>Memahami pola kalimat &amp; posisi partikel di Slide 2</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <CheckCircle weight="fill" className="w-4 h-4 text-emerald-500 shrink-0" />
                    <span>Jika nanti keliru saat kuis, soal akan muncul lagi untuk dilatih ulang di akhir sesi!</span>
                  </li>
                </ul>
              </div>
            </div>
          )}
        </div>
      </main>

      <footer className="shrink-0 bg-white border-t-2 border-slate-200 px-4 sm:px-6 py-4">
        <div className="max-w-3xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-2 w-full sm:w-auto justify-between sm:justify-start">
            {currentSlideIndex > 0 ? (
              <button
                type="button"
                onClick={handlePrevSlide}
                className="inline-flex items-center gap-1.5 text-xs font-brand font-black text-slate-600 hover:text-slate-900 px-3 py-2 rounded-xl hover:bg-slate-100 transition-colors cursor-pointer"
              >
                <ArrowLeft weight="bold" className="w-4 h-4" />
                Sebelumnya
              </button>
            ) : (
              renderScriptHelperLink() ?? (
                <span className="text-xs font-medium text-slate-500">
                  Langkah {currentSlideIndex + 1} dari 3
                </span>
              )
            )}

            <button
              type="button"
              onClick={onStartQuiz}
              className="text-xs font-bold text-slate-500 hover:text-blue-700 px-2.5 py-1.5 rounded-lg hover:bg-blue-50 transition-colors cursor-pointer"
            >
              Langsung Kuis →
            </button>
          </div>

          <Button3D
            variant={currentSlideIndex === SLIDE_TABS.length - 1 ? 'emerald' : 'blue'}
            size="lg"
            onClick={handleNextSlide}
            className="w-full sm:w-auto text-sm"
          >
            <span>
              {currentSlideIndex === SLIDE_TABS.length - 1
                ? 'Aku Sudah Paham, Mulai Latihan'
                : 'Lanjut Slide Berikutnya'}
            </span>
            <ArrowRight weight="bold" className="w-4 h-4" />
          </Button3D>
        </div>
      </footer>
    </div>
  )
}
