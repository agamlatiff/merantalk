import { useState, type FC } from 'react'
import { MagicWand, Plus, SpeakerHigh } from '@phosphor-icons/react'
import type {
  GrammarExampleBreakdown,
  GrammarRole,
} from '@/features/curriculum/types/curriculum'
import { getGrammarRoleStyle } from '@/features/curriculum/constants/grammarStyles'
import {
  GRAMMAR_SLOT_PRESETS,
  type GrammarSlotPreset,
} from '@/features/curriculum/constants/grammarSlotPresets'
import { triggerHaptic } from '@/shared/utils/haptics'

const SLOW_SPEECH_RATE = 0.58

export interface GrammarSlotPlaygroundProps {
  pointId: string
  pointCode: string
  breakdowns?: GrammarExampleBreakdown[]
  showRomaji: boolean
  playingExampleKey: string | null
  onPlayAudio: (key: string, text: string, rate?: number) => void
  languageHtmlLang?: string
}

interface BuiltTile {
  jp: string
  reading: string
  label: string
  role: GrammarRole
}

const CuratedSlotBuilder: FC<{
  pointId: string
  preset: GrammarSlotPreset
  showRomaji: boolean
  playingExampleKey: string | null
  onPlayAudio: (key: string, text: string, rate?: number) => void
  languageHtmlLang?: string
}> = ({ pointId, preset, showRomaji, playingExampleKey, onPlayAudio, languageHtmlLang }) => {
  const [slot1Idx, setSlot1Idx] = useState(0)
  const [slot2Idx, setSlot2Idx] = useState(0)

  const opt1 = preset.slot1Options[slot1Idx] ?? preset.slot1Options[0]
  const opt2 = preset.slot2Options[slot2Idx] ?? preset.slot2Options[0]

  const mainTiles: BuiltTile[] = [
    { jp: opt1.jp, reading: opt1.reading, label: opt1.meaning, role: preset.slot1Role },
    ...(preset.middleFixed ? [preset.middleFixed] : []),
    { jp: opt2.jp, reading: opt2.reading, label: opt2.meaning, role: preset.slot2Role },
  ]
  const tiles: BuiltTile[] = [
    ...mainTiles,
    ...(preset.endingFixed ? [preset.endingFixed] : []),
  ]

  const fullSentence =
    mainTiles.map((t) => t.jp).join(preset.joinWithSpace ? ' ' : '') +
    (preset.endingFixed ? preset.endingFixed.jp : '')
  const fullReading = mainTiles
    .map((t) => t.reading)
    .filter(Boolean)
    .join(' ')
  const fullTranslation = preset.buildTranslation(opt1, opt2)

  const normalKey = `${pointId}-builder-normal`
  const slowKey = `${pointId}-builder-slow`
  const isPlayingNormal = playingExampleKey === normalKey
  const isPlayingSlow = playingExampleKey === slowKey

  return (
    <section className="bg-white border border-slate-200/90 rounded-2xl p-4 sm:p-5 space-y-3.5 shadow-2xs">
      <div className="flex items-start justify-between gap-2.5 flex-wrap">
        <div className="space-y-0.5 min-w-0 flex-1">
          <span className="inline-flex items-center gap-1.5 text-[11px] font-brand font-black uppercase tracking-wider text-blue-700">
            <MagicWand weight="fill" className="w-3.5 h-3.5" />
            <span>Coba Rakit Kalimat</span>
          </span>
          <p className="text-xs text-slate-600 font-medium leading-snug">
            {preset.promptHint}
          </p>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={() => onPlayAudio(normalKey, fullSentence)}
            aria-label={`Dengarkan kalimat rakitan: ${fullSentence}`}
            className={`min-h-[34px] px-2.5 py-1 rounded-xl border font-brand font-bold text-xs inline-flex items-center gap-1.5 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] ${
              isPlayingNormal
                ? 'bg-blue-600 border-blue-700 text-white'
                : 'bg-blue-50 hover:bg-blue-100 border-blue-200 text-blue-700'
            }`}
          >
            <SpeakerHigh weight="fill" className="w-3.5 h-3.5" />
            <span>Dengar</span>
          </button>
          <button
            type="button"
            onClick={() => onPlayAudio(slowKey, fullSentence, SLOW_SPEECH_RATE)}
            aria-label={`Dengarkan pelan kalimat rakitan: ${fullSentence}`}
            className={`min-h-[34px] px-2.5 py-1 rounded-xl border font-brand font-bold text-xs inline-flex items-center gap-1 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] ${
              isPlayingSlow
                ? 'bg-blue-600 border-blue-700 text-white'
                : 'bg-white hover:bg-slate-50 border-slate-200 text-slate-700'
            }`}
          >
            <span>0.6×</span>
          </button>
        </div>
      </div>

      {/* Live Assembled Sentence Stage */}
      <div className="rounded-xl bg-[#FAFAF9] border border-slate-200/80 p-3.5 space-y-2.5">
        <div className="flex flex-wrap items-center gap-1.5" lang={languageHtmlLang}>
          {tiles.map((tile, idx) => {
            const style = getGrammarRoleStyle(tile.role)
            const tileKey = `${pointId}-builder-tile-${idx}`
            return (
              <div key={`${tile.jp}-${idx}`} className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => onPlayAudio(tileKey, tile.jp)}
                  aria-label={`Dengar kata ${tile.jp} (${tile.label})`}
                  className={`rounded-xl border px-2.5 py-1.5 text-center shadow-2xs transition-transform active:scale-95 hover:brightness-98 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] ${style.block}`}
                >
                  <div className="font-brand font-black text-sm sm:text-base leading-tight">
                    {tile.jp}
                  </div>
                  {showRomaji && tile.reading && (
                    <div className={`text-[10px] font-mono font-bold leading-tight mt-0.5 ${style.label}`}>
                      {tile.reading}
                    </div>
                  )}
                  <div className="text-[10px] font-semibold text-slate-600 leading-tight mt-0.5 border-t border-black/10 pt-0.5">
                    {tile.label}
                  </div>
                </button>
                {idx < tiles.length - 1 && (
                  <Plus weight="bold" className="w-3 h-3 text-slate-400 shrink-0" aria-hidden="true" />
                )}
              </div>
            )
          })}
        </div>

        <div className="pt-2 border-t border-slate-200/80 space-y-0.5">
          {showRomaji && fullReading && (
            <p className="text-xs font-mono font-bold text-blue-700">
              {fullReading}
            </p>
          )}
          <p className="text-sm font-brand font-black text-slate-900">
            &ldquo;{fullTranslation}&rdquo;
          </p>
        </div>
      </div>

      {/* Interactive Slot Pickers */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3.5">
        <div className="space-y-1.5">
          <span className="text-xs font-brand font-black text-slate-700 block">
            {preset.slot1Label}
          </span>
          <div role="group" aria-label={preset.slot1Label} className="flex flex-wrap gap-1.5">
            {preset.slot1Options.map((option, idx) => {
              const isSelected = slot1Idx === idx
              return (
                <button
                  key={option.jp}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => {
                    triggerHaptic('tap')
                    setSlot1Idx(idx)
                  }}
                  className={`min-h-[38px] px-2.5 py-1 rounded-xl border text-left transition-all cursor-pointer active:translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] ${
                    isSelected
                      ? 'bg-blue-600 border-blue-700 text-white shadow-2xs'
                      : 'bg-white border-slate-200 text-slate-800 hover:border-blue-300 hover:bg-blue-50/40'
                  }`}
                >
                  <span className="font-brand font-bold text-xs block leading-tight">
                    {option.meaning}
                  </span>
                  <span
                    className={`text-[10px] font-medium block leading-tight ${
                      isSelected ? 'text-blue-100' : 'text-slate-500'
                    }`}
                  >
                    {option.jp}{showRomaji && option.reading ? ` (${option.reading})` : ''}
                  </span>
                </button>
              )
            })}
          </div>
        </div>

        <div className="space-y-1.5">
          <span className="text-xs font-brand font-black text-slate-700 block">
            {preset.slot2Label}
          </span>
          <div role="group" aria-label={preset.slot2Label} className="flex flex-wrap gap-1.5">
            {preset.slot2Options.map((option, idx) => {
              const isSelected = slot2Idx === idx
              return (
                <button
                  key={option.jp}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => {
                    triggerHaptic('tap')
                    setSlot2Idx(idx)
                  }}
                  className={`min-h-[38px] px-2.5 py-1 rounded-xl border text-left transition-all cursor-pointer active:translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] ${
                    isSelected
                      ? 'bg-emerald-600 border-emerald-700 text-white shadow-2xs'
                      : 'bg-white border-slate-200 text-slate-800 hover:border-emerald-300 hover:bg-emerald-50/40'
                  }`}
                >
                  <span className="font-brand font-bold text-xs block leading-tight">
                    {option.meaning}
                  </span>
                  <span
                    className={`text-[10px] font-medium block leading-tight ${
                      isSelected ? 'text-emerald-100' : 'text-slate-500'
                    }`}
                  >
                    {option.jp}{showRomaji && option.reading ? ` (${option.reading})` : ''}
                  </span>
                </button>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}

/**
 * Interactive mix-and-match sentence playground for flagship grammar patterns across
 * Japanese, German, English, and Mandarin. Non-preset points already have clickable
 * word breakdowns in GrammarWordBreakdownSection, avoiding redundant duplication.
 */
export const GrammarSlotPlayground: FC<GrammarSlotPlaygroundProps> = ({
  pointId,
  pointCode,
  showRomaji,
  playingExampleKey,
  onPlayAudio,
  languageHtmlLang,
}) => {
  const preset = GRAMMAR_SLOT_PRESETS[pointCode.toUpperCase()]
  if (!preset) return null

  return (
    <CuratedSlotBuilder
      pointId={pointId}
      preset={preset}
      showRomaji={showRomaji}
      playingExampleKey={playingExampleKey}
      onPlayAudio={onPlayAudio}
      languageHtmlLang={languageHtmlLang}
    />
  )
}
