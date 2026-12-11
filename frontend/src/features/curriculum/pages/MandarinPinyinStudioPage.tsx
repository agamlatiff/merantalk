import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle,
  Lightbulb,
  SpeakerHigh,
  Sparkle,
  Translate,
  XCircle,
} from '@phosphor-icons/react'
import { KanaTracingPad } from '@/features/curriculum/components/kana/KanaTracingPad'
import { hasHanziStrokeGuide } from '@/features/curriculum/constants/kanaStrokeGuides'
import {
  MANDARIN_PINYIN_QUIZ,
  MANDARIN_STUDIO_ITEMS,
  MANDARIN_STUDIO_TABS,
  MANDARIN_TONE_COMBOS,
  type MandarinStudioItem,
  type MandarinStudioTab,
} from '@/features/curriculum/constants/mandarinPinyinCatalog'
import { AppLeftSidebar } from '@/shared/components/layout/left-sidebar/AppLeftSidebar'
import { AppTopBar } from '@/shared/components/layout/top-bar/AppTopBar'
import { Button3D } from '@/shared/components/ui/Button3D'
import { audioService } from '@/shared/services/audioService'
import { triggerHaptic } from '@/shared/utils/haptics'

const SLOW_SPEECH_RATE = 0.58
const FIRST_MANDARIN_LESSON_ROUTE = '/learn/zh-hsk1-u0-empat-nada'

const getTileSymbolSizeClass = (symbol: string): string => {
  const len = Array.from(symbol.trim()).length
  if (len > 9) return 'text-sm sm:text-base leading-snug'
  if (len > 4) return 'text-lg sm:text-xl leading-tight'
  return 'text-2xl sm:text-3xl leading-none'
}

const getShowcaseSymbolSizeClass = (symbol: string): string => {
  const len = Array.from(symbol.trim()).length
  if (len > 8) return 'text-sm sm:text-base leading-tight'
  if (len > 4) return 'text-lg sm:text-xl leading-tight'
  return 'text-2xl sm:text-3xl leading-none'
}

/**
 * Interactive Mandarin Pinyin, 4 Tones + Sandhi, and Foundational Hanzi Studio (/alfabet/zh & /pinyin).
 */
export const MandarinPinyinStudioPage = () => {
  const [activeTab, setActiveTab] = useState<MandarinStudioTab>('alphabet')
  const [selectedId, setSelectedId] = useState<string>(MANDARIN_STUDIO_ITEMS[0].id)
  const [playingKey, setPlayingKey] = useState<string | null>(null)
  const [practicedHanziMap, setPracticedHanziMap] = useState<Record<string, boolean>>({})
  const [selectedComboBase, setSelectedComboBase] = useState<string>(MANDARIN_TONE_COMBOS[0].base)
  const [selectedToneNumber, setSelectedToneNumber] = useState<1 | 2 | 3 | 4>(1)
  const [showQuiz, setShowQuiz] = useState(false)
  const [quizIdx, setQuizIdx] = useState(0)
  const [quizSelected, setQuizSelected] = useState<string | null>(null)
  const [quizScore, setQuizScore] = useState(0)
  const [quizFinished, setQuizFinished] = useState(false)

  const itemsById = useMemo(() => {
    const map = new Map<string, MandarinStudioItem>()
    for (const item of MANDARIN_STUDIO_ITEMS) {
      map.set(item.id, item)
    }
    return map
  }, [])

  const visibleItems = useMemo(
    () => MANDARIN_STUDIO_ITEMS.filter((item) => item.category === activeTab),
    [activeTab]
  )

  const selectedItem = itemsById.get(selectedId) ?? visibleItems[0] ?? MANDARIN_STUDIO_ITEMS[0]
  const activeCombo =
    MANDARIN_TONE_COMBOS.find((c) => c.base === selectedComboBase) ?? MANDARIN_TONE_COMBOS[0]
  const activeToneEntry =
    activeCombo.tones.find((t) => t.tone === selectedToneNumber) ?? activeCombo.tones[0]
  const activeQuiz = MANDARIN_PINYIN_QUIZ[quizIdx]

  const playAudio = (key: string, text: string, rate?: number) => {
    triggerHaptic('tap')
    audioService.stopSpeech()
    setPlayingKey(key)
    const clear = () => setPlayingKey((prev) => (prev === key ? null : prev))
    audioService.speakLanguage(text, 'zh-CN', clear, clear, rate)
  }

  const handleSelectTab = (tab: MandarinStudioTab) => {
    triggerHaptic('tap')
    setActiveTab(tab)
    const first = MANDARIN_STUDIO_ITEMS.find((item) => item.category === tab)
    if (first) setSelectedId(first.id)
  }

  const handleSelectItem = (item: MandarinStudioItem) => {
    setSelectedId(item.id)
    playAudio(`tile-${item.id}`, item.speakSample)
  }

  const handleOpenQuiz = () => {
    triggerHaptic('tap')
    setShowQuiz(true)
    setQuizIdx(0)
    setQuizSelected(null)
    setQuizScore(0)
    setQuizFinished(false)
    playAudio('quiz-0', MANDARIN_PINYIN_QUIZ[0].audioText)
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
    if (quizIdx + 1 >= MANDARIN_PINYIN_QUIZ.length) {
      setQuizFinished(true)
      return
    }
    const nextIdx = quizIdx + 1
    setQuizIdx(nextIdx)
    setQuizSelected(null)
    playAudio(`quiz-${nextIdx}`, MANDARIN_PINYIN_QUIZ[nextIdx].audioText)
  }

  return (
    <div className="min-h-screen w-full overflow-x-clip bg-[#FAFAF9] text-slate-900 font-sans flex selection:bg-amber-500/20">
      <AppLeftSidebar />

      <div className="flex-1 min-w-0 flex flex-col pb-24 md:pb-10">
        <main className="flex-1 min-w-0 max-w-5xl w-full mx-auto px-4 sm:px-8 py-5 sm:py-6 space-y-6">
          <AppTopBar
            activeTrack="zh"
            activeLevelCode="HSK1"
            breadcrumbs={[
              { label: 'Peta Belajar', to: '/curriculum/zh' },
              { label: 'Studio Huruf, Pinyin & Hanzi' },
            ]}
          />

          {/* Hero Banner */}
          <section className="rounded-2xl bg-white border border-slate-200/90 px-5 py-4 shadow-2xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1 min-w-0">
              <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-amber-50 border border-amber-200 text-[11px] font-brand font-black text-amber-800">
                <Translate weight="bold" className="w-3.5 h-3.5" />
                Fondasi Pemula HSK 1 • Bahasa Mandarin Standar
              </div>
              <h1 className="text-xl sm:text-2xl font-brand font-black text-slate-900 tracking-tight">
                Studio Huruf Pinyin A–Z, 4 Nada &amp; Hanzi Dasar
              </h1>
              <p className="text-xs sm:text-sm font-medium text-slate-600 leading-relaxed max-w-2xl">
                Kenali cara baca <strong className="text-slate-900">26 huruf Pinyin A–Z</strong>,
                kontur <strong className="text-slate-900">4 nada + sandhi</strong>, konsonan khas (
                <strong className="text-slate-900">q, x, zh, c</strong>), vokal{' '}
                <strong className="text-slate-900">ü</strong>, hingga latihan menulis{' '}
                <strong className="text-slate-900">41 Hanzi inti HSK 1</strong> dengan urutan goresan
                PRC. Klik kartu mana saja untuk mendengar audio penutur asli Mandarin.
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
                  {showQuiz
                    ? 'Ulangi Kuis'
                    : `Cek Telinga (${MANDARIN_PINYIN_QUIZ.length} Soal)`}
                </span>
              </Button3D>
              <Link
                to="/curriculum/zh"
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
              aria-label="Mini-Kuis Tebak Nada & Pinyin"
              className="rounded-3xl bg-white border-2 border-amber-200 p-5 sm:p-6 shadow-sm space-y-4"
            >
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="text-[11px] font-brand font-black uppercase tracking-wider text-amber-700">
                    Mini-Kuis Tebak Nada &amp; Bunyi •{' '}
                    {quizFinished
                      ? 'Selesai'
                      : `Soal ${quizIdx + 1} / ${MANDARIN_PINYIN_QUIZ.length}`}
                  </p>
                  <h2 className="text-base sm:text-lg font-brand font-black text-slate-900 mt-0.5">
                    {quizFinished
                      ? `Skor Kamu: ${quizScore} / ${MANDARIN_PINYIN_QUIZ.length}`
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
                    {quizScore >= 6
                      ? 'Bagus sekali! Telingamu sudah peka membedakan kontur nada & konsonan Mandarin. Siap mulai Unit 0!'
                      : 'Lumayan! Coba dengarkan ulang perbandingan 4 nada di bawah lalu ulangi kuisnya.'}
                  </p>
                  <div className="flex items-center gap-2">
                    <Button3D variant="blue" size="sm" onClick={handleOpenQuiz} className="text-xs">
                      Coba Lagi
                    </Button3D>
                    <Link
                      to={FIRST_MANDARIN_LESSON_ROUTE}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-brand font-black transition-colors"
                    >
                      Mulai Unit 0: 4 Nada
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
                          ? 'bg-amber-600 border-amber-700 text-white'
                          : 'bg-amber-50 border-amber-200 text-amber-800 hover:bg-amber-100'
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
                      className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-2xl border-2 border-slate-200 bg-white hover:border-amber-300 text-xs font-brand font-black text-slate-700 cursor-pointer transition-colors"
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
                        'bg-white border-slate-200 hover:border-amber-300 hover:bg-amber-50/40 text-slate-900'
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
                          <span lang="zh-Hans" className="block text-xl font-brand font-black">
                            {opt.symbol}
                          </span>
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
                          <strong lang="zh-Hans" className="text-slate-900">
                            {activeQuiz.audioText}
                          </strong>{' '}
                          — {activeQuiz.explanation}
                        </p>
                      </div>
                      <Button3D
                        variant="blue"
                        size="sm"
                        onClick={handleNextQuiz}
                        className="text-xs shrink-0"
                      >
                        {quizIdx + 1 >= MANDARIN_PINYIN_QUIZ.length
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
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2.5">
            {MANDARIN_STUDIO_TABS.map((tab) => {
              const isActive = tab.key === activeTab
              return (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => handleSelectTab(tab.key)}
                  className={`rounded-2xl border px-4 py-3 text-left transition-all cursor-pointer ${
                    isActive
                      ? 'bg-white border-amber-500 ring-2 ring-amber-100 shadow-xs'
                      : 'bg-white/90 border-slate-200/90 hover:border-amber-300 hover:bg-white'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-brand font-black text-sm text-slate-900">
                      {tab.label}
                    </span>
                    <span
                      className={`px-2 py-0.5 rounded-full text-[10px] font-brand font-black shrink-0 ${
                        isActive ? 'bg-amber-600 text-white' : 'bg-slate-100 text-slate-600'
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
                const isPlaying = playingKey === `tile-${item.id}`
                const isHanziPracticed =
                  item.category === 'hanzi' && Boolean(practicedHanziMap[item.symbol])
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleSelectItem(item)}
                    className={`rounded-2xl border-2 p-4 text-left transition-all cursor-pointer flex flex-col justify-between gap-2 min-h-[114px] ${
                      isSelected
                        ? 'bg-amber-50/70 border-amber-500 ring-2 ring-amber-100 shadow-xs'
                        : isHanziPracticed
                          ? 'bg-emerald-50/60 border-emerald-300 hover:border-emerald-500'
                          : 'bg-white border-slate-200/90 hover:border-amber-300 hover:bg-slate-50/60'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2 min-w-0">
                      <span
                        lang={item.category === 'hanzi' ? 'zh-Hans' : undefined}
                        className={`min-w-0 flex-1 font-brand font-black text-slate-900 break-words ${getTileSymbolSizeClass(
                          item.symbol
                        )}`}
                      >
                        {item.symbol}
                      </span>
                      <div className="flex items-center gap-1 shrink-0">
                        {isHanziPracticed && (
                          <span
                            title="Sudah dilatih tulis"
                            className="w-6 h-6 rounded-full bg-emerald-500 text-white flex items-center justify-center"
                          >
                            <Check weight="bold" className="w-3.5 h-3.5" />
                          </span>
                        )}
                        <span
                          className={`w-7 h-7 rounded-full flex items-center justify-center transition-colors ${
                            isPlaying ? 'bg-amber-600 text-white' : 'bg-slate-100 text-slate-500'
                          }`}
                        >
                          <SpeakerHigh weight="fill" className="w-3.5 h-3.5" />
                        </span>
                      </div>
                    </div>
                    <div>
                      <p className="text-xs font-brand font-extrabold text-slate-800 line-clamp-1">
                        {item.label}
                      </p>
                      <p className="text-[11px] font-bold text-amber-700 mt-0.5 line-clamp-1">
                        {item.pinyin}
                      </p>
                    </div>
                  </button>
                )
              })}
            </div>

            <aside className="lg:col-span-5 rounded-3xl bg-white border border-slate-200/90 p-5 shadow-sm space-y-4 lg:sticky lg:top-6">
              <div className="space-y-3.5">
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className="w-18 h-18 sm:w-20 sm:h-20 rounded-2xl bg-gradient-to-br from-amber-50 to-slate-50 border border-amber-200/90 flex items-center justify-center px-1.5 shrink-0 overflow-hidden">
                    <span
                      lang={selectedItem.category === 'hanzi' ? 'zh-Hans' : undefined}
                      className={`font-brand font-black text-slate-900 text-center break-words ${getShowcaseSymbolSizeClass(
                        selectedItem.symbol
                      )}`}
                    >
                      {selectedItem.symbol}
                    </span>
                  </div>

                  <div className="min-w-0 flex-1 space-y-1">
                    <span className="block text-[11px] font-brand font-black uppercase tracking-wider text-amber-700">
                      {selectedItem.subLabel}
                    </span>
                    <h2 className="font-brand font-black text-lg sm:text-xl text-slate-900 leading-tight truncate">
                      {selectedItem.label}
                    </h2>
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs">
                      <span className="font-bold text-slate-700">
                        Pinyin: <strong className="text-amber-800">{selectedItem.pinyin}</strong>
                      </span>
                      {typeof selectedItem.strokeCount === 'number' && (
                        <span className="text-slate-500">
                          • <strong className="text-slate-700">{selectedItem.strokeCount}</strong>{' '}
                          goresan
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => playAudio(`detail-${selectedItem.id}`, selectedItem.speakSample)}
                    className={`flex-1 min-w-[110px] min-h-[38px] px-3 rounded-xl border text-xs font-brand font-black inline-flex items-center justify-center gap-1.5 cursor-pointer transition-colors ${
                      playingKey === `detail-${selectedItem.id}`
                        ? 'bg-amber-600 border-amber-700 text-white'
                        : 'bg-amber-50 border-amber-200 text-amber-800 hover:bg-amber-100'
                    }`}
                  >
                    <SpeakerHigh weight="fill" className="w-4 h-4 shrink-0" />
                    <span>Dengar Bunyi</span>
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
                    title="Putar contoh lebih lambat (0.6×)"
                    className={`min-h-[38px] px-3 rounded-xl border text-xs font-brand font-black cursor-pointer transition-colors shrink-0 ${
                      playingKey === `detail-slow-${selectedItem.id}`
                        ? 'bg-amber-600 border-amber-700 text-white'
                        : 'border-slate-200 bg-white hover:border-amber-300 text-slate-700'
                    }`}
                  >
                    0.6× Pelan
                  </button>
                </div>
              </div>

              <div className="rounded-2xl bg-blue-50/70 border border-blue-200/70 px-4 py-3 space-y-1">
                <p className="text-[10px] font-brand font-black uppercase tracking-wider text-blue-700">
                  Penjelasan Ramah Indonesia
                </p>
                <p className="text-xs sm:text-sm font-bold text-slate-900 leading-snug">
                  {selectedItem.friendlySound}
                </p>
              </div>

              <div className="rounded-2xl bg-amber-50/60 border border-amber-200/70 px-4 py-3 flex items-start gap-2.5">
                <Lightbulb weight="fill" className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                <div className="space-y-1 text-xs font-medium text-amber-950 leading-relaxed">
                  <p>{selectedItem.mouthTip}</p>
                  {selectedItem.radicalInfo && (
                    <p className="text-amber-800 font-bold">{selectedItem.radicalInfo}</p>
                  )}
                </div>
              </div>

              <div className="space-y-2">
                <p className="text-[11px] font-brand font-black uppercase tracking-wider text-slate-400">
                  Contoh Kata HSK 1 (Klik untuk Dengar)
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {selectedItem.examples.map((ex, i) => {
                    const exKey = `ex-${selectedItem.id}-${i}`
                    return (
                      <button
                        key={`${ex.hanzi}-${i}`}
                        type="button"
                        onClick={() => playAudio(exKey, ex.hanzi)}
                        className={`rounded-2xl border px-3.5 py-2.5 text-left transition-all cursor-pointer ${
                          playingKey === exKey
                            ? 'bg-amber-50 border-amber-400'
                            : 'bg-slate-50/80 border-slate-200 hover:border-amber-300'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span lang="zh-Hans" className="font-brand font-black text-base text-slate-900">
                            {ex.hanzi}
                          </span>
                          <SpeakerHigh weight="fill" className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                        </div>
                        <p className="text-[11px] font-bold text-amber-700 mt-0.5">{ex.pinyin}</p>
                        <p className="text-[11px] font-medium text-slate-500">{ex.meaning}</p>
                      </button>
                    )
                  })}
                </div>
              </div>

              {(selectedItem.category === 'hanzi' || hasHanziStrokeGuide(selectedItem.symbol)) && (
                <KanaTracingPad
                  key={`hanzi-${selectedItem.symbol}`}
                  character={selectedItem.symbol}
                  script="hanzi"
                  expectedStrokesOverride={selectedItem.strokeCount}
                  isMastered={Boolean(practicedHanziMap[selectedItem.symbol])}
                  actionLabel="Tandai Sudah Dilatih"
                  requireStrokeToConfirm={true}
                  onMarkPracticed={() =>
                    setPracticedHanziMap((prev) => ({
                      ...prev,
                      [selectedItem.symbol]: true,
                    }))
                  }
                />
              )}
            </aside>
          </div>

          {/* Interactive 4-Tone Combiner */}
          <section
            aria-label="Eksplorasi Gabungan Suku Kata & 4 Nada"
            className="rounded-2xl bg-white border border-slate-200/90 p-5 shadow-2xs space-y-4"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <p className="text-[11px] font-brand font-black uppercase tracking-wider text-amber-700">
                  Latihan Kontras Nada • Dengarkan Beda Arti
                </p>
                <h2 className="text-base sm:text-lg font-brand font-black text-slate-900 mt-0.5">
                  Gabungkan Suku Kata &amp; 4 Nada
                </h2>
                <p className="text-xs text-slate-500 font-medium mt-0.5">
                  Satu suku kata Pinyin yang sama memiliki 4 arti berbeda hanya karena perubahan tinggi-rendah nada.
                </p>
              </div>
              <Link
                to={FIRST_MANDARIN_LESSON_ROUTE}
                className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-xs font-brand font-black transition-colors shrink-0"
              >
                Mulai Unit 0 Sekarang
                <ArrowRight weight="bold" className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-bold text-slate-500 mr-1">Pilih suku kata:</span>
              {MANDARIN_TONE_COMBOS.map((combo) => (
                <button
                  key={combo.base}
                  type="button"
                  onClick={() => {
                    setSelectedComboBase(combo.base)
                    const chosen =
                      combo.tones.find((t) => t.tone === selectedToneNumber) ?? combo.tones[0]
                    playAudio(`combo-${combo.base}-${chosen.tone}`, chosen.hanzi)
                  }}
                  className={`px-3 py-1.5 rounded-xl border text-xs font-brand font-black transition-colors cursor-pointer ${
                    combo.base === activeCombo.base
                      ? 'bg-amber-600 border-amber-700 text-white'
                      : 'bg-slate-50 border-slate-200 text-slate-700 hover:border-amber-300'
                  }`}
                >
                  {combo.syllableLabel}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {activeCombo.tones.map((entry) => {
                const isCurrent = entry.tone === activeToneEntry.tone
                const comboKey = `combo-${activeCombo.base}-${entry.tone}`
                const isPlaying = playingKey === comboKey
                return (
                  <button
                    key={entry.tone}
                    type="button"
                    onClick={() => {
                      setSelectedToneNumber(entry.tone)
                      playAudio(comboKey, entry.hanzi)
                    }}
                    className={`rounded-2xl border-2 p-4 text-left transition-all cursor-pointer space-y-1.5 ${
                      isCurrent || isPlaying
                        ? 'bg-amber-50/80 border-amber-500 shadow-[0_3px_0_0_#F59E0B]'
                        : 'bg-slate-50/70 border-slate-200 hover:border-amber-300'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[10px] font-brand font-black uppercase tracking-wider px-2 py-0.5 rounded-md bg-white border border-slate-200 text-slate-700">
                        Nada {entry.tone}
                      </span>
                      <SpeakerHigh
                        weight="fill"
                        className={`w-4 h-4 ${
                          isPlaying ? 'text-amber-600 animate-pulse' : 'text-slate-400'
                        }`}
                      />
                    </div>
                    <p lang="zh-Hans" className="text-2xl font-brand font-black text-slate-900">
                      {entry.hanzi}
                    </p>
                    <p className="text-sm font-bold text-amber-700">{entry.pinyin}</p>
                    <p className="text-xs font-medium text-slate-600">{entry.gloss}</p>
                  </button>
                )
              })}
            </div>
          </section>
        </main>
      </div>
    </div>
  )
}
