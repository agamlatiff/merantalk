import { useMemo, useState } from 'react'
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
import {
  GERMAN_PHONICS_ITEMS,
  GERMAN_PHONICS_QUIZ,
  GERMAN_PHONICS_TABS,
  type GermanPhonicsCategory,
  type GermanPhonicsItem,
} from '@/features/curriculum/constants/germanAlphabetCatalog'

const SLOW_SPEECH_RATE = 0.58

export const GermanAlphabetPage = () => {
  const [activeTab, setActiveTab] = useState<GermanPhonicsCategory>('special')
  const [selectedId, setSelectedId] = useState<string>(GERMAN_PHONICS_ITEMS[0].id)
  const [playingKey, setPlayingKey] = useState<string | null>(null)
  const [showQuiz, setShowQuiz] = useState(false)
  const [quizIdx, setQuizIdx] = useState(0)
  const [quizSelected, setQuizSelected] = useState<string | null>(null)
  const [quizScore, setQuizScore] = useState(0)
  const [quizFinished, setQuizFinished] = useState(false)

  const itemsById = useMemo(() => {
    const map = new Map<string, GermanPhonicsItem>()
    for (const item of GERMAN_PHONICS_ITEMS) {
      map.set(item.id, item)
    }
    return map
  }, [])

  const visibleItems = useMemo(
    () => GERMAN_PHONICS_ITEMS.filter((item) => item.category === activeTab),
    [activeTab]
  )

  const selectedItem =
    itemsById.get(selectedId) ?? visibleItems[0] ?? GERMAN_PHONICS_ITEMS[0]

  const playGerman = (key: string, text: string, rate?: number) => {
    triggerHaptic('tap')
    audioService.stopSpeech()
    setPlayingKey(key)
    const clear = () => setPlayingKey((prev) => (prev === key ? null : prev))
    audioService.speakLanguage(text, 'de-DE', clear, clear, rate)
  }

  const handleSelectTab = (tab: GermanPhonicsCategory) => {
    triggerHaptic('tap')
    setActiveTab(tab)
    const first = GERMAN_PHONICS_ITEMS.find((item) => item.category === tab)
    if (first) setSelectedId(first.id)
  }

  const handleSelectItem = (item: GermanPhonicsItem) => {
    setSelectedId(item.id)
    playGerman(`tile-${item.id}`, item.speakSample)
  }

  const activeQuiz = GERMAN_PHONICS_QUIZ[quizIdx]

  const handleOpenQuiz = () => {
    triggerHaptic('tap')
    setShowQuiz(true)
    setQuizIdx(0)
    setQuizSelected(null)
    setQuizScore(0)
    setQuizFinished(false)
    playGerman('quiz-0', GERMAN_PHONICS_QUIZ[0].audioText)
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
    if (quizIdx + 1 >= GERMAN_PHONICS_QUIZ.length) {
      setQuizFinished(true)
      return
    }
    const nextIdx = quizIdx + 1
    setQuizIdx(nextIdx)
    setQuizSelected(null)
    playGerman(`quiz-${nextIdx}`, GERMAN_PHONICS_QUIZ[nextIdx].audioText)
  }

  return (
    <div className="min-h-screen w-full overflow-x-clip bg-[#FAFAF9] text-slate-900 font-sans flex selection:bg-blue-600/20">
      <AppLeftSidebar />

      <div className="flex-1 min-w-0 flex flex-col pb-24 md:pb-10">
        <main className="flex-1 min-w-0 max-w-5xl w-full mx-auto px-4 sm:px-8 py-5 sm:py-6 space-y-6">
          <AppTopBar
            breadcrumbs={[
              { label: 'Peta Belajar', to: '/curriculum' },
              { label: 'Huruf & Bunyi Jerman' },
            ]}
          />

          {/* Hero Banner */}
          <section className="rounded-3xl bg-white border border-slate-200/90 p-5 sm:p-6 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1.5 min-w-0">
              <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-amber-50 border border-amber-200 text-[11px] font-brand font-black text-amber-800">
                <Translate weight="bold" className="w-3.5 h-3.5" />
                Fondasi Pemula A1 • Bahasa Jerman Standar
              </div>
              <h1 className="text-xl sm:text-2xl font-brand font-black text-slate-900 tracking-tight">
                Studio Huruf &amp; Bunyi Khas Jerman
              </h1>
              <p className="text-xs sm:text-sm font-medium text-slate-600 leading-relaxed max-w-2xl">
                Kenali 4 huruf khusus (<strong className="text-slate-900">Ä, Ö, Ü, ß</strong>),
                huruf A–Z yang bunyinya unik, dan gabungan bunyi wajib sebelum masuk ke percakapan.
                Klik kartu mana saja untuk mendengar audio penutur asli.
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
                <span>{showQuiz ? 'Ulangi Mini-Kuis' : 'Cek Telingamu (6 Soal)'}</span>
              </Button3D>
              <Link
                to="/curriculum"
                className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 text-xs font-brand font-bold text-slate-700 transition-colors"
              >
                <ArrowLeft weight="bold" className="w-3.5 h-3.5" />
                Kembali ke Kurikulum
              </Link>
            </div>
          </section>

          {/* Optional Interactive 6-Question Listening Quiz */}
          {showQuiz && (
            <section
              aria-label="Mini-Kuis Tebak Bunyi Jerman"
              className="rounded-3xl bg-white border-2 border-blue-200 p-5 sm:p-6 shadow-sm space-y-4"
            >
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="text-[11px] font-brand font-black uppercase tracking-wider text-blue-600">
                    Mini-Kuis Tebak Bunyi •{' '}
                    {quizFinished
                      ? 'Selesai'
                      : `Soal ${quizIdx + 1} / ${GERMAN_PHONICS_QUIZ.length}`}
                  </p>
                  <h2 className="text-base sm:text-lg font-brand font-black text-slate-900 mt-0.5">
                    {quizFinished
                      ? `Skor Kamu: ${quizScore} / ${GERMAN_PHONICS_QUIZ.length}`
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
                    {quizScore >= 5
                      ? 'Mantap! Telingamu sudah peka dengan bunyi khas Jerman. Siap lanjut ke pelajaran pertama!'
                      : 'Bagus! Coba klik-klik lagi papan huruf di bawah lalu ulangi kuisnya biar makin lancar.'}
                  </p>
                  <div className="flex items-center gap-2">
                    <Button3D variant="blue" size="sm" onClick={handleOpenQuiz} className="text-xs">
                      Coba Lagi
                    </Button3D>
                    <Link
                      to="/learn/de-a1-u0-huruf-bunyi"
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-brand font-black transition-colors"
                    >
                      Mulai Pelajaran Huruf
                      <ArrowRight weight="bold" className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => playGerman(`quiz-${quizIdx}`, activeQuiz.audioText)}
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
                        playGerman(
                          `quiz-slow-${quizIdx}`,
                          activeQuiz.audioText,
                          SLOW_SPEECH_RATE
                        )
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
                        {quizIdx + 1 >= GERMAN_PHONICS_QUIZ.length
                          ? 'Lihat Skor'
                          : 'Soal Berikutnya'}
                      </Button3D>
                    </div>
                  )}
                </div>
              )}
            </section>
          )}

          {/* Category Tabs */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {GERMAN_PHONICS_TABS.map((tab) => {
              const isActive = tab.key === activeTab
              return (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => handleSelectTab(tab.key)}
                  className={`rounded-2xl border-2 p-4 text-left transition-all cursor-pointer ${
                    isActive
                      ? 'bg-white border-blue-500 shadow-[0_4px_0_0_#3B82F6] -translate-y-0.5'
                      : 'bg-white border-slate-200/90 hover:border-blue-300 shadow-[0_2px_0_0_#E2E8F0]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-brand font-black text-sm text-slate-900">
                      {tab.label}
                    </span>
                    <span
                      className={`px-2 py-0.5 rounded-full text-[10px] font-brand font-black ${
                        isActive
                          ? 'bg-blue-600 text-white'
                          : 'bg-slate-100 text-slate-600'
                      }`}
                    >
                      {tab.countLabel}
                    </span>
                  </div>
                  <p className="text-[11px] font-medium text-slate-500 mt-1.5 leading-snug">
                    {tab.subtitle}
                  </p>
                </button>
              )
            })}
          </div>

          {/* Interactive Board + Detail Inspector */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
            {/* Tiles Grid */}
            <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-3">
              {visibleItems.map((item) => {
                const isSelected = item.id === selectedItem.id
                const isPlaying = playingKey === `tile-${item.id}`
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
                    <div className="flex items-start justify-between gap-2">
                      <span className="text-2xl sm:text-3xl font-brand font-black text-slate-900 leading-none">
                        {item.symbol}
                      </span>
                      <span
                        className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 transition-colors ${
                          isPlaying
                            ? 'bg-blue-600 text-white'
                            : 'bg-slate-100 text-slate-500'
                        }`}
                      >
                        <SpeakerHigh weight="fill" className="w-3.5 h-3.5" />
                      </span>
                    </div>
                    <div>
                      <p className="text-xs font-brand font-extrabold text-slate-800">
                        {item.label}
                      </p>
                      <p className="text-[11px] font-mono font-semibold text-blue-700 mt-0.5">
                        {item.ipa}
                      </p>
                    </div>
                  </button>
                )
              })}
            </div>

            {/* Active Detail Card */}
            <aside className="lg:col-span-5 rounded-3xl bg-white border border-slate-200/90 p-5 sm:p-6 shadow-sm space-y-4 lg:sticky lg:top-6">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <span className="text-[11px] font-brand font-black uppercase tracking-wider text-blue-600">
                    {selectedItem.label}
                  </span>
                  <h2 className="text-3xl sm:text-4xl font-brand font-black text-slate-900 mt-0.5">
                    {selectedItem.symbol}
                  </h2>
                  <p className="text-xs font-mono font-bold text-slate-500 mt-1">
                    IPA: {selectedItem.ipa}
                    {selectedItem.typingFallback && (
                      <span className="ml-2 font-sans text-slate-400">
                        • Ketik cepat: <strong className="text-slate-700">{selectedItem.typingFallback}</strong>
                      </span>
                    )}
                  </p>
                </div>

                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    onClick={() =>
                      playGerman(`detail-${selectedItem.id}`, selectedItem.speakSample)
                    }
                    className={`min-h-[38px] px-3 rounded-xl border-2 text-xs font-brand font-black inline-flex items-center gap-1.5 cursor-pointer transition-colors ${
                      playingKey === `detail-${selectedItem.id}`
                        ? 'bg-blue-600 border-blue-700 text-white'
                        : 'bg-blue-50 border-blue-200 text-blue-700 hover:bg-blue-100'
                    }`}
                  >
                    <SpeakerHigh weight="fill" className="w-4 h-4" />
                    Normal
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      playGerman(
                        `detail-slow-${selectedItem.id}`,
                        selectedItem.speakSample,
                        SLOW_SPEECH_RATE
                      )
                    }
                    className="min-h-[38px] px-2.5 rounded-xl border-2 border-slate-200 bg-white hover:border-blue-300 text-xs font-brand font-black text-slate-700 cursor-pointer transition-colors"
                  >
                    0.6×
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
                        onClick={() => playGerman(exKey, ex.word)}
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
                        <p className="text-[11px] font-medium text-slate-500">
                          {ex.meaning}
                        </p>
                      </button>
                    )
                  })}
                </div>
              </div>
            </aside>
          </div>
        </main>
      </div>
    </div>
  )
}
