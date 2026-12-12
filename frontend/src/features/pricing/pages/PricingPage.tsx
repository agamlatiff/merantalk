import { useCallback, useEffect, useRef, useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { useQuery, useQueryClient } from '@tanstack/react-query'
import { buildAuthPathWithRedirect } from '@/shared/utils/authRedirect'
import {
  ArrowRight,
  Check,
  CheckCircle,
  CircleNotch,
  Crown,
  LockOpen,
  Receipt,
  ShieldCheck,
  Sparkle,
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

type BillingCycle = 'monthly' | 'semiannual' | 'annual'

interface ProBillingOption {
  id: BillingCycle
  label: string
  badge: string
  priceDisplay: string
  originalPrice: string
  perMonthNote: string
  summary: string
}

const PRO_BILLING_OPTIONS: ProBillingOption[] = [
  {
    id: 'monthly',
    label: 'Bulanan',
    badge: 'Hemat 42%',
    priceDisplay: 'Rp 49.000',
    originalPrice: 'Rp 85.000',
    perMonthNote: 'per bulan',
    summary:
      'Cocok untuk persiapan JLPT N2–N1 atau CEFR B2–C2 (TOEFL iBT & Goethe) dengan Klinik Kesalahan tanpa batas & simulasi ujian berwaktu.',
  },
  {
    id: 'semiannual',
    label: '6 Bulan',
    badge: 'Paling Populer',
    priceDisplay: 'Rp 239.000',
    originalPrice: 'Rp 510.000',
    perMonthNote: '~Rp 39.800 / bulan',
    summary:
      'Ideal untuk 1 siklus persiapan ujian JLPT, TOEFL iBT, atau Goethe dari awal sampai siap tes.',
  },
  {
    id: 'annual',
    label: 'Tahunan',
    badge: 'Terhemat',
    priceDisplay: 'Rp 399.000',
    originalPrice: 'Rp 1.020.000',
    perMonthNote: '~Rp 33.250/bln',
    summary:
      'Pilihan terbaik untuk menuntaskan Jepang N2–N1, Inggris US & Jerman B2–C2 sekaligus persiapan kerja atau beasiswa.',
  },
]

const COMPARISON_ROWS: Array<{
  feature: string
  guest: string
  free: string
  pro: string
}> = [
  {
    feature: 'Kurikulum Interaktif (4 Pilar)',
    guest: 'Jepang N5, Inggris US & Jerman A1, Mandarin HSK 1',
    free: 'Jepang N5–N3, Inggris US & Jerman A1–B1, Mandarin HSK 1–3',
    pro: 'Semua Level Aktif: N5–N1, A1–C2 & Mandarin HSK 1–6 (bebas lompat unit)',
  },
  {
    feature: 'Target Belajar & Estimasi Siap',
    guest: 'Belum tersedia',
    free: 'Target harian & estimasi tanggal siap',
    pro: 'Target adaptif + pelacak kecepatan mingguan',
  },
  {
    feature: 'Klinik Kesalahan Kurikulum',
    guest: 'Per sesi latihan',
    free: 'Maks. 3 latihan ulang per hari',
    pro: 'Latihan ulang tanpa batas + filter 4 pilar',
  },
  {
    feature: 'Simulasi Ujian Berwaktu & Bahasan',
    guest: 'Soal percobaan N5 & A1',
    free: 'Ujian sertifikasi + 2 pratinjau bahasan',
    pro: 'Simulasi ulang berwaktu tanpa batas + pembahasan & riwayat skor penuh',
  },
  {
    feature: 'Panduan Grammar & Latihan Kalimat',
    guest: 'Level N5, A1 & HSK 1',
    free: 'Level N5–N3, A1–B1 & HSK 1–3',
    pro: 'Semua Level N5–N1, A1–C2 & HSK 1–6',
  },
  {
    feature: 'Kartu Kosakata & Pengingat Ulang',
    guest: 'Deck dasar N5, A1 & HSK 1',
    free: 'Deck N5–N3, A1–B1 & HSK 1–3',
    pro: 'Semua Deck N5–N1, A1–C2 & HSK 1–6',
  },
  {
    feature: 'Aksara Jepang & Pengucapan Audio',
    guest: 'Penuh',
    free: 'Penuh',
    pro: 'Penuh',
  },
  {
    feature: 'Simpan Progres, Streak & Misi Harian',
    guest: 'Lokal di perangkat',
    free: 'Progres tersimpan di semua perangkat',
    pro: 'Progres tersimpan di semua perangkat',
  },
  {
    feature: 'Materi Bisnis, Akademik & Ujian Lanjutan',
    guest: 'Terkunci',
    free: 'Terkunci',
    pro: 'Terbuka penuh (N2–N1, B2–C2 & HSK 4–6)',
  },
]

const FAQ_ITEMS = [
  {
    q: 'Apakah saya harus bayar untuk belajar dari nol?',
    a: 'Tidak. Level pemula — N5 (Jepang), A1 (Inggris US & Jerman), dan HSK 1 (Mandarin) — bisa langsung dicoba tanpa login. Begitu kamu daftar satu akun gratis, level N4–N3, A2–B1, dan HSK 2–3 langsung terbuka penuh di Kurikulum, Grammar, dan Kartu Kosakata.',
  },
  {
    q: 'Apa bedanya paket Bulanan, 6 Bulan, dan Tahunan?',
    a: 'Semua periode membuka satu langganan Pro untuk seluruh jalur bahasa aktif — Jepang (N5–N1), Inggris US (A1–C2 / TOEFL iBT), Jerman (A1–C2 / Goethe-Zertifikat), dan Mandarin (HSK 1–6) — termasuk Klinik Kesalahan tanpa batas dan simulasi ujian berwaktu + pembahasan penuh. Bulanan Rp 49.000 (hemat 42%), 6 Bulan Rp 239.000 (~Rp 39.800/bln), dan Tahunan Rp 399.000 (~Rp 33.250/bln).',
  },
  {
    q: 'Metode pembayaran apa saja yang didukung?',
    a: 'Pembayaran otomatis sudah aktif melalui Midtrans — kamu bisa membayar menggunakan QRIS, Virtual Account (BCA, Mandiri, BRI, BNI), serta e-wallet lokal (GoPay, OVO, DANA, ShopeePay).',
  },
]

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

      <main className="flex-1 min-w-0 w-full max-w-5xl mx-auto px-4 sm:px-6 py-5 pb-24 md:pb-14 space-y-8">
        <AppTopBar
          breadcrumbs={[
            { label: 'Beranda', to: '/curriculum' },
            { label: 'Paket & Harga' },
          ]}
        />

        {/* Hero Positioning Header */}
        <header className="text-center max-w-3xl mx-auto space-y-3.5 pt-2">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-100 border-2 border-amber-300 text-amber-950 text-xs font-brand font-black">
            <Sparkle weight="fill" className="w-3.5 h-3.5 text-amber-600 shrink-0" />
            <span className="whitespace-nowrap">Merantalk Pro • Mulai Rp 33rb/bln</span>
          </div>

          <h1 className="font-brand font-black text-3xl sm:text-4xl text-slate-900 tracking-tight leading-tight">
            Belajar Bahasa Asing Sampai Siap Kerja, Beasiswa, dan Merantau
          </h1>

          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            Satu akun untuk jalur <strong>Jepang (N5–N1)</strong>,{' '}
            <strong>Inggris US (A1–C2 / TOEFL iBT)</strong>,{' '}
            <strong>Jerman (A1–C2 / Goethe)</strong> &amp; <strong>Mandarin (HSK 1–6)</strong>. Mulai dari{' '}
            <strong>N5 / A1 / HSK 1 tanpa login</strong>, lanjutkan <strong>N4–N3, A2–B1 &amp; HSK 2–3 gratis</strong>{' '}
            dengan akun, atau buka <strong>N2–N1, B2–C2, HSK 4–6 &amp; bebas lompat unit</strong> di Pro.
          </p>
        </header>

        {/* Billing Cycle Selector for Pro */}
        <div className="flex justify-center">
          <div
            role="group"
            aria-label="Pilih periode langganan Pro"
            className="inline-grid grid-cols-3 gap-1.5 p-1.5 max-w-full rounded-2xl bg-white border-2 border-slate-200/90 shadow-[0_3px_0_0_#E2E8F0]"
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
                  className={`px-3 sm:px-5 py-2 rounded-xl text-xs sm:text-sm font-brand font-black whitespace-nowrap transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${
                    isSelected
                      ? 'bg-blue-600 text-white shadow-[0_3px_0_0_#1D4ED8]'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                  }`}
                >
                  {option.label}
                </button>
              )
            })}
          </div>
        </div>

        {/* 3-Tier Cards */}
        <section
          aria-label="Pilihan paket Merantalk"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 items-stretch"
        >
          {/* Tier 1: Guest */}
          <div className="min-w-0 bg-white border-2 border-slate-200/90 rounded-3xl p-5 sm:p-6 flex flex-col justify-between gap-6 shadow-[0_4px_0_0_#E2E8F0]">
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-2">
                <span className="px-2.5 py-1 rounded-lg bg-slate-100 text-slate-700 text-[11px] font-brand font-black uppercase tracking-wider whitespace-nowrap shrink-0">
                  Tanpa Login
                </span>
                <span className="text-xs font-brand font-bold text-emerald-700 whitespace-nowrap shrink-0">
                  N5 &amp; A1
                </span>
              </div>

              <div>
                <h2 className="font-brand font-black text-xl text-slate-900">Tamu (Coba Dulu)</h2>
                <p className="text-xs text-slate-500 mt-1">
                  Langsung rasakan metode Merantalk dari nol di jalur Jepang, Inggris US, Jerman, atau Mandarin tanpa perlu daftar.
                </p>
              </div>

              <div className="pt-1">
                <p className="font-brand font-black text-3xl text-slate-900">Rp 0</p>
                <p className="text-xs font-medium text-slate-500 mt-0.5">
                  Akses langsung tanpa akun
                </p>
              </div>

              <ul className="space-y-2.5 pt-2 border-t border-slate-100 text-xs sm:text-sm text-slate-700 font-medium">
                {[
                  'Kurikulum pemula lengkap: Jepang N5, Inggris US & Jerman A1, Mandarin HSK 1',
                  'Panduan Grammar dasar N5, A1 & HSK 1 + latihan kalimat',
                  'Deck kartu kosakata dasar N5, A1 & HSK 1 dengan audio',
                  'Papan Aksara Jepang & Studio Pinyin Mandarin (4 nada)',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <Check weight="bold" className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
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
          <div className="min-w-0 bg-white border-2 border-blue-200/90 rounded-3xl p-5 sm:p-6 flex flex-col justify-between gap-6 shadow-[0_4px_0_0_#DBEAFE]">
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-2">
                <span className="px-2.5 py-1 rounded-lg bg-blue-50 text-blue-700 border border-blue-200 text-[11px] font-brand font-black uppercase tracking-wider whitespace-nowrap shrink-0">
                  Akun Gratis
                </span>
                <span className="text-xs font-brand font-bold text-blue-700 whitespace-nowrap shrink-0">
                  N5–N3, A1–B1 &amp; HSK 1–3
                </span>
              </div>

              <div>
                <h2 className="font-brand font-black text-xl text-slate-900">Paket Gratis</h2>
                <p className="text-xs text-slate-500 mt-1">
                  Satu akun gratis untuk membangun fondasi kerja, studi &amp; percakapan menengah di semua bahasa.
                </p>
              </div>

              <div className="pt-1">
                <p className="font-brand font-black text-3xl text-slate-900">Rp 0</p>
                <p className="text-xs font-medium text-slate-500 mt-0.5">
                  Gratis selamanya setelah daftar
                </p>
              </div>

              <ul className="space-y-2.5 pt-2 border-t border-slate-100 text-xs sm:text-sm text-slate-700 font-medium">
                {[
                  'Semua materi pemula Jepang N5, Inggris US & Jerman A1, Mandarin HSK 1',
                  'Buka penuh Kurikulum N4–N3, A2–B1 & HSK 2–3 dalam satu akun',
                  'Panduan Grammar menengah N4–N3, A2–B1 & HSK 2–3 + kuis',
                  'Deck kartu kosakata N4–N3, A2–B1 & HSK 2–3 dengan pengingat ulang',
                  'Progres, XP, Streak & Misi Harian tersimpan di semua perangkat',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <Check weight="bold" className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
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
          <div className="min-w-0 md:col-span-2 lg:col-span-1 bg-gradient-to-br from-blue-600 via-blue-600 to-blue-700 border-2 border-blue-700 shadow-[0_6px_0_0_#1D4ED8] text-white rounded-3xl p-5 sm:p-6 flex flex-col justify-between gap-6 relative">
            <BorderBeamGlow active={activePlan.id === 'semiannual'} tone="amber" />
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-amber-300 text-amber-950 text-[11px] font-brand font-black uppercase tracking-wider whitespace-nowrap shrink-0">
                  <Crown weight="fill" className="w-3.5 h-3.5 text-amber-900 shrink-0" />
                  <span>{activePlan.badge}</span>
                </span>
                <span className="text-xs font-brand font-black text-amber-200 whitespace-nowrap shrink-0">
                  N5–N1, A1–C2 &amp; HSK 1–6
                </span>
              </div>

              <div>
                <h2 className="font-brand font-black text-xl text-white">Merantalk Pro</h2>
                <p className="text-xs text-blue-100 mt-1">{activePlan.summary}</p>
              </div>

              <div className="pt-1">
                <div className="flex items-baseline gap-2.5 flex-wrap">
                  <p className="font-brand font-black text-3xl text-white">
                    {activePlan.priceDisplay}
                  </p>
                  <span className="text-sm font-bold text-blue-200/80 line-through">
                    {activePlan.originalPrice}
                  </span>
                </div>
                <p className="text-xs font-bold text-amber-200 mt-1">
                  {activePlan.perMonthNote}
                </p>
              </div>

              <ul className="space-y-2.5 pt-2 border-t border-white/20 text-xs sm:text-sm text-white/95 font-medium">
                {[
                  '1 langganan Pro untuk semua jalur aktif (Jepang, Inggris US, Jerman & Mandarin)',
                  'Semua fitur Paket Gratis (N5–N3, A1–B1 & HSK 1–3)',
                  'Bebas lompat ke unit mana pun tanpa harus urut',
                  'Buka penuh Kurikulum N2–N1, B2–C2 (TOEFL/Goethe) & HSK 4–6',
                  'Panduan Grammar & kartu kosakata bisnis, akademik & ujian lanjutan',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <CheckCircle
                      weight="fill"
                      className="w-4 h-4 text-amber-300 shrink-0 mt-0.5"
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
                {COMPARISON_ROWS.map((row) => (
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

        {/* FAQ */}
        <section className="space-y-3">
          <h2 className="font-brand font-black text-lg sm:text-xl text-slate-900">
            Pertanyaan yang Sering Diajukan
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {FAQ_ITEMS.map((faq) => (
              <div
                key={faq.q}
                className="min-w-0 bg-white border-2 border-slate-200/90 rounded-2xl p-5 space-y-2 shadow-[0_4px_0_0_#E2E8F0]"
              >
                <h3 className="font-brand font-black text-sm text-slate-900 leading-snug">
                  {faq.q}
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">{faq.a}</p>
              </div>
            ))}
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
