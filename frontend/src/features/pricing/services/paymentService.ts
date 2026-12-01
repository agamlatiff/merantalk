import { api, unwrapApiResponse } from '@/shared/services/api'
import type { ApiResponse } from '@/shared/types/api'

export type PaymentPlanCode = 'monthly' | 'semiannual' | 'annual'

export interface PaymentCheckoutResponse {
  order_id: string
  plan_code: PaymentPlanCode
  amount_idr: number
  snap_token: string
  redirect_url: string
  client_key: string
  is_production: boolean
}

export interface PaymentTransaction {
  id: string
  order_id: string
  plan_code: PaymentPlanCode
  amount_idr: number
  duration_days: number
  status: 'pending' | 'paid' | 'failed' | 'expired' | 'cancelled' | 'refunded'
  snap_token?: string | null
  redirect_url?: string | null
  payment_type?: string | null
  midtrans_transaction_id?: string | null
  midtrans_transaction_status?: string | null
  paid_at?: string | null
  created_at: string
  updated_at: string
}

export interface PaymentTransactionStatusResponse {
  transaction: PaymentTransaction
  subscription_tier: 'free' | 'pro'
  subscription_expires_at: string | null
}

interface MidtransSnapCallbacks {
  onSuccess?: (result?: unknown) => void
  onPending?: (result?: unknown) => void
  onError?: (result?: unknown) => void
  onClose?: () => void
}

interface MidtransSnapGlobal {
  pay: (snapToken: string, callbacks?: MidtransSnapCallbacks) => void
}

declare global {
  interface Window {
    snap?: MidtransSnapGlobal
  }
}

export const PAYMENT_TRANSACTIONS_QUERY_KEY = ['payments', 'transactions'] as const

// Hardcoded official Midtrans Snap URLs (never inject arbitrary URLs from API responses into <script src>)
const MIDTRANS_SANDBOX_SNAP_URL = 'https://app.sandbox.midtrans.com/snap/snap.js'
const MIDTRANS_PRODUCTION_SNAP_URL = 'https://app.midtrans.com/snap/snap.js'

let snapLoadPromise: Promise<MidtransSnapGlobal> | null = null
let loadedSnapEnv: 'sandbox' | 'production' | null = null

/**
 * Lazily loads Midtrans snap.js strictly from hardcoded official URLs.
 * On load error (network/adblocker), removes the failed script tag and resets the singleton promise
 * so subsequent user retries can reload cleanly.
 */
export const loadMidtransSnap = (
  clientKey: string,
  isProduction: boolean
): Promise<MidtransSnapGlobal> => {
  const targetEnv: 'sandbox' | 'production' = isProduction ? 'production' : 'sandbox'
  if (typeof window !== 'undefined' && window.snap && loadedSnapEnv === targetEnv) {
    return Promise.resolve(window.snap)
  }
  if (snapLoadPromise && loadedSnapEnv === targetEnv) {
    return snapLoadPromise
  }

  loadedSnapEnv = targetEnv
  snapLoadPromise = new Promise<MidtransSnapGlobal>((resolve, reject) => {
    if (typeof document === 'undefined') {
      snapLoadPromise = null
      reject(new Error('Midtrans Snap hanya tersedia di browser.'))
      return
    }

    const existing = document.querySelector<HTMLScriptElement>('script[data-merantalk-midtrans="1"]')
    if (existing) {
      existing.remove()
    }

    const script = document.createElement('script')
    script.src = isProduction ? MIDTRANS_PRODUCTION_SNAP_URL : MIDTRANS_SANDBOX_SNAP_URL
    script.async = true
    script.setAttribute('data-client-key', clientKey)
    script.setAttribute('data-merantalk-midtrans', '1')

    script.onload = () => {
      if (window.snap) {
        resolve(window.snap)
      } else {
        script.remove()
        snapLoadPromise = null
        loadedSnapEnv = null
        reject(new Error('Layanan popup pembayaran gagal diinisialisasi. Coba lagi ya.'))
      }
    }

    script.onerror = () => {
      script.remove()
      snapLoadPromise = null
      loadedSnapEnv = null
      reject(
        new Error(
          'Gagal memuat jendela pembayaran Midtrans. Pastikan koneksi stabil dan tidak diblokir pemblokir iklan.'
        )
      )
    }

    document.head.appendChild(script)
  })

  return snapLoadPromise
}

export const paymentService = {
  createCheckout: async (planCode: PaymentPlanCode): Promise<PaymentCheckoutResponse> => {
    const response = await api.post<ApiResponse<PaymentCheckoutResponse>>('/payments/checkout', {
      plan_code: planCode,
    })
    return unwrapApiResponse(response, 'Gagal membuat sesi pembayaran.')
  },

  listTransactions: async (): Promise<PaymentTransaction[]> => {
    const response = await api.get<ApiResponse<PaymentTransaction[]>>('/payments/transactions')
    return unwrapApiResponse(response, 'Gagal memuat riwayat transaksi.')
  },

  getTransactionStatus: async (orderId: string): Promise<PaymentTransactionStatusResponse> => {
    const response = await api.get<ApiResponse<PaymentTransactionStatusResponse>>(
      `/payments/transactions/${encodeURIComponent(orderId)}`
    )
    return unwrapApiResponse(response, 'Gagal memeriksa status pembayaran.')
  },
}
