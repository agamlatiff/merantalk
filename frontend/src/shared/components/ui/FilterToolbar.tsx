import type { FC } from 'react'
import { Funnel, MagnifyingGlass, X } from '@phosphor-icons/react'
import { triggerHaptic } from '@/shared/utils/haptics'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'

export interface FilterLevelOption {
  value: string
  label: string
  count?: number
}

export interface FilterCategoryOption {
  value: string
  label: string
}

export interface FilterToolbarProps {
  levelOptions: FilterLevelOption[]
  selectedLevel: string
  onSelectLevel: (value: string) => void
  categoryOptions?: FilterCategoryOption[]
  selectedCategory?: string
  onSelectCategory?: (value: string) => void
  searchValue: string
  onSearchChange: (value: string) => void
  searchPlaceholder?: string
  className?: string
}

/**
 * Compact 1-row Filter Toolbar SSOT combining a unified JLPT segmented control,
 * optional compact category dropdown, and aligned search input.
 */
export const FilterToolbar: FC<FilterToolbarProps> = ({
  levelOptions,
  selectedLevel,
  onSelectLevel,
  categoryOptions,
  selectedCategory = 'ALL',
  onSelectCategory,
  searchValue,
  onSearchChange,
  searchPlaceholder = 'Cari materi...',
  className = '',
}) => {
  return (
    <section
      aria-label="Filter dan pencarian"
      className={`flex flex-col lg:flex-row lg:items-center justify-between gap-3 ${className}`}
    >
      <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-2.5 min-w-0">
        {/* Segmented Control for Level Tiers (balanced grid on phones, inline stadium bar on sm+) */}
        <div
          role="group"
          aria-label="Filter level"
          className={`w-full sm:w-auto sm:inline-flex sm:flex-wrap items-center gap-1 p-1 rounded-2xl bg-slate-100/90 border border-slate-200/80 shadow-inner ${
            levelOptions.length === 7
              ? 'grid grid-cols-4'
              : levelOptions.length === 6
                ? 'grid grid-cols-3'
                : levelOptions.length <= 4
                  ? 'grid grid-cols-2'
                  : 'flex flex-wrap'
          }`}
        >
          {levelOptions.map((opt, idx) => {
            const active = selectedLevel === opt.value
            const isFullSpanLastOn7 = levelOptions.length === 7 && idx === levelOptions.length - 1
            return (
              <button
                key={opt.value}
                type="button"
                aria-pressed={active}
                onClick={() => {
                  triggerHaptic('tap')
                  onSelectLevel(opt.value)
                }}
                className={`inline-flex items-center justify-center gap-1 sm:gap-1.5 px-1.5 sm:px-3 py-1.5 rounded-xl text-[11px] sm:text-xs font-brand font-black transition-all cursor-pointer active:translate-y-0.5 min-w-0 whitespace-nowrap ${
                  isFullSpanLastOn7 ? 'col-span-2 sm:col-span-1' : ''
                } ${
                  active
                    ? 'bg-[#2563EB] text-white shadow-[0_2px_0_0_#1D4ED8]'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-white/70'
                }`}
              >
                <span className="truncate">{opt.label}</span>
                {typeof opt.count === 'number' && (
                  <span
                    className={`px-1.5 py-0.5 rounded-md text-[10px] leading-none shrink-0 tabular-nums ${
                      active ? 'bg-white/20 text-white' : 'bg-white text-slate-500 border border-slate-200/70'
                    }`}
                  >
                    {opt.count}
                  </span>
                )}
              </button>
            )
          })}
        </div>

        {/* Optional Compact Category Dropdown */}
        {categoryOptions && categoryOptions.length > 0 && onSelectCategory && (
          <Select
            value={selectedCategory}
            onValueChange={(value) => {
              triggerHaptic('tap')
              onSelectCategory(value)
            }}
          >
            <SelectTrigger
              aria-label="Filter kategori"
              className="h-auto w-full sm:w-auto min-w-[160px] pl-3 pr-3 py-2 rounded-2xl bg-white border-2 border-slate-200/90 hover:border-slate-300 text-xs font-brand font-black text-slate-700 shadow-[0_2px_0_0_#E2E8F0]"
            >
              <span className="inline-flex items-center gap-2 min-w-0 truncate">
                <Funnel weight="bold" className="w-3.5 h-3.5 text-slate-500 shrink-0" />
                <SelectValue placeholder="Pilih kategori" />
              </span>
            </SelectTrigger>
            <SelectContent align="start">
              {categoryOptions
                .filter((cat) => cat.value !== '')
                .map((cat) => (
                  <SelectItem key={cat.value} value={cat.value}>
                    {cat.label}
                  </SelectItem>
                ))}
            </SelectContent>
          </Select>
        )}
      </div>

      {/* Aligned Search Input */}
      <div className="relative w-full lg:w-72 xl:w-80 shrink-0">
        <MagnifyingGlass
          weight="bold"
          className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
        />
        <input
          type="text"
          aria-label={searchPlaceholder || 'Cari materi'}
          value={searchValue}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder={searchPlaceholder}
          className="w-full pl-10 pr-9 py-2 rounded-2xl bg-white border-2 border-slate-200/90 focus:border-[#2563EB] outline-none text-xs sm:text-sm font-medium text-slate-800 placeholder:text-slate-400 transition-colors shadow-2xs"
        />
        {searchValue && (
          <button
            type="button"
            onClick={() => onSearchChange('')}
            aria-label="Hapus pencarian"
            className="absolute right-2.5 top-1/2 -translate-y-1/2 w-6 h-6 rounded-lg hover:bg-slate-100 text-slate-500 flex items-center justify-center cursor-pointer"
          >
            <X weight="bold" className="w-3.5 h-3.5" />
          </button>
        )}
      </div>
    </section>
  )
}
