import type { FC } from 'react'
import { Skeleton } from '@/shared/components/ui/Skeleton'
import {
  PAYMENT_STATUS_BADGE_MAP,
  PRO_BILLING_OPTIONS,
} from '@/features/pricing/constants/pricingCatalog'
import type { PaymentTransaction } from '@/features/pricing/services/paymentService'

export interface TransactionHistoryListProps {
  transactions: PaymentTransaction[]
  isLoading: boolean
  limit?: number
  compact?: boolean
  emptyText?: string
}

/**
 * Shared Midtrans transaction list used by Account Settings and Pricing disclosure.
 */
export const TransactionHistoryList: FC<TransactionHistoryListProps> = ({
  transactions,
  isLoading,
  limit = 10,
  compact = false,
  emptyText = 'Belum ada transaksi Midtrans tercatat pada akun ini.',
}) => {
  const rowPad = compact ? 'px-3.5 py-2.5' : 'px-5 sm:px-6 py-3.5'

  if (isLoading && transactions.length === 0) {
    return (
      <div
        role="status"
        aria-label="Memuat riwayat transaksi"
        className="divide-y divide-slate-100"
      >
        {[0, 1].map((idx) => (
          <div key={idx} className={`${rowPad} flex flex-wrap items-center justify-between gap-3`}>
            <div className="space-y-1.5 min-w-0 flex-1">
              <Skeleton className="h-3.5 w-48 max-w-full rounded-md" />
              <Skeleton tone="soft" className="h-3 w-36 rounded-md" />
            </div>
            <div className="flex items-center gap-2.5 shrink-0">
              <Skeleton className="h-3.5 w-16 rounded-md" />
              <Skeleton tone="emerald" variant="pill" className="h-5 w-16" />
            </div>
          </div>
        ))}
      </div>
    )
  }

  if (transactions.length === 0) {
    return <div className={`${rowPad} text-xs text-slate-500`}>{emptyText}</div>
  }

  return (
    <div className="divide-y divide-slate-100">
      {transactions.slice(0, limit).map((tx) => {
        const badge = PAYMENT_STATUS_BADGE_MAP[tx.status] ?? {
          label: tx.status,
          className: 'bg-slate-100 text-slate-600 border-slate-200',
        }
        const planLabel =
          PRO_BILLING_OPTIONS.find((p) => p.id === tx.plan_code)?.label ?? tx.plan_code
        return (
          <div
            key={tx.id}
            className={`${rowPad} flex flex-wrap items-center justify-between gap-2.5 text-xs`}
          >
            <div className="min-w-0 space-y-0.5">
              <p className="font-brand font-black text-slate-900">
                Merantalk Pro — {planLabel} ({tx.duration_days} Hari)
              </p>
              <p className="text-[11px] text-slate-500 font-mono truncate">
                {tx.order_id} •{' '}
                {new Date(tx.created_at).toLocaleDateString('id-ID', {
                  day: 'numeric',
                  month: 'short',
                  year: 'numeric',
                  hour: '2-digit',
                  minute: '2-digit',
                })}
              </p>
            </div>
            <div className="flex items-center gap-2.5 shrink-0">
              <span className="font-brand font-black text-slate-800">
                Rp {tx.amount_idr.toLocaleString('id-ID')}
              </span>
              <span
                className={`px-2.5 py-0.5 rounded-full border text-[10px] font-brand font-black ${badge.className}`}
              >
                {badge.label}
              </span>
            </div>
          </div>
        )
      })}
    </div>
  )
}
