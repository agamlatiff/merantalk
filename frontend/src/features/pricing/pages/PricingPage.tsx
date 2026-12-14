import { useCallback, useEffect, useRef, useState } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import { useQuery, useQueryClient } from '@tanstack/react-query'
import { buildAuthPathWithRedirect } from '@/shared/utils/authRedirect'
import {
  ArrowRight,
  CaretDown,
  Check,
  CheckCircle,
  CircleNotch,
  Clock,
  Compass,
  Crown,
  LockOpen,
  Receipt,
  Sparkle,
  UserCircle,
} from '@phosphor-icons/react'
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible'
import { AppLeftSidebar } from '@/shared/components/layout/left-sidebar/AppLeftSidebar'
import { AppTopBar } from '@/shared/components/layout/top-bar/AppTopBar'
import { Button3D } from '@/shared/components/ui/Button3D'
import { BorderBeamGlow } from '@/shared/components/ui/VoiceVisualizer'
import { MERA_MASCOT_IMAGES } from '@/shared/assets/meraMascots'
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
import { BillingCycleSelector } from '@/features/pricing/components/BillingCycleSelector'
import { TransactionHistoryList } from '@/features/pricing/components/TransactionHistoryList'
import {
  FREE_TIER_FEATURES,
  GUEST_TIER_FEATURES,
  PRO_BILLING_OPTIONS,
  PRO_TIER_FEATURES,
  TIER_LEVEL_BADGES,
  formatProExpiryDate,
  type BillingCycle,
} from '@/features/pricing/constants/pricingCatalog'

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
    activeLanguageCode.startsWith('de-') ||
    activeLanguageCode === 'fr' ||
    activeLanguageCode.startsWith('fr-')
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
  const [isCheckingOut, setIsCheckingOut] = useState(false)
  const [isHistoryOpen, setIsHistoryOpen] = useState(false)
  const [paymentBanner, setPaymentBanner] = useState<{
    tone: 'info' | 'success' | 'error'
    text: string
  } | null>(null)
  const isMountedRef = useRef(true)

  const buildCurriculumLevelPath = (level: string) => {
    const base =
      activeLanguageCode && activeLanguageCode !== 'ja'
        ? `/curriculum/${encodeURIComponent(activeLanguageCode)}`
        : '/curriculum'
    return `${base}?level=${encodeURIComponent(level)}`
  }

  const prevPaidCountRef = useRef<number | null>(null)

  useEffect(() => {
    isMountedRef.current = true
    return () => {
      isMountedRef.current = false
    }
  }, [])

  useEffect(() => {
    if (!isAuthenticated) return
    void queryClient.invalidateQueries({ queryKey: getProfileQueryKey(userData.user?.id) })
  }, [isAuthenticated, queryClient, userData.user?.id])

  const { data: transactions = [], isLoading: transactionsLoading } = useQuery({
    queryKey: [...PAYMENT_TRANSACTIONS_QUERY_KEY, userData.user?.id ?? 'guest'],
    queryFn: () => paymentService.listTransactions(),
    enabled: isAuthenticated,
    staleTime: 15_000,
    refetchInterval: (query) => {
      const list = query.state.data
      return Array.isArray(list) && list.some((t) => t.status === 'pending') ? 10_000 : false
    },
  })

  useEffect(() => {
    if (transactionsLoading) return
    const paidCount = transactions.filter((t) => t.status === 'paid').length
    if (prevPaidCountRef.current !== null && paidCount > prevPaidCountRef.current) {
      void Promise.all([
        queryClient.invalidateQueries({ queryKey: getProfileQueryKey(userData.user?.id) }),
        queryClient.invalidateQueries({ queryKey: CURRICULUM_QUERY_KEY }),
        queryClient.invalidateQueries({ queryKey: GRAMMAR_POINTS_QUERY_KEY }),
        queryClient.invalidateQueries({ queryKey: FLASHCARD_DECKS_QUERY_KEY }),
      ])
    }
    prevPaidCountRef.current = paidCount
  }, [queryClient, transactions, transactionsLoading, userData.user?.id])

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
          void Promise.all([
            queryClient.invalidateQueries({ queryKey: PAYMENT_TRANSACTIONS_QUERY_KEY }),
            queryClient.invalidateQueries({ queryKey: getProfileQueryKey(userData.user?.id) }),
          ])
        },
        onError: () => {
          setPaymentBanner({
            tone: 'error',
            text: 'Pembayaran gagal diproses oleh Midtrans. Silakan coba lagi.',
          })
        },
        onClose: () => {
          void Promise.all([
            queryClient.invalidateQueries({ queryKey: PAYMENT_TRANSACTIONS_QUERY_KEY }),
            queryClient.invalidateQueries({ queryKey: getProfileQueryKey(userData.user?.id) }),
          ])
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
  }, [isAuthenticated, isCheckingOut, navigate, pollPaymentVerification, queryClient, selectedCycle, userData.user?.id])

  const activePlan =
    PRO_BILLING_OPTIONS.find((item) => item.id === selectedCycle) ?? PRO_BILLING_OPTIONS[1]
  const formattedProExpiry = formatProExpiryDate(proExpiresAt)
  const pendingTransactions = transactions.filter((tx) => tx.status === 'pending')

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
        <header className="text-center max-w-2xl mx-auto space-y-3 pt-2">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-amber-100/90 border border-amber-300 text-amber-950 text-xs font-brand font-black">
            <Sparkle weight="fill" className="w-3.5 h-3.5 text-amber-600 shrink-0" />
            <span>Transparan · Mulai Rp 33rb/bln</span>
          </div>

          <h1 className="font-brand font-black text-3xl sm:text-4xl text-slate-900 tracking-tight leading-tight">
            Mulai gratis, naik kelas saat siap merantau.
          </h1>

          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            Satu akun untuk Jepang, Inggris US, Jerman, Prancis, dan Mandarin. Belajar dasar gratis
            selamanya, atau buka seluruh level ujian di Pro.
          </p>
        </header>

        {/* Active Pro Celebration Banner (Consolidates Pro status + primary curriculum CTA) */}
        {isPro && (
          <section
            aria-label="Status Merantalk Pro Aktif"
            className="rounded-3xl bg-gradient-to-br from-blue-600 via-blue-600 to-indigo-700 text-white border-2 border-blue-500 p-5 sm:p-6 shadow-[0_6px_0_0_#1E40AF] flex flex-col sm:flex-row sm:items-center justify-between gap-4"
          >
            <div className="flex items-center gap-3.5 sm:gap-4 min-w-0">
              <img
                src={MERA_MASCOT_IMAGES.proCrown}
                alt="Mera memakai mahkota Merantalk Pro"
                width={72}
                height={72}
                className="w-16 h-16 sm:w-20 sm:h-20 object-contain shrink-0"
              />
              <div className="min-w-0 space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-300 text-emerald-950 text-[11px] font-brand font-black">
                    <CheckCircle weight="fill" className="w-3.5 h-3.5 shrink-0" />
                    <span>Merantalk Pro Aktif</span>
                  </span>
                  <span className="text-xs font-semibold text-blue-100 tabular-nums">
                    {isLifetimePro
                      ? 'Akses Selamanya'
                      : formattedProExpiry
                        ? `Aktif s.d. ${formattedProExpiry}`
                        : 'Berlangganan'}
                  </span>
                </div>
                <h2 className="font-brand font-black text-lg sm:text-xl leading-snug">
                  Semua level &amp; fitur ujian sudah terbuka!
                </h2>
                <p className="text-xs sm:text-sm text-blue-100 leading-relaxed">
                  Jepang N5–N1, Inggris/Jerman/Prancis A1–C2 &amp; Mandarin HSK 1–6 siap kamu pelajari.
                </p>
              </div>
            </div>

            <Button3D
              variant="white"
              size="md"
              icon={<ArrowRight weight="bold" className="w-4 h-4 text-blue-700" />}
              onClick={() => {
                triggerHaptic('tap')
                navigate(buildCurriculumLevelPath(proEntryLevel))
              }}
              className="text-blue-700 font-brand font-black whitespace-nowrap shrink-0 w-full sm:w-auto"
            >
              {isHskTrack
                ? 'Buka Materi HSK 4'
                : isCefrTrack
                  ? 'Buka Materi CEFR B2'
                  : 'Buka Materi JLPT N2'}
            </Button3D>
          </section>
        )}

        {/* Billing Cycle Selector for Pro (Synced with Landing Pricing) */}
        <div className="flex justify-center">
          <BillingCycleSelector
            selectedCycle={selectedCycle}
            onSelectCycle={setSelectedCycle}
          />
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
                  Coba materi pemula langsung tanpa perlu mendaftar.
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

            {isPro ? (
              <div className="rounded-2xl bg-slate-100/90 border border-slate-200 px-3.5 py-2.5 text-center text-xs font-brand font-bold text-slate-500">
                Sudah Termasuk di Pro
              </div>
            ) : (
              <Button3D
                variant="white"
                size="sm"
                fullWidth
                onClick={() => {
                  triggerHaptic('tap')
                  navigate(buildCurriculumLevelPath(guestEntryLevel))
                }}
              >
                {isHskTrack
                  ? 'Mulai Belajar HSK 1'
                  : isCefrTrack
                    ? 'Mulai Belajar A1'
                    : 'Mulai Belajar N5'}
              </Button3D>
            )}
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
                  Bangun fondasi hingga tingkat menengah di semua jalur bahasa.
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

            {isPro ? (
              <div className="rounded-2xl bg-blue-50/90 border border-blue-200 px-3.5 py-2.5 text-center text-xs font-brand font-bold text-blue-700">
                Sudah Termasuk di Pro
              </div>
            ) : isAuthenticated ? (
              <Button3D
                variant="white"
                size="sm"
                fullWidth
                icon={<LockOpen weight="bold" className="w-4 h-4 text-blue-600" />}
                onClick={() => {
                  triggerHaptic('tap')
                  navigate(buildCurriculumLevelPath(freeNextLevel))
                }}
              >
                {isHskTrack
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
                <span
                  className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-brand font-black uppercase tracking-wider whitespace-nowrap shrink-0 ${
                    isPro
                      ? 'bg-emerald-300 text-emerald-950'
                      : 'bg-amber-300 text-amber-950'
                  }`}
                >
                  <Crown
                    weight="fill"
                    className={`w-3.5 h-3.5 shrink-0 ${isPro ? 'text-emerald-900' : 'text-amber-900'}`}
                  />
                  <span>{isPro ? 'Pro Aktif' : activePlan.badge}</span>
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
              isLifetimePro ? (
                <div className="relative z-10 rounded-2xl bg-white/15 border border-white/25 px-4 py-2.5 flex items-center justify-center gap-2 text-xs font-brand font-black text-emerald-200">
                  <CheckCircle weight="fill" className="w-4 h-4 text-emerald-300 shrink-0" />
                  <span>Akses Selamanya Aktif</span>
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
                      <Crown weight="fill" className="w-4 h-4 text-amber-500" />
                    )
                  }
                  onClick={() => void handleStartCheckout()}
                  className="relative z-10 text-blue-700 font-brand font-black whitespace-nowrap"
                >
                  {isCheckingOut
                    ? 'Memproses Pembayaran...'
                    : `Perpanjang Masa Aktif (${activePlan.label})`}
                </Button3D>
              )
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
                className="relative z-10 text-blue-700 font-brand font-black whitespace-nowrap"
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

        <div className="text-center">
          <Link
            to="/#faq"
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-brand font-bold text-slate-500 hover:text-blue-600 transition-colors"
          >
            <span>Ada pertanyaan soal level atau pembayaran Midtrans? Lihat FAQ</span>
            <ArrowRight weight="bold" className="w-3.5 h-3.5 shrink-0" />
          </Link>
        </div>

        {/* Compact pending notice + collapsed disclosure (full history lives in Account Settings) */}
        {isAuthenticated && (pendingTransactions.length > 0 || transactions.length > 0) && (
          <div className="space-y-3">
            {pendingTransactions.length > 0 && (
              <div
                role="status"
                className="rounded-2xl bg-amber-50 border border-amber-200 px-4 py-3 flex flex-wrap items-center justify-between gap-2.5 text-xs"
              >
                <div className="flex items-center gap-2 min-w-0">
                  <Clock weight="fill" className="w-4 h-4 text-amber-600 shrink-0" />
                  <p className="font-semibold text-amber-950 truncate">
                    {pendingTransactions.length} transaksi menunggu pembayaran ({pendingTransactions[0].order_id}).
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    triggerHaptic('tap')
                    setIsHistoryOpen(true)
                  }}
                  className="text-xs font-brand font-black text-amber-800 hover:text-amber-950 underline underline-offset-2 cursor-pointer shrink-0"
                >
                  Lihat detail
                </button>
              </div>
            )}

            <Collapsible
              open={isHistoryOpen}
              onOpenChange={(open) => {
                triggerHaptic('tap')
                setIsHistoryOpen(open)
              }}
              className="rounded-2xl bg-white border border-slate-200/90 overflow-hidden"
            >
              <CollapsibleTrigger asChild>
                <button
                  type="button"
                  className="w-full px-4 py-3 flex items-center justify-between gap-2 text-xs font-brand font-bold text-slate-600 hover:text-slate-900 hover:bg-slate-50 transition-colors cursor-pointer"
                >
                  <span className="inline-flex items-center gap-2">
                    <Receipt weight="bold" className="w-4 h-4 text-slate-500 shrink-0" />
                    <span>
                      Lihat Riwayat Pembayaran ({transactions.length})
                    </span>
                  </span>
                  <CaretDown
                    weight="bold"
                    className={`w-4 h-4 text-slate-400 transition-transform duration-200 ${
                      isHistoryOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
              </CollapsibleTrigger>
              <CollapsibleContent className="border-t border-slate-100">
                <TransactionHistoryList
                  transactions={transactions}
                  isLoading={transactionsLoading}
                  limit={5}
                  compact
                />
              </CollapsibleContent>
            </Collapsible>
          </div>
        )}
      </main>
    </div>
  )
}
