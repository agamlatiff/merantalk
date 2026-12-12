import type { FC } from 'react'
import { Check, Copy, Plus, Sparkle } from '@phosphor-icons/react'
import type { GrammarFormulaPart } from '@/features/curriculum/types/curriculum'
import { getGrammarRoleStyle } from '@/features/curriculum/constants/grammarStyles'
import { humanizeFormulaSlotText } from '@/features/curriculum/constants/grammarSlotPresets'

export interface GrammarFormulaVisualProps {
  formula: string
  formulaReading?: string
  formulaParts?: GrammarFormulaPart[]
  showRomaji: boolean
  isCopied: boolean
  onCopy: () => void
  languageHtmlLang?: string
}

/**
 * Renders a color-coded visual formula block diagram so learners can immediately see
 * how each slot snaps together before reading full sentences.
 */
export const GrammarFormulaVisual: FC<GrammarFormulaVisualProps> = ({
  formula,
  formulaReading,
  formulaParts,
  showRomaji,
  isCopied,
  onCopy,
  languageHtmlLang,
}) => {
  const hasParts = Array.isArray(formulaParts) && formulaParts.length > 0

  return (
    <section className="rounded-2xl bg-white border border-slate-200/90 p-4 sm:p-5 space-y-3 shadow-2xs">
      <div className="flex items-center justify-between gap-2 flex-wrap">
        <span className="text-[11px] font-brand font-black uppercase tracking-wider text-blue-700 flex items-center gap-1.5">
          <Sparkle weight="fill" className="w-3.5 h-3.5" />
          Pola Kalimat Utama
        </span>
        <button
          type="button"
          onClick={onCopy}
          className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl border text-xs font-brand font-bold transition-colors cursor-pointer ${
            isCopied
              ? 'bg-emerald-50 border-emerald-300 text-emerald-700'
              : 'bg-[#FAFAF9] border-slate-200 text-slate-600 hover:border-blue-300 hover:text-blue-700 hover:bg-white'
          }`}
        >
          {isCopied ? (
            <>
              <Check weight="bold" className="w-3.5 h-3.5 text-emerald-600" />
              <span>Disalin</span>
            </>
          ) : (
            <>
              <Copy weight="bold" className="w-3.5 h-3.5" />
              <span>Salin Pola</span>
            </>
          )}
        </button>
      </div>

      {hasParts ? (
        <div className="flex flex-wrap items-center gap-2" lang={languageHtmlLang}>
          {formulaParts.map((part, idx) => {
            const style = getGrammarRoleStyle(part.role)
            return (
              <div key={`${part.text}-${idx}`} className="flex items-center gap-2">
                <div className={`rounded-xl border px-3 py-2 shadow-2xs ${style.block}`}>
                  <div className="font-mono text-sm sm:text-[15px] font-black leading-snug">
                    {humanizeFormulaSlotText(part.text)}
                  </div>
                  <div className={`text-[11px] font-brand font-bold leading-tight mt-0.5 ${style.label}`}>
                    {humanizeFormulaSlotText(part.label)}
                  </div>
                </div>
                {idx < formulaParts.length - 1 && (
                  <Plus weight="bold" className="w-3.5 h-3.5 text-slate-400 shrink-0" aria-hidden="true" />
                )}
              </div>
            )
          })}
        </div>
      ) : (
        <code
          lang={languageHtmlLang}
          className="block font-mono text-base sm:text-lg font-black text-slate-900 break-words leading-relaxed bg-[#FAFAF9] border border-slate-200/80 rounded-xl px-3.5 py-2.5"
        >
          {formula}
        </code>
      )}

      {showRomaji && formulaReading && (
        <div className="pt-2 border-t border-slate-100 flex items-center gap-2 flex-wrap">
          <span className="text-[11px] font-brand font-bold text-slate-500">Cara baca:</span>
          <p className="text-xs sm:text-sm font-mono font-semibold text-blue-700 break-words">
            {humanizeFormulaSlotText(formulaReading)}
          </p>
        </div>
      )}
    </section>
  )
}
