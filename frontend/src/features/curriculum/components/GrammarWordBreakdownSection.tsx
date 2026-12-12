import type { FC } from 'react'
import { Quotes, SpeakerHigh } from '@phosphor-icons/react'
import type {
  GrammarExample,
  GrammarExampleBreakdown,
} from '@/features/curriculum/types/curriculum'
import { getGrammarRoleStyle } from '@/features/curriculum/constants/grammarStyles'

const LEVEL_TAGS = ['Mudah', 'Menengah', 'Lengkap']

export interface GrammarWordBreakdownSectionProps {
  pointId: string
  breakdowns?: GrammarExampleBreakdown[]
  fallbackExamples?: GrammarExample[]
  showRomaji: boolean
  playingExampleKey: string | null
  onPlayAudio: (key: string, targetText: string, rate?: number) => void
  languageHtmlLang?: string
}

const SLOW_SPEECH_RATE = 0.58

/**
 * Displays progressive target-language sentences broken into interactive clickable word segments
 * matching formula roles, with phonetic reading, word meaning, and 2-speed audio.
 */
export const GrammarWordBreakdownSection: FC<GrammarWordBreakdownSectionProps> = ({
  pointId,
  breakdowns,
  fallbackExamples = [],
  showRomaji,
  playingExampleKey,
  onPlayAudio,
  languageHtmlLang,
}) => {
  const hasBreakdowns = Array.isArray(breakdowns) && breakdowns.length > 0

  if (!hasBreakdowns && fallbackExamples.length === 0) {
    return null
  }

  return (
    <section className="bg-white border border-slate-200/90 rounded-2xl p-4 sm:p-5 space-y-3.5 shadow-2xs">
      <div className="flex items-center justify-between gap-3 flex-wrap">
        <div className="space-y-0.5">
          <h2 className="inline-flex items-center gap-2 text-sm sm:text-base font-brand font-black text-slate-900">
            <Quotes weight="fill" className="w-4 h-4 text-blue-600" />
            <span>
              {hasBreakdowns
                ? `Bedah Kalimat & Audio (${breakdowns.length})`
                : `Contoh Kalimat Nyata (${fallbackExamples.length})`}
            </span>
          </h2>
          {hasBreakdowns && (
            <p className="text-xs text-slate-500 font-medium">
              Ketuk kata mana saja untuk dengar pelafalan · garis warna mengikuti peran pada pola.
            </p>
          )}
        </div>
        <span className="text-[11px] text-slate-500 font-semibold hidden sm:inline">
          Normal atau 0.6× pelan
        </span>
      </div>

      <div className="space-y-3">
        {hasBreakdowns
          ? breakdowns.map((bd, idx) => {
              const fullJp = bd.tokens.map((t) => t.jp).join(' ')
              const ttsJp = /[\u3040-\u30ff\u4e00-\u9faf]/.test(fullJp)
                ? bd.tokens.map((t) => t.jp).join('')
                : fullJp
              const normalKey = `${pointId}-bd-${idx}-normal`
              const slowKey = `${pointId}-bd-${idx}-slow`
              const isPlayingNormal = playingExampleKey === normalKey
              const isPlayingSlow = playingExampleKey === slowKey
              const tierLabel = LEVEL_TAGS[idx] ?? `Contoh ${idx + 1}`
              const isPrimary = idx === 0

              return (
                <div
                  key={`${pointId}-bd-${idx}`}
                  className={`rounded-xl border p-3.5 sm:p-4 space-y-3 transition-colors ${
                    isPrimary
                      ? 'bg-[#F8FAFF] border-blue-200/80'
                      : 'bg-[#FAFAF9] border-slate-200/80'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 flex-wrap">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-mono font-bold text-slate-400">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span
                        className={`text-[11px] font-brand font-bold px-2 py-0.5 rounded-md border ${
                          isPrimary
                            ? 'bg-blue-50 text-blue-700 border-blue-200'
                            : 'bg-white text-slate-600 border-slate-200/90'
                        }`}
                      >
                        {isPrimary ? `Utama · ${tierLabel}` : tierLabel}
                      </span>
                    </div>

                    <div className="flex items-center gap-1.5 shrink-0">
                      <button
                        type="button"
                        onClick={() => onPlayAudio(normalKey, ttsJp)}
                        aria-label={`Putar audio kecepatan normal: ${fullJp}`}
                        className={`h-8 px-2.5 rounded-lg border font-brand font-bold text-xs flex items-center gap-1.5 transition-colors cursor-pointer ${
                          isPlayingNormal
                            ? 'bg-blue-600 border-blue-700 text-white'
                            : 'bg-white hover:bg-blue-50 border-slate-200 text-blue-700'
                        }`}
                      >
                        <SpeakerHigh weight="fill" className="w-3.5 h-3.5" />
                        <span>Normal</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => onPlayAudio(slowKey, ttsJp, SLOW_SPEECH_RATE)}
                        aria-label={`Putar audio kecepatan pelan: ${fullJp}`}
                        className={`h-8 px-2.5 rounded-lg border font-brand font-bold text-xs flex items-center gap-1 transition-colors cursor-pointer ${
                          isPlayingSlow
                            ? 'bg-blue-600 border-blue-700 text-white'
                            : 'bg-white hover:bg-slate-50 border-slate-200 text-slate-700'
                        }`}
                      >
                        <span>0.6×</span>
                      </button>
                    </div>
                  </div>

                  {/* Clickable underlined word tokens */}
                  <div className="flex flex-wrap items-start gap-x-2.5 gap-y-2" lang={languageHtmlLang}>
                    {bd.tokens.map((tok, tIdx) => {
                      const style = getGrammarRoleStyle(tok.role)
                      const tokKey = `${pointId}-bd-${idx}-tok-${tIdx}`
                      const isTokPlaying = playingExampleKey === tokKey
                      return (
                        <button
                          key={`${tok.jp}-${tIdx}`}
                          type="button"
                          onClick={() => onPlayAudio(tokKey, tok.jp)}
                          aria-label={`Dengar kata ${tok.jp}${tok.meaning ? `: ${tok.meaning}` : ''}`}
                          className={`group min-w-[44px] rounded-xl px-2 py-1 text-left transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] ${
                            isTokPlaying
                              ? 'bg-blue-100/80 ring-1 ring-blue-300'
                              : 'hover:bg-white/90'
                          }`}
                        >
                          <div
                            className={`font-brand font-bold text-slate-900 leading-snug ${
                              isPrimary ? 'text-base sm:text-lg' : 'text-[15px] sm:text-base'
                            }`}
                          >
                            {tok.jp}
                          </div>
                          <div
                            className={`h-[2.5px] w-full rounded-full mt-1 opacity-75 group-hover:opacity-100 transition-opacity ${style.dot}`}
                          />
                          {showRomaji && tok.reading && (
                            <div className="text-[11px] font-mono font-semibold text-slate-500 leading-tight mt-1">
                              {tok.reading}
                            </div>
                          )}
                          {tok.meaning && (
                            <div className={`text-[11px] font-brand font-bold leading-tight mt-0.5 ${style.label}`}>
                              {tok.meaning}
                            </div>
                          )}
                        </button>
                      )
                    })}
                  </div>

                  {/* Complete Indonesian translation */}
                  <div className="pt-2 border-t border-slate-200/70">
                    <p className="text-sm font-brand font-bold text-slate-800 leading-snug">
                      “{bd.translation}”
                    </p>
                  </div>
                </div>
              )
            })
          : fallbackExamples.map((ex, idx) => {
              const normalKey = `${pointId}-${idx}-normal`
              const slowKey = `${pointId}-${idx}-slow`
              const isPlayingNormal = playingExampleKey === normalKey
              const isPlayingSlow = playingExampleKey === slowKey

              return (
                <div
                  key={`${pointId}-${idx}`}
                  className="rounded-xl bg-[#FAFAF9] hover:bg-slate-50 border border-slate-200/80 p-3.5 sm:p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 transition-colors"
                >
                  <div className="flex items-start gap-3 min-w-0 flex-1">
                    <span className="mt-0.5 px-2 py-0.5 rounded-md bg-white border border-slate-200 text-xs font-mono font-bold text-slate-500 shrink-0">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <div className="min-w-0 space-y-1 flex-1" lang={languageHtmlLang}>
                      <p className="font-brand font-bold text-base text-slate-900 break-words leading-snug">
                        {ex.jp}
                      </p>
                      {showRomaji && ex.reading && (
                        <p className="text-xs font-mono font-semibold text-blue-700 break-words">
                          {ex.reading}
                        </p>
                      )}
                      <p className="text-xs sm:text-sm font-medium text-slate-600 leading-relaxed">
                        {ex.id}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-1.5 shrink-0 self-end sm:self-center">
                    <button
                      type="button"
                      onClick={() => onPlayAudio(normalKey, ex.jp)}
                      aria-label={`Putar audio kecepatan normal: ${ex.jp}`}
                      className={`h-8 px-2.5 rounded-lg border font-brand font-bold text-xs flex items-center gap-1.5 transition-colors cursor-pointer ${
                        isPlayingNormal
                          ? 'bg-blue-600 border-blue-700 text-white'
                          : 'bg-white hover:bg-blue-50 border-slate-200 text-blue-700'
                      }`}
                    >
                      <SpeakerHigh weight="fill" className="w-3.5 h-3.5" />
                      <span>Normal</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => onPlayAudio(slowKey, ex.jp, SLOW_SPEECH_RATE)}
                      aria-label={`Putar audio kecepatan pelan: ${ex.jp}`}
                      className={`h-8 px-2.5 rounded-lg border font-brand font-bold text-xs flex items-center gap-1 transition-colors cursor-pointer ${
                        isPlayingSlow
                          ? 'bg-blue-600 border-blue-700 text-white'
                          : 'bg-white hover:bg-slate-50 border-slate-200 text-slate-700'
                      }`}
                    >
                      <span>0.6×</span>
                    </button>
                  </div>
                </div>
              )
            })}
      </div>
    </section>
  )
}
