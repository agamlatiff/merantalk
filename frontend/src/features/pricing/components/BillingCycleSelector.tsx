import type { FC } from 'react'
import { triggerHaptic } from '@/shared/utils/haptics'
import { PRO_BILLING_OPTIONS, type BillingCycle } from '@/features/pricing/constants/pricingCatalog'

export interface BillingCycleSelectorProps {
  selectedCycle: BillingCycle
  onSelectCycle: (cycle: BillingCycle) => void
}

/**
 * Responsive Pro billing cycle segmented control (3-col stacked pills on mobile, inline on sm+).
 */
export const BillingCycleSelector: FC<BillingCycleSelectorProps> = ({
  selectedCycle,
  onSelectCycle,
}) => {
  return (
    <div
      role="group"
      aria-label="Pilih siklus langganan Merantalk Pro"
      className="grid grid-cols-3 sm:inline-flex sm:items-center gap-1.5 rounded-2xl bg-white border-2 border-slate-200/90 p-1.5 shadow-[0_4px_0_0_#E2E8F0] w-full max-w-md sm:w-auto sm:max-w-full"
    >
      {PRO_BILLING_OPTIONS.map((option) => {
        const isSelected = selectedCycle === option.id
        return (
          <button
            key={option.id}
            type="button"
            aria-pressed={isSelected}
            onClick={() => {
              triggerHaptic('tap')
              onSelectCycle(option.id)
            }}
            className={`flex flex-col sm:inline-flex sm:flex-row items-center justify-center gap-1 sm:gap-2 rounded-xl px-2 sm:px-4 py-2 text-xs sm:text-sm font-brand font-bold transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]/40 min-w-0 ${
              isSelected
                ? 'bg-[#2563EB] text-white shadow-[0_3px_0_0_#1D4ED8]'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
            }`}
          >
            <span className="truncate max-w-full">{option.label}</span>
            <span
              className={`rounded-full px-1.5 sm:px-2 py-0.5 text-[9.5px] sm:text-[11px] font-bold whitespace-nowrap leading-none max-w-full truncate ${
                isSelected
                  ? 'bg-amber-300 text-amber-950'
                  : 'bg-amber-50 text-amber-800 border border-amber-200/90'
              }`}
            >
              {option.badge}
            </span>
          </button>
        )
      })}
    </div>
  )
}
