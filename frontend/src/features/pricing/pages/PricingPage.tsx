import { useCallback, useEffect, useRef, useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { useQuery, useQueryClient } from '@tanstack/react-query'
import { buildAuthPathWithRedirect } from '@/shared/utils/authRedirect'
import {
  ArrowRight,
  CaretDown,
  Check,
  CheckCircle,
  CircleNotch,
  Compass,
  Crown,
  LockOpen,
  Receipt,
  ShieldCheck,
  Sparkle,
  UserCircle,
} from '@phosphor-icons/react'
import { AppLeftSidebar } from '@/shared/components/layout/left-sidebar/AppLeftSidebar'
import { AppTopBar } from '@/shared/components/layout/top-bar/AppTopBar'
import { Button3D } from '@/shared/components/ui/Button3D'
import { Skeleton } from '@/shared/components/ui/Skeleton'
import { BorderBeamGlow } from '@/shared/components/ui/VoiceVisualizer'
import { useAuthStore } from '@/features/auth/store/authStore'
import { useUser } from '@/features/user/hooks/useUser'
import { useActiveLanguageCode } from '@/features/exercise/hooks/useActiveSpeechLocale'
import { CURRICULUM_QUERY_KEY, GRAMMAR_POINTS_QUERY_KEY } from '@/features/curriculum/services/curriculumService'
import { FLASHCARD_DECKS_QUERY_KEY } from '@/features/flashcard/services/flashcardService'
import {
  loadMidtransSnap,
  PAYMENT_TRANSACTIONS_QUERY_KEY,
  paymentService,
} from '@/features/pricing/services/paymentService'
import { getProfileQueryKey } from '@/shared/constants/queryKeys'
import { extractApiErrorMessage } from '@/shared/services/api'
import { isUserPro } from '@/shared/utils/levelAccess'
import { triggerHaptic } from '@/shared/utils/haptics'
import {
  FREE_TIER_FEATURES,
  GUEST_TIER_FEATURES,
  LANDING_FAQ_ITEMS,
  PRICING_COMPARISON_ROWS,
  PRO_BILLING_OPTIONS,
  PRO_TIER_FEATURES,
  TIER_LEVEL_BADGES,
  type BillingCycle,
} from '@/features/pricing/constants/pricingCatalog'

const STATUS_BADGE_MAP: Record<string, { label: string; className: string }> = {
  paid: { label: 'Berhasil', className: 'bg-emerald-100 text-emerald-800 border-emerald-200' },
  pending: { label: 'Menunggu', className: 'bg-amber-100 text-amber-800 border-amber-200' },
  failed: { label: 'Gagal', className: 'bg-rose-100 text-rose-800 border-rose-200' },
  expired: { label: 'Kedaluwarsa', className: 'bg-slate-100 text-slate-600 border-slate-200' },
  cancelled: { label: 'Dibatalkan', className: 'bg-slate-100 text-slate-600 border-slate-200' },
  refunded: { label: 'Dikembalikan', className: 'bg-indigo-100 text-indigo-800 border-indigo-200' },
}

export const PricingPage = () => {
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const queryClient = useQueryClient()
  const updateUser = useAuthStore((s) => s.updateUser)
  const { data: userData } = useUser()
  const activeLanguageCode = useActiveLanguageCode()
  const isAuthenticated = Boolean(userData.isAuthenticated && userData.user)
  const isPro = isUserPro(userData.user)
  const proExpiresAt = userData.user?.subscription_expires_at ?? null
  const isLifetimePro = isPro && !proExpiresAt

  const isCefrTrack =
    activeLanguageCode.startsWith('en') ||
    activeLanguageCode === 'de' ||
    activeLanguageCode.startsWith('de-')
  const isHskTrack = activeLanguageCode === 'zh' || activeLanguageCode.startsWith('zh-')
  const guestEntryLevel = isHskTrack ? 'HSK1' : isCefrTrack ? 'A1' : 'N5'
  const freeNextLevel = isHskTrack ? 'HSK2' : isCefrTrack ? 'A2' : 'N4'
  const proEntryLevel = isHskTrack ? 'HSK4' : isCefrTrack ? 'B2' : 'N2'

  const initialCycleParam = searchParams.get('cycle')
  const initialCycle: BillingCycle =
    initialCycleParam === 'monthly' ||
    initialCycleParam === 'semiannual' ||
    initialCycleParam === 'annual'
      ? initialCycleParam
      : 'semiannual'

  const [selectedCycle, setSelectedCycle] = useState<BillingCycle>(initialCycle)
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0)
  const [isCheckingOut, setIsCheckingOut] = useState(false)
  const [paymentBanner, setPaymentBanner] = useState<{
    tone: 'info' | 'success' | 'error'
    text: string
  } | null>(null)
  const isMountedRef = useRef(true)

  useEffect(() => {
    isMountedRef.current = true
    return () => {
      isMountedRef.current = false
    }
  }, [])

  const { data: transactions = [], isLoading: transactionsLoading } = useQuery({
    queryKey: [...PAYMENT_TRANSACTIONS_QUERY_KEY, userData.user?.id ?? 'guest'],
    queryFn: () => paymentService.listTransactions(),
    enabled: isAuthenticated,
    staleTime: 30_000,
  })

  const pollPaymentVerification = useCallback(
    async (orderId: string) => {
      setPaymentBanner({
        tone: 'info',
        text: 'Memverifikasi pembayaranmu dengan Midtrans...',
      })

      for (let attempt = 0; attempt < 8; attempt++) {
        if (!isMountedRef.current) return
        try {
          const statusRes = await paymentService.getTransactionStatus(orderId)
          if (statusRes.transaction.status === 'paid') {
            updateUser({
              subscription_tier: statusRes.subscription_tier,
              subscription_expires_at: statusRes.subscription_expires_at,
            })
            await Promise.all([
              queryClient.invalidateQueries({ queryKey: getProfileQueryKey(userData.user?.id) }),
              queryClient.invalidateQueries({ queryKey: CURRICULUM_QUERY_KEY }),
              queryClient.invalidateQueries({ queryKey: GRAMMAR_POINTS_QUERY_KEY }),
              queryClient.invalidateQueries({ queryKey: FLASHCARD_DECKS_QUERY_KEY }),
              queryClient.invalidateQueries({ queryKey: PAYMENT_TRANSACTIONS_QUERY_KEY }),
            ])
            if (isMountedRef.current) {
              setPaymentBanner({
                tone: 'success',
                text: 'Pembayaran berhasil! Merantalk Pro sudah aktif — seluruh materi lanjutan langsung terbuka.',
              })
            }
            return
          }
          if (
            statusRes.transaction.status === 'failed' ||
            statusRes.transaction.status === 'expired' ||
            statusRes.transaction.status === 'cancelled'
          ) {
            await queryClient.invalidateQueries({ queryKey: PAYMENT_TRANSACTIONS_QUERY_KEY })
            if (isMountedRef.current) {
              setPaymentBanner({
                tone: 'error',
                text: 'Transaksi tidak selesai. Kamu bisa mencoba checkout lagi kapan saja.',
              })
            }
            return
          }
        } catch {
          // Continue polling briefly while webhook settles
        }
        await new Promise((resolve) => setTimeout(resolve, 2000))
      }

      await queryClient.invalidateQueries({ queryKey: PAYMENT_TRANSACTIONS_QUERY_KEY })
      if (isMountedRef.current) {
        setPaymentBanner({
          tone: 'info',
          text: 'Pembayaran sedang diproses. Status Pro akan aktif otomatis begitu konfirmasi Midtrans diterima.',
        })
      }
    },
    [queryClient, updateUser, userData.user]
  )

  const handleStartCheckout = useCallback(async () => {
    triggerHaptic('tap')
    if (!isAuthenticated) {
      navigate(buildAuthPathWithRedirect('/login', '/pricing'))
      return
    }
    if (isCheckingOut) return

    setIsCheckingOut(true)
    setPaymentBanner(null)
    try {
      const checkout = await paymentService.createCheckout(selectedCycle)
      const snapClientKey =
        checkout.client_key || (import.meta.env.VITE_MIDTRANS_CLIENT_KEY as string | undefined) || ''
      const snap = await loadMidtransSnap(snapClientKey, checkout.is_production)
      await queryClient.invalidateQueries({ queryKey: PAYMENT_TRANSACTIONS_QUERY_KEY })

      snap.pay(checkout.snap_token, {
        onSuccess: () => {
          void pollPaymentVerification(checkout.order_id)
        },
        onPending: () => {
          setPaymentBanner({
            tone: 'info',
            text: `Transaksi ${checkout.order_id} menunggu pembayaran. Selesaikan pembayaran untuk mengaktifkan Pro secara otomatis.`,
          })
          void queryClient.invalidateQueries({ queryKey: PAYMENT_TRANSACTIONS_QUERY_KEY })
        },
        onError: () => {
          setPaymentBanner({
            tone: 'error',
            text: 'Pembayaran gagal diproses oleh Midtrans. Silakan coba lagi.',
          })
        },
        onClose: () => {
          void queryClient.invalidateQueries({ queryKey: PAYMENT_TRANSACTIONS_QUERY_KEY })
        },
      })
    } catch (err) {
      setPaymentBanner({
        tone: 'error',
        text: extractApiErrorMessage(err, 'Gagal memulai pembayaran. Coba lagi sebentar ya.'),
      })
    } finally {
      if (isMountedRef.current) {
        setIsCheckingOut(false)
      }
    }
  }, [isAuthenticated, isCheckingOut, navigate, pollPaymentVerification, queryClient, selectedCycle])

  const activePlan =
    PRO_BILLING_OPTIONS.find((item) => item.id === selectedCycle) ?? PRO_BILLING_OPTIONS[1]

  return (
    <div className="min-h-screen w-full overflow-x-clip bg-[#FAFAF9] text-slate-900 font-sans flex selection:bg-blue-600/20">
      <AppLeftSidebar />

      <main className="flex-1 min-w-0 w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-5 pb-24 md:pb-14 space-y-8">
        <AppTopBar
          breadcrumbs={[
            { label: 'Beranda', to: '/curriculum' },
            { label: 'Paket & Harga' },
          ]}
        />

        {/* Hero Positioning Header */}
        <header className="text-center max-w-2xl mx-auto space-y-3.5 pt-2">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-amber-100/90 border border-amber-300 text-amber-950 text-xs font-brand font-black">
            <Sparkle weight="fill" className="w-3.5 h-3.5 text-amber-600 shrink-0" />
            <span>Merantalk Pro · Mulai Rp 33rb/bln · Tanpa Biaya Tersembunyi</span>
          </div>

          <h1 className="font-brand font-black text-3xl sm:text-4xl text-slate-900 tracking-tight leading-tight">
            Mulai gratis, naik kelas saat siap merantau.
          </h1>

          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            Satu akun untuk jalur <strong>Jepang (N5–N1)</strong>,{' '}
            <strong>Inggris US (A1–C2 / TOEFL iBT)</strong>,{' '}
            <strong>Jerman (A1–C2 / Goethe)</strong> &amp; <strong>Mandarin (HSK 1–6)</strong>. Coba{' '}
            <strong>N5 / A1 / HSK 1 tanpa login</strong>, lanjutkan <strong>N4–N3, A2–B1 &amp; HSK 2–3 gratis</strong>{' '}
            dengan akun, atau buka <strong>seluruh level &amp; bebas lompat unit</strong> di Pro.
          </p>
        </header>

        {/* Billing Cycle Selector for Pro (Synced with Landing Pricing) */}
        <div className="flex justify-center">
          <div
            role="group"
            aria-label="Pilih siklus langganan Merantalk Pro"
            className="inline-flex flex-wrap sm:flex-nowrap items-center justify-center gap-1.5 rounded-2xl bg-white border-2 border-slate-200/90 p-1.5 shadow-[0_4px_0_0_#E2E8F0] max-w-full"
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
                    setSelectedCycle(option.id)
                  }}
                  className={`inline-flex items-center justify-center gap-2 rounded-xl px-3.5 sm:px-4 py-2 text-xs sm:text-sm font-brand font-bold transition-all cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]/40 ${
                    isSelected
                      ? 'bg-[#2563EB] text-white shadow-[0_3px_0_0_#1D4ED8]'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                  }`}
                >
                  <span>{option.label}</span>
                  <span
                    className={`rounded-full px-2 py-0.5 text-[10px] sm:text-[11px] font-bold whitespace-nowrap leading-none ${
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
        </div>

        {/* 3 Consistent Tier Cards */}
        <section
          aria-label="Pilihan paket Merantalk"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch"
        >
          {/* Tier 1: Guest */}
          <div className="min-w-0 bg-white border-2 border-slate-200/90 rounded-3xl p-6 sm:p-7 flex flex-col justify-between gap-6 shadow-[0_4px_0_0_#E2E8F0]">
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="inline-flex items-center gap-2.5 min-w-0">
                  <span className="inline-flex items-center justify-center w-9 h-9 rounded-xl bg-slate-100 text-slate-600 shrink-0">
                    <Compass weight="duotone" className="w-5 h-5" />
                  </span>
                  <div className="min-w-0">
                    <span className="inline-block px-2 py-0.5 rounded-md bg-slate-100 text-slate-700 text-[10px] font-brand font-black uppercase tracking-wider">
                      Tanpa Login
                    </span>
                    <h2 className="font-brand font-black text-lg text-slate-900 leading-tight mt-0.5">
                      Tamu (Coba Dulu)
                    </h2>
                  </div>
                </div>
                <span className="rounded-full bg-emerald-50 border border-emerald-200 px-2.5 py-1 text-[11px] font-brand font-bold text-emerald-700 whitespace-nowrap shrink-0">
                  {TIER_LEVEL_BADGES.guest}
                </span>
              </div>

              <div className="pb-5 border-b border-slate-100">
                <div className="flex items-baseline gap-1.5">
                  <p className="font-brand font-black text-3xl sm:text-4xl text-slate-900 tracking-tight">
                    Rp 0
                  </p>
                  <span className="text-sm font-semibold text-slate-500">/ selamanya</span>
                </div>
                <p className="text-xs sm:text-sm font-medium text-slate-500 mt-2">
                  Langsung rasakan metode Merantalk dari nol di jalur Jepang, Inggris US, Jerman, atau Mandarin tanpa perlu daftar.
                </p>
              </div>

              <ul className="space-y-2.5 text-sm text-slate-700 font-medium">
                {GUEST_TIER_FEATURES.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <Check weight="bold" className="w-4 h-4 text-emerald-600 shrink-0 mt-1" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <Button3D
              variant="white"
              size="sm"
              fullWidth
              onClick={() => {
                triggerHaptic('tap')
                navigate(`/curriculum?level=${guestEntryLevel}`)
              }}
            >
              {isHskTrack
                ? 'Mulai Belajar HSK 1'
                : isCefrTrack
                  ? 'Mulai Belajar A1'
                  : 'Mulai Belajar N5'}
            </Button3D>
          </div>

          {/* Tier 2: Free Account */}
          <div className="min-w-0 bg-white border-2 border-blue-200/90 rounded-3xl p-6 sm:p-7 flex flex-col justify-between gap-6 shadow-[0_4px_0_0_#DBEAFE]">
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="inline-flex items-center gap-2.5 min-w-0">
                  <span className="inline-flex items-center justify-center w-9 h-9 rounded-xl bg-blue-50 text-blue-600 shrink-0">
                    <UserCircle weight="duotone" className="w-5 h-5" />
                  </span>
                  <div className="min-w-0">
                    <span className="inline-block px-2 py-0.5 rounded-md bg-blue-50 text-blue-700 border border-blue-200 text-[10px] font-brand font-black uppercase tracking-wider">
                      Akun Gratis
                    </span>
                    <h2 className="font-brand font-black text-lg text-slate-900 leading-tight mt-0.5">
                      Paket Gratis
                    </h2>
                  </div>
                </div>
                <span className="rounded-full bg-blue-50 border border-blue-200/80 px-2.5 py-1 text-[11px] font-brand font-bold text-blue-700 whitespace-nowrap shrink-0">
                  {TIER_LEVEL_BADGES.free}
                </span>
              </div>

              <div className="pb-5 border-b border-slate-100">
                <div className="flex items-baseline gap-1.5">
                  <p className="font-brand font-black text-3xl sm:text-4xl text-slate-900 tracking-tight">
                    Rp 0
                  </p>
                  <span className="text-sm font-semibold text-slate-500">/ gratis selamanya</span>
                </div>
                <p className="text-xs sm:text-sm font-medium text-slate-500 mt-2">
                  Satu akun gratis untuk membangun fondasi kerja, studi &amp; percakapan menengah di semua bahasa.
                </p>
              </div>

              <ul className="space-y-2.5 text-sm text-slate-700 font-medium">
                {FREE_TIER_FEATURES.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <Check weight="bold" className="w-4 h-4 text-blue-600 shrink-0 mt-1" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {isAuthenticated ? (
              <Button3D
                variant="white"
                size="sm"
                fullWidth
                icon={<LockOpen weight="bold" className="w-4 h-4 text-blue-600" />}
                onClick={() => {
                  triggerHaptic('tap')
                  navigate(`/curriculum?level=${freeNextLevel}`)
                }}
              >
                {isPro
                  ? 'Termasuk di Paket Pro'
                  : isHskTrack
                    ? 'Lanjut Belajar HSK 2–3 Gratis'
                    : isCefrTrack
                      ? 'Lanjut Belajar A2–B1 Gratis'
                      : 'Lanjut Belajar N4–N3 Gratis'}
              </Button3D>
            ) : (
              <Button3D
                variant="blue"
                size="sm"
                fullWidth
                onClick={() => {
                  triggerHaptic('tap')
                  navigate(buildAuthPathWithRedirect('/register', '/pricing'))
                }}
              >
                Daftar Gratis Sekarang
              </Button3D>
            )}
          </div>

          {/* Tier 3: Merantalk Pro */}
          <div className="min-w-0 md:col-span-2 lg:col-span-1 relative overflow-hidden bg-gradient-to-br from-blue-600 via-blue-600 to-indigo-700 border-2 border-blue-700 shadow-[0_6px_0_0_#1D4ED8] text-white rounded-3xl p-6 sm:p-7 flex flex-col justify-between gap-6">
            <BorderBeamGlow active={activePlan.id === 'semiannual'} tone="amber" />
            <div className="relative z-10 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-amber-300 text-amber-950 text-[11px] font-brand font-black uppercase tracking-wider whitespace-nowrap shrink-0">
                  <Crown weight="fill" className="w-3.5 h-3.5 text-amber-900 shrink-0" />
                  <span>{activePlan.badge}</span>
                </span>
                <span className="rounded-full bg-white/15 border border-white/25 px-2.5 py-0.5 text-[11px] font-brand font-bold text-amber-100 whitespace-nowrap">
                  {TIER_LEVEL_BADGES.pro}
                </span>
              </div>

              <div>
                <h2 className="font-brand font-black text-xl text-white leading-tight">
                  Merantalk Pro
                </h2>
                <p className="text-xs sm:text-[13px] text-blue-100 mt-1 leading-relaxed">
                  {activePlan.summary}
                </p>
              </div>

              <div className="pb-5 border-b border-white/20">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="text-sm font-bold text-blue-200/85 line-through">
                    {activePlan.originalPrice}
                  </span>
                  <span className="text-[11px] font-brand font-black text-amber-950 bg-amber-300 rounded-md px-1.5 py-0.5 whitespace-nowrap">
                    Harga Promo
                  </span>
                </div>
                <div className="mt-1 flex items-baseline gap-1.5 flex-wrap">
                  <p className="font-brand font-black text-3xl sm:text-4xl text-white tracking-tight">
                    {activePlan.priceDisplay}
                  </p>
                  <span className="text-sm font-semibold text-blue-100">
                    {activePlan.shortPeriodLabel}
                  </span>
                </div>
                <p className="text-xs font-bold text-amber-200 mt-1.5">
                  {activePlan.perMonthNote}
                </p>
              </div>

              <ul className="space-y-2.5 text-sm text-white/95 font-medium">
                {PRO_TIER_FEATURES.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <CheckCircle
                      weight="fill"
                      className="w-4 h-4 text-amber-300 shrink-0 mt-1"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {paymentBanner && (
              <div
                role="status"
                className={`rounded-2xl border px-3.5 py-2.5 text-xs font-semibold leading-relaxed ${
                  paymentBanner.tone === 'success'
                    ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                    : paymentBanner.tone === 'error'
                      ? 'bg-rose-50 border-rose-200 text-rose-900'
                      : 'bg-blue-50 border-blue-200 text-blue-900'
                }`}
              >
                {paymentBanner.text}
              </div>
            )}

            {isPro ? (
              <div className="space-y-2.5">
                {proExpiresAt && (
                  <p className="text-[11px] font-semibold text-blue-100 text-center">
                    Pro aktif hingga{' '}
                    {new Date(proExpiresAt).toLocaleDateString('id-ID', {
                      day: 'numeric',
                      month: 'short',
                      year: 'numeric',
                      hour: '2-digit',
                      minute: '2-digit',
                    })}
                  </p>
                )}
                {!isLifetimePro && (
                  <Button3D
                    variant="white"
                    size="md"
                    fullWidth
                    disabled={isCheckingOut}
                    icon={
                      isCheckingOut ? (
                        <CircleNotch weight="bold" className="w-4 h-4 text-blue-700 animate-spin" />
                      ) : (
                        <ArrowRight weight="bold" className="w-4 h-4 text-blue-700" />
                      )
                    }
                    onClick={() => void handleStartCheckout()}
                    className="text-blue-700 font-brand font-black"
                  >
                    {isCheckingOut
                      ? 'Memproses Pembayaran...'
                      : `Perpanjang / Langganan Pro (${activePlan.label})`}
                  </Button3D>
                )}
                <Button3D
                  variant="white"
                  size="sm"
                  fullWidth
                  icon={<ArrowRight weight="bold" className="w-4 h-4 text-blue-700" />}
                  onClick={() => {
                    triggerHaptic('tap')
                    navigate(`/curriculum?level=${proEntryLevel}`)
                  }}
                  className="text-blue-700 font-brand font-black"
                >
                  {isHskTrack
                    ? 'Pro Aktif — Buka Mandarin HSK 4'
                    : isCefrTrack
                      ? 'Pro Aktif — Buka CEFR B2'
                      : 'Pro Aktif — Buka JLPT N2'}
                </Button3D>
              </div>
            ) : (
              <Button3D
                variant="white"
                size="md"
                fullWidth
                disabled={isCheckingOut}
                icon={
                  isCheckingOut ? (
                    <CircleNotch weight="bold" className="w-4 h-4 text-blue-700 animate-spin" />
                  ) : (
                    <ArrowRight weight="bold" className="w-4 h-4 text-blue-700" />
                  )
                }
                onClick={() => void handleStartCheckout()}
                className="text-blue-700 font-brand font-black"
              >
                {isCheckingOut
                  ? 'Membuka Pembayaran...'
                  : isAuthenticated
                    ? `Upgrade ke Pro (${activePlan.label})`
                    : `Masuk & Pilih ${activePlan.label}`}
              </Button3D>
            )}
          </div>
        </section>

        {/* Feature Comparison Matrix */}
        <section className="min-w-0 bg-white border-2 border-slate-200/90 rounded-3xl overflow-hidden shadow-[0_4px_0_0_#E2E8F0]">
          <div className="px-5 sm:px-6 py-4 border-b border-slate-100 bg-slate-50/70">
            <h2 className="font-brand font-black text-base sm:text-lg text-slate-900">
              Perbandingan Akses Lengkap
            </h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[560px]">
              <thead>
                <tr className="border-b border-slate-200 text-xs font-brand font-black uppercase tracking-wider text-slate-500">
                  <th className="py-3.5 px-5 sm:px-6">Fitur</th>
                  <th className="py-3.5 px-4">Tamu</th>
                  <th className="py-3.5 px-4 text-blue-700">Paket Gratis</th>
                  <th className="py-3.5 px-4 text-blue-700 bg-blue-50/60">Merantalk Pro</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-xs sm:text-sm">
                {PRICING_COMPARISON_ROWS.map((row) => (
                  <tr key={row.feature} className="hover:bg-slate-50/60">
                    <td className="py-3.5 px-5 sm:px-6 font-bold text-slate-800">{row.feature}</td>
                    <td className="py-3.5 px-4 text-slate-600">{row.guest}</td>
                    <td className="py-3.5 px-4 font-semibold text-slate-700">{row.free}</td>
                    <td className="py-3.5 px-4 font-black text-blue-700 bg-blue-50/40">
                      {row.pro}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* FAQ (Synced Accordion with Landing Page) */}
        <section className="space-y-3">
          <h2 className="font-brand font-black text-lg sm:text-xl text-slate-900">
            Pertanyaan yang Sering Diajukan
          </h2>
          <div className="space-y-2.5">
            {LANDING_FAQ_ITEMS.map((faq, idx) => {
              const isOpen = openFaqIdx === idx
              return (
                <div
                  key={faq.q}
                  className={`min-w-0 rounded-2xl border-2 transition-colors overflow-hidden ${
                    isOpen
                      ? 'bg-[#F8FAFF] border-blue-300 shadow-[0_3px_0_0_#DBEAFE]'
                      : 'bg-white border-slate-200/90 hover:border-slate-300 shadow-2xs'
                  }`}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqIdx((prev) => (prev === idx ? null : idx))}
                    className="w-full px-5 py-3.5 flex items-center justify-between gap-4 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-blue-500"
                  >
                    <h3 className="font-brand font-black text-xs sm:text-sm text-slate-900 leading-snug">
                      {faq.q}
                    </h3>
                    <CaretDown
                      weight="bold"
                      className={`w-4 h-4 text-slate-500 shrink-0 transition-transform ${
                        isOpen ? 'rotate-180 text-blue-600' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-4 pt-0.5 border-t border-blue-100/80">
                      <p className="pt-2.5 text-xs sm:text-[13px] text-slate-600 leading-relaxed font-medium">
                        {faq.a}
                      </p>
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        </section>
        {/* Transaction History & Active Pro Card */}
        {isAuthenticated && (isPro || transactionsLoading || transactions.length > 0) && (
          <section className="min-w-0 bg-white border-2 border-slate-200/90 rounded-3xl overflow-hidden shadow-[0_4px_0_0_#E2E8F0]">
            <div className="px-5 sm:px-6 py-4 border-b border-slate-100 bg-slate-50/70 flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Receipt weight="fill" className="w-5 h-5 text-blue-600 shrink-0" />
                <h2 className="font-brand font-black text-base sm:text-lg text-slate-900">
                  Riwayat Transaksi &amp; Masa Aktif Pro
                </h2>
              </div>
              {isPro && (
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-xs font-brand font-black text-emerald-800">
                  <ShieldCheck weight="fill" className="w-4 h-4 text-emerald-600" />
                  {proExpiresAt
                    ? `Pro aktif s/d ${new Date(proExpiresAt).toLocaleDateString('id-ID', {
                        day: 'numeric',
                        month: 'short',
                        year: 'numeric',
                      })}`
                    : 'Merantalk Pro Aktif'}
                </span>
              )}
            </div>
            {transactionsLoading && transactions.length === 0 ? (
              <div
                role="status"
                aria-label="Memuat riwayat transaksi"
                className="divide-y divide-slate-100"
              >
                {[0, 1, 2].map((idx) => (
                  <div
                    key={idx}
                    className="px-5 sm:px-6 py-3.5 flex flex-wrap items-center justify-between gap-3"
                  >
                    <div className="space-y-1.5 min-w-0 flex-1">
                      <Skeleton className="h-4 w-56 max-w-full rounded-md" />
                      <Skeleton tone="soft" className="h-3 w-44 rounded-md" />
                    </div>
                    <div className="flex items-center gap-3 shrink-0">
                      <Skeleton className="h-4 w-20 rounded-md" />
                      <Skeleton tone="emerald" variant="pill" className="h-5 w-16" />
                    </div>
                  </div>
                ))}
              </div>
            ) : transactions.length > 0 ? (
              <div className="divide-y divide-slate-100">
                {transactions.slice(0, 10).map((tx) => {
                  const badge = STATUS_BADGE_MAP[tx.status] ?? {
                    label: tx.status,
                    className: 'bg-slate-100 text-slate-600 border-slate-200',
                  }
                  const planLabel =
                    PRO_BILLING_OPTIONS.find((p) => p.id === tx.plan_code)?.label ?? tx.plan_code
                  return (
                    <div
                      key={tx.id}
                      className="px-5 sm:px-6 py-3.5 flex flex-wrap items-center justify-between gap-3 text-xs sm:text-sm"
                    >
                      <div className="min-w-0 space-y-0.5">
                        <p className="font-brand font-black text-slate-900">
                          Merantalk Pro — {planLabel} ({tx.duration_days} Hari)
                        </p>
                        <p className="text-[11px] text-slate-500 font-mono">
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
                      <div className="flex items-center gap-3 shrink-0">
                        <span className="font-brand font-black text-slate-800">
                          Rp {tx.amount_idr.toLocaleString('id-ID')}
                        </span>
                        <span
                          className={`px-2.5 py-0.5 rounded-full border text-[11px] font-brand font-black ${badge.className}`}
                        >
                          {badge.label}
                        </span>
                      </div>
                    </div>
                  )
                })}
              </div>
            ) : (
              <div className="px-5 sm:px-6 py-4 text-xs text-slate-500">
                Belum ada transaksi Midtrans tercatat pada akun ini.
              </div>
            )}
          </section>
        )}
      </main>
    </div>
  )
}
