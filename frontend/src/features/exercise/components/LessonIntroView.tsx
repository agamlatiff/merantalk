import { useEffect, useRef, useState, type FC, type TouchEvent } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CaretLeft,
  CaretRight,
  CheckCircle,
  Lightbulb,
  SpeakerHigh,
  Sparkle,
  Translate,
  Warning,
} from '@phosphor-icons/react'
import type {
  LessonIntroDeck,
  StudyBatchSegment,
} from '@/features/exercise/constants/lessonIntroCards'
import {
  ExerciseSessionHeader,
  type TimelineStepSegment,
} from '@/features/exercise/components/ExerciseSessionHeader'
import { useActiveSpeechLocale } from '@/features/exercise/hooks/useActiveSpeechLocale'
import { Button3D } from '@/shared/components/ui/Button3D'
import { KodiCharacter } from '@/shared/components/ui/KodiCharacter'
import { audioService } from '@/shared/services/audioService'
import { useAudioStore } from '@/shared/store/audioStore'
import { triggerHaptic } from '@/shared/utils/haptics'
import { isIpaText } from '@/shared/utils/phonetics'

const SLOW_SPEECH_RATE = 0.58

type IntroSlideId = 'vocab' | 'grammar' | 'tips'

const SLIDE_TABS: Array<{ id: IntroSlideId; step: number; label: string }> = [
  { id: 'vocab', step: 1, label: 'Aksara & Kosakata' },
  { id: 'grammar', step: 2, label: 'Rumus & Pola' },
  { id: 'tips', step: 3, label: 'Jangan Tertukar!' },
]

export interface LessonIntroViewProps {
  lessonTitle: string
  xpReward: number
  deck: LessonIntroDeck
  batch?: StudyBatchSegment | null
  progressPercent?: number
  counterLabel?: string
  timelineSteps?: TimelineStepSegment[]
  onExit: () => void
  onStartQuiz: () => void
}

/**
 * Learn-Before-Quiz introduction & interleaved mini-batch view (Opsi A):
 * - In interleaved mode (`batch` provided), presents 2 focused cards before each 2-3 question block
 *   inside one unified progress bar.
 * - Automatically pronounces card 1 then card 2 sequentially when `autoPlayVoice` is enabled.
 */
export const LessonIntroView: FC<LessonIntroViewProps> = ({
  lessonTitle,
  xpReward,
  deck,
  batch,
  progressPercent,
  counterLabel,
  timelineSteps,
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
  const guideTouchStartXRef = useRef<number | null>(null)
  const manualInteractedRef = useRef(false)
  const speechLocale = useActiveSpeechLocale()

  const toggleIpaKey = (key: string) => {
    setRevealedIpaKeys((prev) => ({ ...prev, [key]: !prev[key] }))
  }

  const renderReadingChip = (reading: string, key: string) => {
    if (!reading.trim()) return null
    if (!isIpaText(reading)) {
      return (
        <span className="inline-block px-2.5 py-0.5 rounded-lg bg-blue-50 border border-blue-200 text-xs font-brand font-black text-blue-700">
          {reading}
        </span>
      )
    }

    const isOpen = Boolean(revealedIpaKeys[key])
    return (
      <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
        {isOpen && (
          <span className="inline-block px-2.5 py-0.5 rounded-lg bg-blue-50 border border-blue-200 text-xs font-mono font-bold text-blue-700">
            {reading}
          </span>
        )}
        <button
          type="button"
          onClick={() => toggleIpaKey(key)}
          className="inline-flex items-center px-2.5 py-0.5 rounded-lg border border-slate-200 bg-slate-50 hover:bg-blue-50 hover:border-blue-200 text-[11px] font-brand font-bold text-slate-600 hover:text-blue-700 transition-colors cursor-pointer"
        >
          {isOpen ? 'Sembunyikan' : 'Panduan Baca'}
        </button>
      </div>
    )
  }

  const handlePlay = (key: string, text: string, rate?: number) => {
    manualInteractedRef.current = true
    triggerHaptic('tap')
    audioService.stopSpeech()
    setPlayingKey(key)
    const clear = () => setPlayingKey((prev) => (prev === key ? null : prev))
    audioService.speakLanguage(text, speechLocale, clear, clear, rate)
  }

  const displayedItems = batch ? batch.items : deck.items
  const batchNumber = batch?.batchNumber ?? 1
  const leadSpeakText = displayedItems[0]?.speakText ?? ''
  const secondSpeakText = displayedItems[1]?.speakText ?? ''

  const renderZeroBeginnerGuide = () => {
    if (
      batchNumber !== 1 ||
      !deck.zeroBeginnerGuide ||
      deck.zeroBeginnerGuide.cards.length === 0
    ) {
      return null
    }

    const guide = deck.zeroBeginnerGuide
    const totalSteps = guide.cards.length
    const safeStep = Math.min(Math.max(guideStep, 0), totalSteps - 1)
    const activeCard = guide.cards[safeStep]
    const isFirstStep = safeStep === 0
    const isLastStep = safeStep === totalSteps - 1

    const goToStep = (nextIdx: number) => {
      const clamped = Math.min(Math.max(nextIdx, 0), totalSteps - 1)
      if (clamped === safeStep) return
      triggerHaptic('tap')
      setGuideDirection(clamped > safeStep ? 1 : -1)
      setGuideStep(clamped)
    }

    const handleDismissGuide = () => {
      triggerHaptic('tap')
      setGuideDismissed(true)
    }

    const handleReopenGuide = () => {
      triggerHaptic('tap')
      setGuideStep(0)
      setGuideDirection(1)
      setGuideDismissed(false)
    }

    const handleTouchStart = (e: TouchEvent<HTMLElement>) => {
      guideTouchStartXRef.current = e.touches[0]?.clientX ?? null
    }

    const handleTouchEnd = (e: TouchEvent<HTMLElement>) => {
      const startX = guideTouchStartXRef.current
      guideTouchStartXRef.current = null
      if (startX === null) return
      const endX = e.changedTouches[0]?.clientX ?? startX
      const deltaX = endX - startX
      if (deltaX <= -44 && !isLastStep) {
        goToStep(safeStep + 1)
      } else if (deltaX >= 44 && !isFirstStep) {
        goToStep(safeStep - 1)
      }
    }

    if (guideDismissed) {
      return (
        <div className="flex items-center justify-between gap-3 rounded-2xl bg-white/80 border border-slate-200/80 px-4 py-2.5">
          <div className="flex items-center gap-2 min-w-0">
            <CheckCircle weight="fill" className="w-4 h-4 text-emerald-500 shrink-0" />
            <span className="text-xs font-bold text-slate-600 truncate">
              {guide.title}
            </span>
          </div>
          <button
            type="button"
            onClick={handleReopenGuide}
            className="text-xs font-brand font-black text-blue-600 hover:text-blue-700 shrink-0 cursor-pointer transition-colors"
          >
            Lihat lagi
          </button>
        </div>
      )
    }

    return (
      <section
        aria-label={guide.title}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        className="bg-white rounded-3xl border border-slate-200/90 shadow-[0_6px_24px_-12px_rgba(15,23,42,0.12)] overflow-hidden"
      >
        {/* Top stepper bar */}
        <div className="flex items-center justify-between gap-3 px-5 pt-4 pb-3 border-b border-slate-100">
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-blue-50 text-blue-600 shrink-0">
              <Sparkle weight="fill" className="w-3.5 h-3.5" />
            </span>
            <div className="min-w-0">
              <p className="text-[10px] font-brand font-black uppercase tracking-wider text-blue-600 leading-none">
                Mulai dari 0 · Langkah {safeStep + 1} dari {totalSteps}
              </p>
              <h2 className="text-xs sm:text-sm font-brand font-extrabold text-slate-800 truncate mt-0.5">
                {guide.title}
              </h2>
            </div>
          </div>

          <button
            type="button"
            onClick={handleDismissGuide}
            className="text-xs font-bold text-slate-400 hover:text-slate-700 px-2 py-1 rounded-lg hover:bg-slate-100/80 transition-colors shrink-0 cursor-pointer"
          >
            Lewati
          </button>
        </div>

        {/* Single focused slide body */}
        <div className="px-5 py-4 sm:px-6 sm:py-5 min-h-[152px] flex flex-col justify-center">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={`${activeCard.badge}-${safeStep}`}
              initial={{ opacity: 0, x: guideDirection * 18 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: guideDirection * -18 }}
              transition={{ duration: 0.18, ease: 'easeOut' }}
              className="space-y-3"
            >
              <div className="space-y-1.5">
                <span className="inline-block text-[11px] font-brand font-black uppercase tracking-wider text-emerald-600">
                  {activeCard.badge}
                </span>
                <h3 className="text-base sm:text-lg font-brand font-black text-slate-900 leading-snug">
                  {activeCard.heading}
                </h3>
                <p className="text-xs sm:text-sm font-medium text-slate-600 leading-relaxed max-w-2xl">
                  {activeCard.description}
                </p>
              </div>

              <div className="inline-flex flex-wrap items-center gap-2 rounded-2xl bg-slate-50 px-3.5 py-2 text-xs font-bold text-slate-800">
                <span className="text-[10px] font-brand font-black uppercase tracking-wider text-slate-400">
                  Contoh
                </span>
                <span className="text-slate-900 break-words">{activeCard.example}</span>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Bottom stepper controls & progress dots */}
        <div className="flex items-center justify-between gap-3 px-5 py-3 bg-slate-50/70 border-t border-slate-100">
          <div className="flex items-center gap-1.5" role="tablist" aria-label="Langkah panduan pemula">
            {guide.cards.map((card, idx) => {
              const isActive = idx === safeStep
              const isCompleted = idx < safeStep
              return (
                <button
                  key={`dot-${card.badge}-${idx}`}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-label={`Langkah ${idx + 1}: ${card.heading}`}
                  onClick={() => goToStep(idx)}
                  className={`h-2 rounded-full transition-all cursor-pointer ${
                    isActive
                      ? 'w-7 bg-blue-600'
                      : isCompleted
                        ? 'w-2.5 bg-blue-300 hover:bg-blue-400'
                        : 'w-2.5 bg-slate-200 hover:bg-slate-300'
                  }`}
                />
              )
            })}
          </div>

          <div className="flex items-center gap-2">
            {!isFirstStep && (
              <button
                type="button"
                onClick={() => goToStep(safeStep - 1)}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-brand font-bold text-slate-600 hover:text-slate-900 hover:bg-slate-200/70 transition-colors cursor-pointer"
              >
                <CaretLeft weight="bold" className="w-3.5 h-3.5" />
                Kembali
              </button>
            )}

            {isLastStep ? (
              <button
                type="button"
                onClick={handleDismissGuide}
                className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-brand font-black shadow-xs transition-colors cursor-pointer"
              >
                <CheckCircle weight="fill" className="w-4 h-4" />
                Paham, Lanjut!
              </button>
            ) : (
              <button
                type="button"
                onClick={() => goToStep(safeStep + 1)}
                className="inline-flex items-center gap-1 px-4 py-1.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-brand font-black shadow-xs transition-colors cursor-pointer"
              >
                Lanjut
                <CaretRight weight="bold" className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>
      </section>
    )
  }

  // Auto-play card 1 then card 2 sequentially when a study batch opens
  useEffect(() => {
    manualInteractedRef.current = false
    if (!leadSpeakText) return

    let cancelled = false
    let followUpTimer: number | null = null
    const firstKey = batch ? `batch-${batchNumber}-normal-0` : 'normal-0'
    const secondKey = batch ? `batch-${batchNumber}-normal-1` : 'normal-1'

    const startTimer = window.setTimeout(() => {
      if (cancelled || manualInteractedRef.current) return
      const { autoPlayVoice, audioMode } = useAudioStore.getState()
      if (!autoPlayVoice || audioMode === 'muted') return

      audioService.stopSpeech()
      setPlayingKey(firstKey)

      const finishFirst = () => {
        setPlayingKey((prev) => (prev === firstKey ? null : prev))
        if (cancelled || manualInteractedRef.current || !secondSpeakText || !batch) {
          return
        }
        followUpTimer = window.setTimeout(() => {
          if (cancelled || manualInteractedRef.current) return
          const latest = useAudioStore.getState()
          if (!latest.autoPlayVoice || latest.audioMode === 'muted') return
          setPlayingKey(secondKey)
          const clearSecond = () =>
            setPlayingKey((prev) => (prev === secondKey ? null : prev))
          audioService.speakLanguage(secondSpeakText, speechLocale, clearSecond, clearSecond)
        }, 650)
      }

      audioService.speakLanguage(leadSpeakText, speechLocale, finishFirst, finishFirst)
    }, 220)

    return () => {
      cancelled = true
      window.clearTimeout(startTimer)
      if (followUpTimer !== null) {
        window.clearTimeout(followUpTimer)
      }
      audioService.stopSpeech()
    }
  }, [batch, batchNumber, leadSpeakText, secondSpeakText, speechLocale])

  // Interleaved mini-batch mode (Opsi A)
  if (batch) {
    const resolvedProgress = typeof progressPercent === 'number' ? progressPercent : 10
    const resolvedCounter =
      counterLabel || `Materi ${batch.batchNumber}/${batch.totalBatches}`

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
          timelineSteps={timelineSteps}
          rightSlot={
            <span className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-amber-50 border border-amber-200 text-xs font-black text-amber-700 shrink-0">
              <Sparkle weight="fill" className="w-4 h-4 text-amber-500" />+{xpReward} XP
            </span>
          }
        />

        <main className="flex-1 overflow-y-auto px-4 sm:px-6 py-5 sm:py-7">
          <div className="max-w-3xl mx-auto space-y-5 pb-6">
            {/* Clean Editorial Batch Header (No heavy outer box) */}
            <header className="flex items-center gap-3.5 sm:gap-4 px-1 pt-0.5">
              <KodiCharacter
                emotion="studying"
                size={56}
                interactive={false}
                className="shrink-0"
              />
              <div className="space-y-0.5 min-w-0">
                <p className="text-[11px] font-brand font-extrabold text-blue-600 truncate">
                  Tahap Materi {batch.batchNumber}/{batch.totalBatches}
                  <span className="text-slate-300 mx-1.5">·</span>
                  <span className="text-slate-500 font-bold">{lessonTitle}</span>
                </p>
                <h1 className="text-lg sm:text-xl font-brand font-black text-slate-900 leading-tight">
                  {batch.batchNumber === 1
                    ? 'Kenali Dulu Sebelum Latihan'
                    : 'Materi Baru Untuk Soal Berikutnya'}
                </h1>
                <p className="text-xs sm:text-sm font-medium text-slate-500 leading-snug">
                  {displayedItems.length > 0
                    ? 'Dengarkan pelafalannya (Normal atau 0.6×) lalu langsung praktik.'
                    : 'Pahami pola kalimat kunci berikut sebelum langsung mengerjakan soal latihan.'}
                </p>
              </div>
            </header>

            {/* Zero-Beginner Opening Guide (Batch 1 Only) */}
            {renderZeroBeginnerGuide()}

            {/* 2-Card Focused Study Grid (Equal-height balanced cards) */}
            {displayedItems.length > 0 && (
              <div
                className={`grid grid-cols-1 ${
                  displayedItems.length > 1 ? 'sm:grid-cols-2' : ''
                } gap-4 items-stretch`}
              >
                {displayedItems.map((item, idx) => {
                  const normalKey = `batch-${batchNumber}-normal-${idx}`
                  const slowKey = `batch-${batchNumber}-slow-${idx}`
                  const isPlaying = playingKey === normalKey || playingKey === slowKey

                  return (
                    <div
                      key={`${item.symbol}-${idx}`}
                      className={`h-full bg-white rounded-3xl border p-5 shadow-[0_4px_18px_-10px_rgba(15,23,42,0.12)] flex flex-col justify-between gap-4 transition-all ${
                        isPlaying
                          ? 'border-blue-400 ring-2 ring-blue-100 -translate-y-0.5'
                          : 'border-slate-200/90 hover:border-slate-300'
                      }`}
                    >
                      {/* Top: Word + Audio buttons + Meaning */}
                      <div className="space-y-2.5">
                        <div className="flex items-start justify-between gap-3">
                          <span className="text-xl sm:text-2xl font-brand font-black text-slate-900 leading-snug tracking-tight break-words">
                            {item.symbol}
                          </span>

                          <div className="flex items-center gap-1.5 shrink-0 pt-0.5">
                            <button
                              type="button"
                              onClick={() => handlePlay(normalKey, item.speakText)}
                              aria-label={`Putar suara ${item.symbol}`}
                              className={`h-9 px-3 rounded-full text-[11px] font-brand font-black inline-flex items-center gap-1.5 transition-all cursor-pointer ${
                                playingKey === normalKey
                                  ? 'bg-blue-600 text-white shadow-sm'
                                  : 'bg-blue-50 text-blue-700 hover:bg-blue-100'
                              }`}
                            >
                              <SpeakerHigh weight="fill" className="w-3.5 h-3.5" />
                              Dengar
                            </button>
                            <button
                              type="button"
                              onClick={() =>
                                handlePlay(slowKey, item.speakText, SLOW_SPEECH_RATE)
                              }
                              aria-label={`Putar pelan ${item.symbol}`}
                              className={`h-9 px-2.5 rounded-full border text-[11px] font-brand font-black transition-all cursor-pointer ${
                                playingKey === slowKey
                                  ? 'bg-blue-600 border-blue-600 text-white'
                                  : 'bg-white border-slate-200 text-slate-600 hover:border-blue-300 hover:text-blue-700'
                              }`}
                            >
                              0.6×
                            </button>
                          </div>
                        </div>

                        <div className="space-y-1.5">
                          <p className="text-sm font-bold text-slate-700 leading-snug">
                            {item.meaning}
                          </p>
                          {renderReadingChip(item.reading, `batch-${batchNumber}-ipa-${idx}`)}
                        </div>
                      </div>

                      {/* Bottom-anchored subtle tip */}
                      <div className="rounded-2xl bg-amber-50/55 border border-amber-200/60 px-3.5 py-2.5 flex items-start gap-2">
                        <Lightbulb
                          weight="fill"
                          className="w-3.5 h-3.5 text-amber-500 shrink-0 mt-0.5"
                        />
                        <p className="text-[11px] sm:text-xs font-medium text-amber-950/90 leading-relaxed">
                          {item.mnemonic}
                        </p>
                      </div>
                    </div>
                  )
                })}
              </div>
            )}

            {/* Clean Light Editorial Grammar Formula Card */}
            {batch.grammarSummary && (
              <div className="bg-white rounded-3xl border border-slate-200/90 p-5 shadow-[0_4px_18px_-10px_rgba(15,23,42,0.1)] space-y-3.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2 min-w-0">
                    <span className="w-7 h-7 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
                      <BookOpen weight="bold" className="w-4 h-4" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-[10px] font-brand font-black uppercase tracking-wider text-blue-600 leading-none">
                        Rumus Pola
                      </p>
                      <h2 className="text-xs sm:text-sm font-brand font-black text-slate-900 truncate mt-0.5">
                        {batch.grammarSummary.title}
                      </h2>
                    </div>
                  </div>
                  <Link
                    to={`/grammar/${batch.grammarSummary.code}`}
                    className="text-xs font-brand font-bold text-blue-600 hover:text-blue-700 hover:underline shrink-0"
                  >
                    Detail Lengkap →
                  </Link>
                </div>

                <div className="rounded-2xl bg-gradient-to-br from-slate-50 via-white to-blue-50/50 border border-slate-200/80 px-4 py-3.5 space-y-2.5">
                  <p className="text-sm sm:text-base font-brand font-black text-slate-900 tracking-tight leading-relaxed">
                    {batch.grammarSummary.formula}
                  </p>

                  {batch.grammarSummary.examples?.[0] && (
                    <div className="pt-2 border-t border-slate-200/70 flex flex-wrap items-baseline gap-x-2 gap-y-0.5 text-xs">
                      <span className="text-[10px] font-brand font-black uppercase tracking-wider text-emerald-600">
                        Contoh
                      </span>
                      <span className="font-bold text-slate-900">
                        {batch.grammarSummary.examples[0].jp}
                      </span>
                      <span className="text-slate-500">
                        — {batch.grammarSummary.examples[0].id}
                      </span>
                    </div>
                  )}

                  {batch.grammarSummary.formulaReading &&
                    (isIpaText(batch.grammarSummary.formulaReading) ? (
                      <div className="pt-0.5 flex flex-wrap items-center gap-2">
                        {revealedIpaKeys[`batch-${batchNumber}-formula-ipa`] && (
                          <p className="text-xs font-mono font-semibold text-blue-700 bg-blue-50 px-2.5 py-0.5 rounded-lg">
                            {batch.grammarSummary.formulaReading}
                          </p>
                        )}
                        <button
                          type="button"
                          onClick={() => toggleIpaKey(`batch-${batchNumber}-formula-ipa`)}
                          className="text-[11px] font-brand font-bold text-slate-500 hover:text-blue-700 underline underline-offset-2 cursor-pointer"
                        >
                          {revealedIpaKeys[`batch-${batchNumber}-formula-ipa`]
                            ? 'Sembunyikan Panduan Baca'
                            : 'Lihat Panduan Baca'}
                        </button>
                      </div>
                    ) : (
                      <p className="text-xs font-semibold text-slate-600">
                        Cara baca: {batch.grammarSummary.formulaReading}
                      </p>
                    ))}
                </div>

                <p className="text-xs font-medium text-slate-600 leading-relaxed">
                  {batch.grammarSummary.explanation}
                </p>
              </div>
            )}

            {/* Contrastive Warning Tip on Final Batch */}
            {batch.contrastiveTip && (
              <div className="bg-amber-50/90 rounded-2xl border-2 border-amber-300/90 px-4 py-3 flex items-start gap-2.5">
                <Warning weight="fill" className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                <p className="text-xs font-semibold text-amber-950 leading-relaxed">
                  <span className="font-black">Catatan Penting: </span>
                  {batch.contrastiveTip}
                </p>
              </div>
            )}
          </div>
        </main>

        <footer className="shrink-0 bg-white border-t-2 border-slate-200 px-4 sm:px-6 py-4">
          <div className="max-w-3xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
            <div className="flex items-center gap-2 w-full sm:w-auto justify-between sm:justify-start">
              {deck.kanaLinkScript ? (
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
              ) : speechLocale === 'de-DE' ? (
                <Link
                  to="/alfabet/de"
                  className="inline-flex items-center gap-1.5 text-xs font-brand font-black text-blue-700 hover:text-blue-800 px-3 py-2 rounded-xl hover:bg-blue-50 transition-colors"
                >
                  <Translate weight="bold" className="w-4 h-4" />
                  Huruf &amp; Bunyi Jerman (Ä Ö Ü ß)
                </Link>
              ) : speechLocale === 'en-US' ? (
                <Link
                  to="/alfabet/en"
                  className="inline-flex items-center gap-1.5 text-xs font-brand font-black text-blue-700 hover:text-blue-800 px-3 py-2 rounded-xl hover:bg-blue-50 transition-colors"
                >
                  <Translate weight="bold" className="w-4 h-4" />
                  Bunyi &amp; Ejaan Inggris (th, sh, A–Z)
                </Link>
              ) : (
                <span className="text-xs font-semibold text-slate-500">
                  {resolvedCounter}
                </span>
              )}
            </div>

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
              <span>Lanjut ke Soal Latihan</span>
              <ArrowRight weight="bold" className="w-4 h-4" />
            </Button3D>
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
            <KodiCharacter
              emotion="studying"
              size={72}
              interactive={false}
              className="shrink-0 mx-auto sm:mx-0"
            />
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
              {renderZeroBeginnerGuide()}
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
                            <span className="text-2xl sm:text-3xl font-black text-slate-900 block leading-tight break-words">
                              {item.symbol}
                            </span>
                            {renderReadingChip(item.reading, `legacy-ipa-${idx}`)}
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

                  <div className="rounded-2xl bg-slate-900 text-white p-4 space-y-1">
                    <p className="text-[10px] font-brand font-black uppercase tracking-wider text-emerald-300">
                      Rumus Pola Kalimat
                    </p>
                    <p className="text-base sm:text-lg font-black tracking-wide">
                      {deck.grammarSummary.formula}
                    </p>
                    {deck.grammarSummary.formulaReading &&
                      (isIpaText(deck.grammarSummary.formulaReading) ? (
                        <div className="pt-1 flex flex-wrap items-center gap-2">
                          {revealedIpaKeys['legacy-formula-ipa'] && (
                            <p className="text-xs font-mono font-semibold text-slate-300">
                              {deck.grammarSummary.formulaReading}
                            </p>
                          )}
                          <button
                            type="button"
                            onClick={() => toggleIpaKey('legacy-formula-ipa')}
                            className="text-[11px] font-brand font-bold text-blue-300 hover:text-blue-200 underline underline-offset-2 cursor-pointer"
                          >
                            {revealedIpaKeys['legacy-formula-ipa']
                              ? 'Sembunyikan Panduan Baca'
                              : 'Panduan Baca'}
                          </button>
                        </div>
                      ) : (
                        <p className="text-xs font-semibold text-slate-300">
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
                                <p className="text-sm sm:text-base font-black text-slate-900">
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
            ) : deck.kanaLinkScript ? (
              <Link
                to={`/kana/${deck.kanaLinkScript}`}
                className="inline-flex items-center gap-1.5 text-xs font-brand font-black text-emerald-700 hover:text-emerald-800 px-3 py-2 rounded-xl hover:bg-emerald-50 transition-colors"
              >
                <Translate weight="bold" className="w-4 h-4" />
                Tabel {deck.kanaLinkScript === 'katakana' ? 'Katakana' : deck.kanaLinkScript === 'kanji' ? 'Kanji' : 'Hiragana'}
              </Link>
            ) : (
              <span className="text-xs font-medium text-slate-500">
                Langkah {currentSlideIndex + 1} dari 3
              </span>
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
