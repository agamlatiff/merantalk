import { type ReactNode, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle,
  Lightbulb,
  SpeakerHigh,
  Sparkle,
  Translate,
  XCircle,
} from '@phosphor-icons/react'
import { AppLeftSidebar } from '@/shared/components/layout/left-sidebar/AppLeftSidebar'
import { AppTopBar } from '@/shared/components/layout/top-bar/AppTopBar'
import { Button3D } from '@/shared/components/ui/Button3D'
import { audioService } from '@/shared/services/audioService'
import { triggerHaptic } from '@/shared/utils/haptics'

export type LatinPhonicsCategory = 'alphabet_az' | 'special' | 'combinations'

export interface LatinPhonicsExample {
  word: string
  ipa: string
  friendlyReading: string
  meaning: string
}

export interface LatinPhonicsItem {
  id: string
  category: LatinPhonicsCategory
  symbol: string
  label: string
  letterName?: string
  speakLetter?: string
  ipa: string
  friendlySound: string
  typingFallback?: string
  mouthTip: string
  speakSample: string
  examples: [LatinPhonicsExample, LatinPhonicsExample]
}

export interface LatinPhonicsQuizItem {
  id: string
  prompt: string
  audioText: string
  answerId: string
  optionIds: [string, string, string, string]
  explanation: string
}

export interface LatinSpellingPreset {
  word: string
  hint: string
}

export interface LatinPhonicsTab {
  key: LatinPhonicsCategory
  label: string
  countLabel: string
  subtitle: string
}

export interface LatinLetterSpellingEntry {
  name: string
  ipa: string
  speak: string
}

export interface LatinPhonicsStudioConfig {
  locale: string
  breadcrumbLabel: string
  badgeText: string
  heroTitle: string
  heroDescription: ReactNode
  quizAriaLabel: string
  quizPassMessage: string
  quizRetryMessage: string
  firstLessonRoute: string
  firstLessonLabel: string
  tabs: ReadonlyArray<LatinPhonicsTab>
  items: ReadonlyArray<LatinPhonicsItem>
  quiz: ReadonlyArray<LatinPhonicsQuizItem>
  spellingAriaLabel: string
  spellingBadge: string
  spellingTitle: string
  spellingDescription: string
  spellingDefaultWord: string
  spellingPlaceholder: string
  spellingPresets: ReadonlyArray<LatinSpellingPreset>
  letterSpellingMap: Readonly<Record<string, LatinLetterSpellingEntry>>
}

const SLOW_SPEECH_RATE = 0.58

const getTileSymbolSizeClass = (symbol: string): string => {
  const len = symbol.trim().length
  if (len > 10) return 'text-base sm:text-lg leading-snug'
  if (len > 5) return 'text-lg sm:text-xl leading-tight'
  return 'text-2xl sm:text-3xl leading-none'
}

const getShowcaseSymbolSizeClass = (symbol: string): string => {
  const len = symbol.trim().length
  if (len > 9) return 'text-sm sm:text-base leading-tight'
  if (len > 6) return 'text-base sm:text-lg leading-tight'
  if (len > 4) return 'text-xl sm:text-2xl leading-none'
  return 'text-2xl sm:text-3xl leading-none'
}

export const LatinPhonicsStudio = ({ config }: { config: LatinPhonicsStudioConfig }) => {
  const [activeTab, setActiveTab] = useState<LatinPhonicsCategory>('alphabet_az')
  const [selectedId, setSelectedId] = useState<string>(config.items[0].id)
  const [playingKey, setPlayingKey] = useState<string | null>(null)
  const [spellInput, setSpellInput] = useState<string>(config.spellingDefaultWord)
  const [showQuiz, setShowQuiz] = useState(false)
  const [quizIdx, setQuizIdx] = useState(0)
  const [quizSelected, setQuizSelected] = useState<string | null>(null)
  const [quizScore, setQuizScore] = useState(0)
  const [quizFinished, setQuizFinished] = useState(false)

  const itemsById = useMemo(() => {
    const map = new Map<string, LatinPhonicsItem>()
    for (const item of config.items) {
      map.set(item.id, item)
    }
    return map
  }, [config.items])

  const visibleItems = useMemo(
    () => config.items.filter((item) => item.category === activeTab),
    [config.items, activeTab]
  )

  const selectedItem = itemsById.get(selectedId) ?? visibleItems[0] ?? config.items[0]

  const playAudio = (key: string, text: string, rate?: number) => {
    triggerHaptic('tap')
    audioService.stopSpeech()
    setPlayingKey(key)
    const clear = () => setPlayingKey((prev) => (prev === key ? null : prev))
    audioService.speakLanguage(text, config.locale, clear, clear, rate)
  }

  const handleSelectTab = (tab: LatinPhonicsCategory) => {
    triggerHaptic('tap')
    setActiveTab(tab)
    const first = config.items.find((item) => item.category === tab)
    if (first) setSelectedId(first.id)
  }

  const handleSelectItem = (item: LatinPhonicsItem) => {
    setSelectedId(item.id)
    if (item.speakLetter) {
      playAudio(`letter-${item.id}`, item.speakLetter, 0.78)
      return
    }
    playAudio(`tile-${item.id}`, item.speakSample)
  }

  const spelledLetters = useMemo(() => {
    const chars = Array.from(spellInput.trim().toUpperCase())
    return chars
      .map((ch) => {
        const entry = config.letterSpellingMap[ch]
        if (!entry) return null
        return { char: ch, ...entry }
      })
      .filter(
        (x): x is { char: string; name: string; ipa: string; speak: string } => Boolean(x)
      )
  }, [spellInput, config.letterSpellingMap])

  const handleSpellAll = () => {
    if (spelledLetters.length === 0) return
    const sequence = spelledLetters.map((item) => item.speak).join(', ')
    playAudio('spelling-all', sequence, 0.72)
  }

  const activeQuiz = config.quiz[quizIdx]

  const handleOpenQuiz = () => {
    triggerHaptic('tap')
    setShowQuiz(true)
    setQuizIdx(0)
    setQuizSelected(null)
    setQuizScore(0)
    setQuizFinished(false)
    playAudio('quiz-0', config.quiz[0].audioText)
  }

  const handlePickQuizOption = (optionId: string) => {
    if (quizSelected !== null) return
    triggerHaptic('tap')
    setQuizSelected(optionId)
    if (optionId === activeQuiz.answerId) {
      setQuizScore((s) => s + 1)
    }
  }

  const handleNextQuiz = () => {
    triggerHaptic('tap')
    if (quizIdx + 1 >= config.quiz.length) {
      setQuizFinished(true)
      return
    }
    const nextIdx = quizIdx + 1
    setQuizIdx(nextIdx)
    setQuizSelected(null)
    playAudio(`quiz-${nextIdx}`, config.quiz[nextIdx].audioText)
  }

  return (
    <div className="min-h-screen w-full overflow-x-clip bg-[#FAFAF9] text-slate-900 font-sans flex selection:bg-blue-600/20">
      <AppLeftSidebar />

      <div className="flex-1 min-w-0 flex flex-col pb-24 md:pb-10">
        <main className="flex-1 min-w-0 max-w-5xl w-full mx-auto px-4 sm:px-8 py-5 sm:py-6 space-y-6">
          <AppTopBar
            breadcrumbs={[
              { label: 'Peta Belajar', to: '/curriculum' },
              { label: config.breadcrumbLabel },
            ]}
          />

          {/* Hero Banner */}
          <section className="rounded-2xl bg-white border border-slate-200/90 px-5 py-4 shadow-2xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1 min-w-0">
              <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-amber-50 border border-amber-200 text-[11px] font-brand font-black text-amber-800">
                <Translate weight="bold" className="w-3.5 h-3.5" />
                {config.badgeText}
              </div>
              <h1 className="text-xl sm:text-2xl font-brand font-black text-slate-900 tracking-tight">
                {config.heroTitle}
              </h1>
              <p className="text-xs sm:text-sm font-medium text-slate-600 leading-relaxed max-w-2xl">
                {config.heroDescription}
              </p>
            </div>

            <div className="flex flex-wrap sm:flex-col items-stretch gap-2 shrink-0">
              <Button3D
                variant="emerald"
                size="sm"
                onClick={handleOpenQuiz}
                className="text-xs whitespace-nowrap"
              >
                <Sparkle weight="fill" className="w-4 h-4" />
                <span>
                  {showQuiz ? 'Ulangi Mini-Kuis' : `Cek Telingamu (${config.quiz.length} Soal)`}
                </span>
              </Button3D>
              <Link
                to="/curriculum"
                className="inline-flex items-center justify-center gap-1.5 px-3.5 py-1.5 rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 text-xs font-brand font-bold text-slate-700 transition-colors"
              >
                <ArrowLeft weight="bold" className="w-3.5 h-3.5" />
                Kembali ke Kurikulum
              </Link>
            </div>
          </section>

          {/* Optional Interactive Listening Quiz */}
          {showQuiz && (
            <section
              aria-label={config.quizAriaLabel}
              className="rounded-3xl bg-white border-2 border-blue-200 p-5 sm:p-6 shadow-sm space-y-4"
            >
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="text-[11px] font-brand font-black uppercase tracking-wider text-blue-600">
                    Mini-Kuis Tebak Bunyi •{' '}
                    {quizFinished ? 'Selesai' : `Soal ${quizIdx + 1} / ${config.quiz.length}`}
                  </p>
                  <h2 className="text-base sm:text-lg font-brand font-black text-slate-900 mt-0.5">
                    {quizFinished
                      ? `Skor Kamu: ${quizScore} / ${config.quiz.length}`
                      : activeQuiz.prompt}
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => setShowQuiz(false)}
                  className="text-xs font-bold text-slate-400 hover:text-slate-700 px-2.5 py-1 rounded-lg hover:bg-slate-100 cursor-pointer"
                >
                  Tutup
                </button>
              </div>

              {quizFinished ? (
                <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                  <p className="text-sm font-medium text-slate-600">
                    {quizScore >= 5 ? config.quizPassMessage : config.quizRetryMessage}
                  </p>
                  <div className="flex items-center gap-2">
                    <Button3D variant="blue" size="sm" onClick={handleOpenQuiz} className="text-xs">
                      Coba Lagi
                    </Button3D>
                    <Link
                      to={config.firstLessonRoute}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-brand font-black transition-colors"
                    >
                      {config.firstLessonLabel}
                      <ArrowRight weight="bold" className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => playAudio(`quiz-${quizIdx}`, activeQuiz.audioText)}
                      className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl border-2 text-xs font-brand font-black cursor-pointer transition-colors ${
                        playingKey === `quiz-${quizIdx}`
                          ? 'bg-blue-600 border-blue-700 text-white'
                          : 'bg-blue-50 border-blue-200 text-blue-700 hover:bg-blue-100'
                      }`}
                    >
                      <SpeakerHigh weight="fill" className="w-4 h-4" />
                      Putar Audio
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        playAudio(`quiz-slow-${quizIdx}`, activeQuiz.audioText, SLOW_SPEECH_RATE)
                      }
                      className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-2xl border-2 border-slate-200 bg-white hover:border-blue-300 text-xs font-brand font-black text-slate-700 cursor-pointer transition-colors"
                    >
                      0.6× Pelan
                    </button>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    {activeQuiz.optionIds.map((optId) => {
                      const opt = itemsById.get(optId)
                      if (!opt) return null
                      const isPicked = quizSelected === optId
                      const isCorrect = optId === activeQuiz.answerId
                      let styleClass =
                        'bg-white border-slate-200 hover:border-blue-300 hover:bg-blue-50/40 text-slate-900'
                      if (quizSelected !== null) {
                        if (isCorrect) {
                          styleClass = 'bg-emerald-50 border-emerald-500 text-emerald-900'
                        } else if (isPicked) {
                          styleClass = 'bg-rose-50 border-rose-400 text-rose-900'
                        } else {
                          styleClass = 'bg-slate-50 border-slate-200 text-slate-400'
                        }
                      }

                      return (
                        <button
                          key={optId}
                          type="button"
                          disabled={quizSelected !== null}
                          onClick={() => handlePickQuizOption(optId)}
                          className={`rounded-2xl border-2 p-3.5 text-center space-y-1 transition-all cursor-pointer disabled:cursor-default ${styleClass}`}
                        >
                          <span className="block text-xl font-brand font-black">{opt.symbol}</span>
                          <span className="block text-[11px] font-bold opacity-80">
                            {opt.label}
                          </span>
                        </button>
                      )
                    })}
                  </div>

                  {quizSelected !== null && (
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-2xl bg-slate-50 border border-slate-200 px-4 py-3">
                      <div className="flex items-start gap-2">
                        {quizSelected === activeQuiz.answerId ? (
                          <CheckCircle
                            weight="fill"
                            className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5"
                          />
                        ) : (
                          <XCircle
                            weight="fill"
                            className="w-5 h-5 text-rose-500 shrink-0 mt-0.5"
                          />
                        )}
                        <p className="text-xs sm:text-sm font-medium text-slate-700">
                          <strong className="text-slate-900">{activeQuiz.audioText}</strong> —{' '}
                          {activeQuiz.explanation}
                        </p>
                      </div>
                      <Button3D
                        variant="blue"
                        size="sm"
                        onClick={handleNextQuiz}
                        className="text-xs shrink-0"
                      >
                        {quizIdx + 1 >= config.quiz.length ? 'Lihat Skor' : 'Soal Berikutnya'}
                      </Button3D>
                    </div>
                  )}
                </div>
              )}
            </section>
          )}

          {/* Category Tabs */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
            {config.tabs.map((tab) => {
              const isActive = tab.key === activeTab
              return (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => handleSelectTab(tab.key)}
                  className={`rounded-2xl border px-4 py-3 text-left transition-all cursor-pointer ${
                    isActive
                      ? 'bg-white border-blue-500 ring-2 ring-blue-100 shadow-xs'
                      : 'bg-white/90 border-slate-200/90 hover:border-blue-300 hover:bg-white'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-brand font-black text-sm text-slate-900">
                      {tab.label}
                    </span>
                    <span
                      className={`px-2 py-0.5 rounded-full text-[10px] font-brand font-black shrink-0 ${
                        isActive ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-600'
                      }`}
                    >
                      {tab.countLabel}
                    </span>
                  </div>
                  <p className="text-[11px] font-medium text-slate-500 mt-1 leading-snug line-clamp-2">
                    {tab.subtitle}
                  </p>
                </button>
              )
            })}
          </div>

          {/* Interactive Board + Detail Inspector */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
            <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-2.5">
              {visibleItems.map((item) => {
                const isSelected = item.id === selectedItem.id
                const isPlaying =
                  playingKey === `tile-${item.id}` || playingKey === `letter-${item.id}`
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleSelectItem(item)}
                    className={`rounded-2xl border-2 p-4 text-left transition-all cursor-pointer flex flex-col justify-between gap-2 min-h-[112px] ${
                      isSelected
                        ? 'bg-blue-50/70 border-blue-500 ring-2 ring-blue-100 shadow-xs'
                        : 'bg-white border-slate-200/90 hover:border-blue-300 hover:bg-slate-50/60'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2 min-w-0">
                      <span
                        className={`min-w-0 flex-1 font-brand font-black text-slate-900 break-words ${getTileSymbolSizeClass(
                          item.symbol
                        )}`}
                      >
                        {item.symbol}
                      </span>
                      <span
                        className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 transition-colors ${
                          isPlaying ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-500'
                        }`}
                      >
                        <SpeakerHigh weight="fill" className="w-3.5 h-3.5" />
                      </span>
                    </div>
                    <div>
                      <p className="text-xs font-brand font-extrabold text-slate-800">
                        {item.letterName ? `${item.letterName}` : item.label}
                      </p>
                      <p className="text-[11px] font-mono font-semibold text-blue-700 mt-0.5">
                        {item.ipa}
                      </p>
                    </div>
                  </button>
                )
              })}
            </div>

            <aside className="lg:col-span-5 rounded-3xl bg-white border border-slate-200/90 p-5 shadow-sm space-y-4 lg:sticky lg:top-6">
              {/* Header Showcase (aligned like KanaPage: symbol box + metadata row above audio controls) */}
              <div className="space-y-3.5">
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className="w-18 h-18 sm:w-20 sm:h-20 rounded-2xl bg-gradient-to-br from-blue-50 to-slate-50 border border-blue-200/90 flex items-center justify-center px-1.5 shrink-0 overflow-hidden">
                    <span
                      className={`font-brand font-black text-slate-900 text-center break-words ${getShowcaseSymbolSizeClass(
                        selectedItem.symbol
                      )}`}
                    >
                      {selectedItem.symbol}
                    </span>
                  </div>

                  <div className="min-w-0 flex-1 space-y-1">
                    <span className="block text-[11px] font-brand font-black uppercase tracking-wider text-blue-600">
                      {selectedItem.label}
                    </span>
                    <h2 className="font-brand font-black text-lg sm:text-xl text-slate-900 leading-tight truncate">
                      {selectedItem.letterName || selectedItem.symbol}
                    </h2>
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs">
                      <span className="font-mono font-bold text-slate-600">
                        IPA: {selectedItem.ipa}
                      </span>
                      {selectedItem.typingFallback && (
                        <span className="font-sans text-slate-500">
                          • Ketik cepat:{' '}
                          <strong className="text-slate-800">{selectedItem.typingFallback}</strong>
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  {selectedItem.speakLetter && (
                    <button
                      type="button"
                      onClick={() =>
                        playAudio(`letter-${selectedItem.id}`, selectedItem.speakLetter!, 0.75)
                      }
                      className={`flex-1 min-w-[110px] min-h-[38px] px-3 rounded-xl border text-xs font-brand font-black inline-flex items-center justify-center gap-1.5 cursor-pointer transition-colors ${
                        playingKey === `letter-${selectedItem.id}`
                          ? 'bg-emerald-600 border-emerald-700 text-white'
                          : 'bg-emerald-50 border-emerald-200 text-emerald-700 hover:bg-emerald-100'
                      }`}
                    >
                      <SpeakerHigh weight="fill" className="w-4 h-4 shrink-0" />
                      <span>Nama Huruf</span>
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => playAudio(`detail-${selectedItem.id}`, selectedItem.speakSample)}
                    className={`flex-1 min-w-[96px] min-h-[38px] px-3 rounded-xl border text-xs font-brand font-black inline-flex items-center justify-center gap-1.5 cursor-pointer transition-colors ${
                      playingKey === `detail-${selectedItem.id}`
                        ? 'bg-blue-600 border-blue-700 text-white'
                        : 'bg-blue-50 border-blue-200 text-blue-700 hover:bg-blue-100'
                    }`}
                  >
                    <SpeakerHigh weight="fill" className="w-4 h-4 shrink-0" />
                    <span>Contoh</span>
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      playAudio(
                        `detail-slow-${selectedItem.id}`,
                        selectedItem.speakSample,
                        SLOW_SPEECH_RATE
                      )
                    }
                    title="Putar contoh kata lebih lambat (0.6×)"
                    className={`min-h-[38px] px-3 rounded-xl border text-xs font-brand font-black cursor-pointer transition-colors shrink-0 ${
                      playingKey === `detail-slow-${selectedItem.id}`
                        ? 'bg-blue-600 border-blue-700 text-white'
                        : 'border-slate-200 bg-white hover:border-blue-300 text-slate-700'
                    }`}
                  >
                    Contoh 0.6×
                  </button>
                </div>
              </div>

              <div className="rounded-2xl bg-blue-50/70 border border-blue-200/70 px-4 py-3 space-y-1">
                <p className="text-[10px] font-brand font-black uppercase tracking-wider text-blue-700">
                  Bunyi Ramah Indonesia
                </p>
                <p className="text-xs sm:text-sm font-bold text-slate-900 leading-snug">
                  {selectedItem.friendlySound}
                </p>
              </div>

              <div className="rounded-2xl bg-amber-50/60 border border-amber-200/70 px-4 py-3 flex items-start gap-2.5">
                <Lightbulb weight="fill" className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                <p className="text-xs font-medium text-amber-950 leading-relaxed">
                  {selectedItem.mouthTip}
                </p>
              </div>

              <div className="space-y-2">
                <p className="text-[11px] font-brand font-black uppercase tracking-wider text-slate-400">
                  Contoh Kata Nyata (Klik untuk Dengar)
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {selectedItem.examples.map((ex, i) => {
                    const exKey = `ex-${selectedItem.id}-${i}`
                    return (
                      <button
                        key={ex.word}
                        type="button"
                        onClick={() => playAudio(exKey, ex.word)}
                        className={`rounded-2xl border px-3.5 py-2.5 text-left transition-all cursor-pointer ${
                          playingKey === exKey
                            ? 'bg-blue-50 border-blue-400'
                            : 'bg-slate-50/80 border-slate-200 hover:border-blue-300'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-brand font-black text-sm text-slate-900">
                            {ex.word}
                          </span>
                          <SpeakerHigh weight="fill" className="w-3.5 h-3.5 text-blue-600 shrink-0" />
                        </div>
                        <p className="text-[11px] font-bold text-blue-700 mt-0.5">
                          {ex.friendlyReading}
                        </p>
                        <p className="text-[11px] font-medium text-slate-500">{ex.meaning}</p>
                      </button>
                    )
                  })}
                </div>
              </div>
            </aside>
          </div>

          {/* Interactive Spelling Studio */}
          <section
            aria-label={config.spellingAriaLabel}
            className="rounded-2xl bg-white border border-slate-200/90 p-5 shadow-2xs space-y-4"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <p className="text-[11px] font-brand font-black uppercase tracking-wider text-blue-600">
                  {config.spellingBadge}
                </p>
                <h2 className="text-base sm:text-lg font-brand font-black text-slate-900 mt-0.5">
                  {config.spellingTitle}
                </h2>
                <p className="text-xs text-slate-500 font-medium mt-0.5">
                  {config.spellingDescription}
                </p>
              </div>
              <Button3D
                variant="blue"
                size="sm"
                disabled={spelledLetters.length === 0}
                onClick={handleSpellAll}
                icon={<SpeakerHigh weight="fill" className="w-4 h-4" />}
                className="text-xs shrink-0"
              >
                Eja Semua ({spelledLetters.length} Huruf)
              </Button3D>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center">
              <input
                type="text"
                value={spellInput}
                maxLength={24}
                onChange={(e) => setSpellInput(e.target.value)}
                placeholder={config.spellingPlaceholder}
                aria-label="Kata untuk dieja"
                className="flex-1 rounded-2xl border-2 border-slate-200 bg-slate-50/70 px-4 py-2.5 text-sm font-brand font-black uppercase tracking-wider text-slate-900 focus:border-blue-500 focus:bg-white focus:outline-none"
              />
              <div className="flex flex-wrap items-center gap-1.5">
                {config.spellingPresets.map((preset) => (
                  <button
                    key={preset.word}
                    type="button"
                    onClick={() => {
                      setSpellInput(preset.word)
                      playAudio(`preset-${preset.word}`, preset.word)
                    }}
                    title={preset.hint}
                    className={`px-2.5 py-1.5 rounded-xl text-[11px] font-brand font-black border transition-colors cursor-pointer ${
                      spellInput.trim().toUpperCase() === preset.word
                        ? 'bg-blue-600 border-blue-700 text-white'
                        : 'bg-slate-100 border-slate-200 text-slate-700 hover:border-blue-300 hover:bg-blue-50'
                    }`}
                  >
                    {preset.word}
                  </button>
                ))}
              </div>
            </div>

            {spelledLetters.length > 0 && (
              <div className="flex flex-wrap gap-2 pt-1">
                {spelledLetters.map((item, idx) => {
                  const key = `spell-${idx}-${item.char}`
                  const isPlaying = playingKey === key
                  return (
                    <button
                      key={key}
                      type="button"
                      onClick={() => playAudio(key, item.speak, 0.75)}
                      className={`min-w-[68px] rounded-2xl border-2 px-3 py-2 text-center transition-all cursor-pointer ${
                        isPlaying
                          ? 'bg-blue-600 border-blue-700 text-white -translate-y-0.5'
                          : 'bg-slate-50/90 border-slate-200 hover:border-blue-400 hover:bg-blue-50/50 text-slate-900'
                      }`}
                    >
                      <span className="block font-brand font-black text-lg leading-none">
                        {item.char}
                      </span>
                      <span
                        className={`block text-[11px] font-brand font-extrabold mt-1 ${
                          isPlaying ? 'text-blue-100' : 'text-blue-700'
                        }`}
                      >
                        {item.name}
                      </span>
                      <span
                        className={`block text-[10px] font-mono ${
                          isPlaying ? 'text-blue-200' : 'text-slate-400'
                        }`}
                      >
                        {item.ipa}
                      </span>
                    </button>
                  )
                })}
              </div>
            )}
          </section>
        </main>
      </div>
    </div>
  )
}
