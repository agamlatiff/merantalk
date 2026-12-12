import type { FC } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, ArrowsClockwise, CheckCircle, Quotes } from '@phosphor-icons/react'
import type { GrammarPoint } from '@/features/curriculum/types/curriculum'
import {
  DEFAULT_LEVEL_ACCENT,
  LEVEL_ACCENT_STYLES,
  formatCategoryLabel,
  isGrammarPointDueForReview,
  renderCategoryIcon,
} from '@/features/curriculum/constants/grammarStyles'
import { getLanguageTrackConfig } from '@/shared/constants/languageCatalog'
import { triggerHaptic } from '@/shared/utils/haptics'

const CATEGORY_SPINE_COLORS: Record<string, string> = {
  particle: 'bg-amber-400',
  sentence_pattern: 'bg-blue-500',
  conjugation: 'bg-emerald-500',
  tense: 'bg-rose-500',
  honorific: 'bg-violet-500',
}

export interface GrammarEditorialCardProps {
  point: GrammarPoint
  index: number
  languageCode?: string
}

/**
 * Calm 2-column-ready grammar catalog card for /grammar:
 * - Thin left category accent spine for quick visual grouping without poster bloat.
 * - Clean badge row (index, level, category, completion/review status).
 * - Title, compact formula + reading preview, 2-line Indonesian analogy, and study CTA.
 */
export const GrammarEditorialCard: FC<GrammarEditorialCardProps> = ({
  point,
  index,
  languageCode,
}) => {
  const levelCode = (point.level_code ?? 'N5').toUpperCase()
  const accent = LEVEL_ACCENT_STYLES[levelCode] ?? DEFAULT_LEVEL_ACCENT
  const spineClass = CATEGORY_SPINE_COLORS[point.category] ?? 'bg-blue-500'
  const exampleCount = point.learning_guide?.breakdowns?.length ?? point.examples?.length ?? 0
  const quizCount = point.learning_guide?.quiz?.length ?? 0
  const previewText = point.learning_guide?.analogy || point.explanation
  const isDueForReview = isGrammarPointDueForReview(point)
  const targetLang = getLanguageTrackConfig(languageCode).htmlLang

  return (
    <Link
      to={`/grammar/${encodeURIComponent(point.code || point.id)}${isDueForReview ? '#grammar-mini-quiz' : ''}`}
      onClick={() => triggerHaptic('tap')}
      aria-label={`Pelajari materi: ${point.title}`}
      className={`group bg-white border ${
        isDueForReview ? 'border-amber-300' : 'border-slate-200/90'
      } ${accent.hoverBorder} rounded-2xl overflow-hidden shadow-2xs hover:shadow-sm hover:-translate-y-0.5 active:translate-y-0 transition-all flex h-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]`}
    >
      {/* Subtle vertical category accent bar */}
      <div aria-hidden="true" className={`w-1.5 shrink-0 ${spineClass}`} />

      <div className="flex-1 min-w-0 p-4 sm:p-5 flex flex-col justify-between gap-3">
        <div className="space-y-2.5">
          {/* Header badges + order */}
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center flex-wrap gap-1.5 min-w-0">
              <span
                className={`text-[10px] font-brand font-black uppercase tracking-wider px-2 py-0.5 rounded-md border ${accent.badge}`}
              >
                {levelCode}
              </span>
              <span className="inline-flex items-center gap-1 text-[10px] font-brand font-bold px-2 py-0.5 rounded-md bg-slate-50 text-slate-600 border border-slate-200/90 truncate max-w-[180px]">
                {renderCategoryIcon(point.category, 'w-3 h-3 shrink-0')}
                <span className="truncate">{formatCategoryLabel(point.category, languageCode)}</span>
              </span>
              {isDueForReview ? (
                <span className="inline-flex items-center gap-1 text-[10px] font-brand font-black uppercase tracking-wider px-2 py-0.5 rounded-md bg-amber-100 text-amber-900 border border-amber-300">
                  <ArrowsClockwise weight="bold" className="w-3 h-3 text-amber-700" />
                  <span>Perlu Diulas</span>
                </span>
              ) : (
                point.is_understood && (
                  <span className="inline-flex items-center gap-1 text-[10px] font-brand font-black uppercase tracking-wider px-2 py-0.5 rounded-md bg-emerald-100 text-emerald-800 border border-emerald-300">
                    <CheckCircle weight="fill" className="w-3 h-3 text-emerald-600" />
                    <span>Paham</span>
                  </span>
                )
              )}
            </div>
            <span className="text-[11px] font-mono font-bold text-slate-400 shrink-0">
              #{String(index + 1).padStart(2, '0')}
            </span>
          </div>

          {/* Full title */}
          <h2 className="font-brand font-black text-base text-slate-900 leading-snug group-hover:text-blue-600 transition-colors line-clamp-2">
            {point.title}
          </h2>

          {/* Compact formula & reading strip */}
          <div
            lang={targetLang}
            className="rounded-xl bg-[#FAFAF9] border border-slate-200/80 px-3 py-2 space-y-0.5"
          >
            <code className="block font-mono text-xs sm:text-[13px] font-bold text-slate-800 break-words line-clamp-2">
              {point.formula}
            </code>
            {point.formula_reading && (
              <p className="text-[11px] font-mono font-medium text-blue-700 break-words line-clamp-1">
                {point.formula_reading}
              </p>
            )}
          </div>

          {/* Indonesian concise preview */}
          <p className="text-xs sm:text-[13px] text-slate-600 leading-relaxed line-clamp-2">
            {previewText}
          </p>
        </div>

        {/* Footer metadata + CTA */}
        <div className="pt-2.5 flex items-center justify-between gap-2 border-t border-slate-100">
          <span className="inline-flex items-center gap-1.5 min-w-0 text-[11px] font-brand font-bold text-slate-500">
            <Quotes weight="fill" className="w-3.5 h-3.5 text-blue-500 shrink-0" />
            <span className="truncate">
              {exampleCount} contoh{quizCount > 0 ? ` · ${quizCount} soal` : ''}
            </span>
          </span>
          <span
            className={`inline-flex items-center gap-1 shrink-0 text-xs font-brand font-black group-hover:gap-1.5 transition-all ${
              isDueForReview ? 'text-amber-700' : 'text-blue-600'
            }`}
          >
            <span>{isDueForReview ? 'Ulas Sekarang' : 'Pelajari'}</span>
            <ArrowRight weight="bold" className="w-3.5 h-3.5 shrink-0" />
          </span>
        </div>
      </div>
    </Link>
  )
}
