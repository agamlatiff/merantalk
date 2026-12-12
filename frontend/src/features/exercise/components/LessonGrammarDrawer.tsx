import { Link } from 'react-router-dom'
import type { GrammarPoint } from '@/features/curriculum/types/curriculum'
import { formatCategoryLabel } from '@/features/curriculum/constants/grammarStyles'
import { getLanguageTrackConfig } from '@/shared/constants/languageCatalog'
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from '@/components/ui/sheet'
import { ArrowSquareOut, BookOpen, X } from '@phosphor-icons/react'

interface LessonGrammarDrawerProps {
  isOpen: boolean
  grammarPoints: GrammarPoint[]
  languageCode?: string
  onClose: () => void
}

function inferLanguageFromGrammarCode(code?: string): string | undefined {
  const upper = (code ?? '').trim().toUpperCase()
  if (upper.startsWith('GP-ZH-')) return 'zh'
  if (upper.startsWith('GP-DE-')) return 'de'
  if (upper.startsWith('GP-EN-')) return 'en-us'
  if (upper.startsWith('GP-FR-')) return 'fr'
  if (upper.startsWith('GP-JA-')) return 'ja'
  return undefined
}

/**
 * Quick grammar reference drawer backed by shadcn Sheet showing formulas tied to the active lesson.
 */
export const LessonGrammarDrawer = ({
  isOpen,
  grammarPoints,
  languageCode,
  onClose,
}: LessonGrammarDrawerProps) => {
  return (
    <Sheet
      open={isOpen}
      onOpenChange={(open) => {
        if (!open) onClose()
      }}
    >
      <SheetContent side="right" aria-describedby={undefined} className="w-full max-w-md p-0">
        <SheetHeader className="px-5 py-4 border-b-2 border-slate-100 flex-row items-center justify-between gap-3 space-y-0">
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="w-9 h-9 rounded-xl bg-blue-50 border border-blue-200 flex items-center justify-center text-blue-600 shrink-0">
              <BookOpen weight="bold" className="w-5 h-5" />
            </span>
            <div className="min-w-0">
              <SheetTitle className="text-base font-brand font-extrabold text-slate-900 truncate">
                Catatan Tata Bahasa
              </SheetTitle>
              <SheetDescription className="text-xs text-slate-500 font-medium truncate">
                Pola kalimat &amp; partikel untuk pelajaran ini
              </SheetDescription>
            </div>
          </div>

          <SheetClose asChild>
            <button
              type="button"
              aria-label="Tutup catatan tata bahasa"
              className="min-w-[44px] min-h-[44px] rounded-xl flex items-center justify-center text-slate-500 hover:bg-slate-100 hover:text-slate-900 transition-colors cursor-pointer shrink-0"
            >
              <X weight="bold" className="w-5 h-5" />
            </button>
          </SheetClose>
        </SheetHeader>

        <div className="flex-1 overflow-y-auto p-5 space-y-4">
          {grammarPoints.length === 0 ? (
            <p className="text-sm text-slate-500 font-medium">
              Tidak ada catatan tata bahasa tambahan untuk pelajaran ini.
            </p>
          ) : (
            grammarPoints.map((gp) => (
              <article
                key={gp.id}
                className="p-4 rounded-2xl bg-slate-50 border-2 border-slate-200 space-y-2.5"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="px-2.5 py-0.5 rounded-lg bg-blue-100 text-blue-800 text-[11px] font-mono font-bold">
                    {gp.code}
                  </span>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                    {formatCategoryLabel(gp.category, languageCode || inferLanguageFromGrammarCode(gp.code))}
                  </span>
                </div>
                <h3 className="text-sm font-extrabold text-slate-900">{gp.title}</h3>
                <div
                  lang={getLanguageTrackConfig(languageCode || inferLanguageFromGrammarCode(gp.code)).htmlLang}
                  className="p-2.5 rounded-xl bg-white border border-slate-200 text-xs font-mono font-bold text-blue-700"
                >
                  <p>{gp.formula}</p>
                  {gp.formula_reading?.trim() && (
                    <p className="mt-1 text-[11px] font-sans font-medium italic text-slate-500">
                      {gp.formula_reading}
                    </p>
                  )}
                </div>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {gp.explanation}
                </p>
                <div className="pt-2 border-t border-slate-200/80 flex justify-end">
                  <Link
                    to={`/grammar/${encodeURIComponent(gp.code || gp.id)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-brand font-black text-blue-600 hover:text-blue-700 hover:underline"
                  >
                    <span>Buka Panduan Lengkap &amp; Contoh</span>
                    <ArrowSquareOut weight="bold" className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </article>
            ))
          )}
        </div>
      </SheetContent>
    </Sheet>
  )
}
