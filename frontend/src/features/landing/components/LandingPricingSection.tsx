import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowRight,
  Check,
  CheckCircle,
  Compass,
  Crown,
  Sparkle,
  UserCircle,
} from '@phosphor-icons/react'
import { BorderBeamGlow } from '@/shared/components/ui/VoiceVisualizer'
import {
  FREE_TIER_FEATURES,
  GUEST_TIER_FEATURES,
  PRO_BILLING_OPTIONS,
  PRO_TIER_FEATURES,
  TIER_LEVEL_BADGES,
  type BillingCycle,
} from '@/features/pricing/constants/pricingCatalog'

export const LandingPricingSection = () => {
  const [selectedCycle, setSelectedCycle] = useState<BillingCycle>('semiannual')

  const activePlan =
    PRO_BILLING_OPTIONS.find((option) => option.id === selectedCycle) ?? PRO_BILLING_OPTIONS[1]

  return (
    <section
      id="pricing"
      aria-labelledby="landing-pricing-heading"
      className="bg-[#FAFAF9] border-y border-slate-200/80 py-16 sm:py-24 px-4 sm:px-6 scroll-mt-20"
    >
      <div className="max-w-[1140px] mx-auto">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-amber-100/90 border border-amber-300 px-3.5 py-1 text-xs font-brand font-black text-amber-950">
            <Sparkle weight="fill" className="w-3.5 h-3.5 text-amber-600 shrink-0" aria-hidden="true" />
            <span>Merantalk Pro · Mulai Rp 33rb/bln · Tanpa Biaya Tersembunyi</span>
          </div>

          <h2
            id="landing-pricing-heading"
            className="mt-4 font-brand font-black text-[#1E293B] text-2xl sm:text-4xl lg:text-[42px] leading-[1.15] tracking-tight"
          >
            Mulai gratis, naik kelas saat siap merantau.
          </h2>

          <p className="mt-3 sm:mt-4 text-sm sm:text-base font-medium text-[#475569] leading-relaxed">
            Satu akun untuk jalur <strong>Jepang (N5–N1)</strong>,{' '}
            <strong>Inggris US (A1–C2)</strong>, <strong>Jerman (A1–C2)</strong> &amp;{' '}
            <strong>Mandarin (HSK 1–6)</strong>. Coba N5 / A1 / HSK 1 tanpa login, lanjutkan
            N4–N3, A2–B1 &amp; HSK 2–3 gratis dengan akun, atau buka seluruh level di Pro.
          </p>
        </div>

        {/* Billing Cycle Toggle */}
        <div className="mt-8 sm:mt-10 flex justify-center">
          <div
            role="group"
            aria-label="Pilih siklus langganan Merantalk Pro"
            className="inline-flex flex-wrap sm:flex-nowrap items-center justify-center gap-1.5 rounded-2xl bg-white border-2 border-slate-200/90 p-1.5 shadow-[0_4px_0_0_#E2E8F0] max-w-full"
          >
            {PRO_BILLING_OPTIONS.map((option) => {
              const isActive = option.id === selectedCycle

              return (
                <button
                  key={option.id}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setSelectedCycle(option.id)}
                  className={`inline-flex items-center justify-center gap-2 rounded-xl px-3.5 sm:px-4 py-2 text-xs sm:text-sm font-brand font-bold transition-all cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]/40 ${
                    isActive
                      ? 'bg-[#2563EB] text-white shadow-[0_3px_0_0_#1D4ED8]'
                      : 'text-[#475569] hover:text-[#1E293B] hover:bg-slate-50'
                  }`}
                >
                  <span>{option.label}</span>
                  <span
                    className={`rounded-full px-2 py-0.5 text-[10px] sm:text-[11px] font-bold whitespace-nowrap leading-none ${
                      isActive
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
        <div className="mt-8 sm:mt-10 grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-7 items-stretch">
          {/* Card 1: Tamu */}
          <div className="min-w-0 flex flex-col rounded-3xl bg-white border-2 border-slate-200/90 shadow-[0_4px_0_0_#E2E8F0] p-6 sm:p-7">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="inline-flex items-center gap-2.5 min-w-0">
                <span className="inline-flex items-center justify-center w-9 h-9 rounded-xl bg-slate-100 text-[#475569] shrink-0">
                  <Compass weight="duotone" className="w-5 h-5" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <span className="inline-block px-2 py-0.5 rounded-md bg-slate-100 text-slate-700 text-[10px] font-brand font-black uppercase tracking-wider">
                    Tanpa Login
                  </span>
                  <h3 className="font-brand font-black text-lg text-[#1E293B] leading-tight mt-0.5">
                    Tamu (Coba Dulu)
                  </h3>
                </div>
              </div>
              <span className="rounded-full bg-emerald-50 border border-emerald-200 px-2.5 py-1 text-[11px] font-brand font-bold text-emerald-700 whitespace-nowrap shrink-0">
                {TIER_LEVEL_BADGES.guest}
              </span>
            </div>

            <div className="mt-5 pb-5 border-b border-slate-100">
              <div className="flex items-baseline gap-1.5">
                <span className="font-brand font-black text-3xl sm:text-4xl text-[#1E293B] tracking-tight">
                  Rp 0
                </span>
                <span className="text-sm font-semibold text-[#64748B]">/ selamanya</span>
              </div>
              <p className="mt-2 text-xs sm:text-sm font-medium text-[#64748B]">
                Langsung rasakan metode Merantalk dari nol di jalur Jepang, Inggris US, Jerman, atau Mandarin tanpa daftar.
              </p>
            </div>

            <ul className="mt-5 space-y-2.5 flex-1">
              {GUEST_TIER_FEATURES.map((feature) => (
                <li key={feature} className="flex items-start gap-2.5 text-sm font-medium text-[#334155]">
                  <Check
                    weight="bold"
                    className="w-4 h-4 text-emerald-600 shrink-0 mt-1"
                    aria-hidden="true"
                  />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>

            <Link
              to="/curriculum"
              className="mt-7 w-full inline-flex items-center justify-center gap-2 rounded-2xl border-2 border-slate-200/90 bg-white hover:bg-slate-50 hover:border-slate-300 text-[#1E293B] px-5 py-3 text-sm font-brand font-bold shadow-[0_4px_0_0_#E2E8F0] active:translate-y-0.5 active:shadow-none transition-all focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-blue-500/20"
            >
              <span>Coba Gratis Tanpa Login</span>
              <ArrowRight weight="bold" className="w-4 h-4 shrink-0" aria-hidden="true" />
            </Link>
          </div>

          {/* Card 2: Paket Gratis */}
          <div className="min-w-0 flex flex-col rounded-3xl bg-white border-2 border-blue-200/90 shadow-[0_4px_0_0_#DBEAFE] p-6 sm:p-7">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="inline-flex items-center gap-2.5 min-w-0">
                <span className="inline-flex items-center justify-center w-9 h-9 rounded-xl bg-blue-50 text-[#2563EB] shrink-0">
                  <UserCircle weight="duotone" className="w-5 h-5" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <span className="inline-block px-2 py-0.5 rounded-md bg-blue-50 border border-blue-200 text-blue-700 text-[10px] font-brand font-black uppercase tracking-wider">
                    Akun Gratis
                  </span>
                  <h3 className="font-brand font-black text-lg text-[#1E293B] leading-tight mt-0.5">
                    Paket Gratis
                  </h3>
                </div>
              </div>
              <span className="rounded-full bg-blue-50 border border-blue-200/80 px-2.5 py-1 text-[11px] font-brand font-bold text-blue-700 whitespace-nowrap shrink-0">
                {TIER_LEVEL_BADGES.free}
              </span>
            </div>

            <div className="mt-5 pb-5 border-b border-slate-100">
              <div className="flex items-baseline gap-1.5">
                <span className="font-brand font-black text-3xl sm:text-4xl text-[#1E293B] tracking-tight">
                  Rp 0
                </span>
                <span className="text-sm font-semibold text-[#64748B]">/ gratis selamanya</span>
              </div>
              <p className="mt-2 text-xs sm:text-sm font-medium text-[#64748B]">
                Satu akun gratis untuk membangun fondasi kerja, studi &amp; percakapan menengah di semua bahasa.
              </p>
            </div>

            <ul className="mt-5 space-y-2.5 flex-1">
              {FREE_TIER_FEATURES.map((feature) => (
                <li key={feature} className="flex items-start gap-2.5 text-sm font-medium text-[#334155]">
                  <Check
                    weight="bold"
                    className="w-4 h-4 text-blue-600 shrink-0 mt-1"
                    aria-hidden="true"
                  />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>

            <Link
              to="/register"
              className="mt-7 w-full inline-flex items-center justify-center gap-2 rounded-2xl border-2 border-[#93C5FD] bg-blue-50/75 hover:bg-blue-100/70 text-[#1D4ED8] px-5 py-3 text-sm font-brand font-bold shadow-[0_4px_0_0_#BFDBFE] active:translate-y-0.5 active:shadow-none transition-all focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-blue-500/20"
            >
              <span>Daftar Akun Gratis</span>
              <ArrowRight weight="bold" className="w-4 h-4 shrink-0" aria-hidden="true" />
            </Link>
          </div>

          {/* Card 3: Merantalk Pro */}
          <div className="min-w-0 relative overflow-hidden flex flex-col rounded-3xl bg-gradient-to-br from-blue-600 via-blue-600 to-indigo-700 border-2 border-blue-700 shadow-[0_6px_0_0_#1D4ED8] text-white p-6 sm:p-7">
            <BorderBeamGlow active={activePlan.id === 'semiannual'} tone="amber" />

            <div className="relative z-10 flex flex-wrap items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-amber-300 text-amber-950 text-[11px] font-brand font-black uppercase tracking-wider whitespace-nowrap shrink-0">
                <Crown weight="fill" className="w-3.5 h-3.5 text-amber-900 shrink-0" aria-hidden="true" />
                <span>{activePlan.badge}</span>
              </span>
              <span className="rounded-full bg-white/15 border border-white/25 px-2.5 py-0.5 text-[11px] font-brand font-bold text-amber-100 whitespace-nowrap">
                {TIER_LEVEL_BADGES.pro}
              </span>
            </div>

            <div className="relative z-10 mt-4">
              <h3 className="font-brand font-black text-xl text-white leading-tight">
                Merantalk Pro
              </h3>
              <p className="mt-1 text-xs sm:text-[13px] text-blue-100 leading-relaxed">
                {activePlan.summary}
              </p>
            </div>

            <div className="relative z-10 mt-5 pb-5 border-b border-white/20">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-sm font-bold text-blue-200/85 line-through">
                  {activePlan.originalPrice}
                </span>
                <span className="text-[11px] font-brand font-black text-amber-950 bg-amber-300 rounded-md px-1.5 py-0.5 whitespace-nowrap">
                  Harga Promo
                </span>
              </div>
              <div className="mt-1 flex items-baseline gap-1.5 flex-wrap">
                <span className="font-brand font-black text-3xl sm:text-4xl text-white tracking-tight">
                  {activePlan.priceDisplay}
                </span>
                <span className="text-sm font-semibold text-blue-100">
                  {activePlan.shortPeriodLabel}
                </span>
              </div>
              <p className="mt-1.5 text-xs font-bold text-amber-200">
                {activePlan.perMonthNote}
              </p>
            </div>

            <ul className="relative z-10 mt-5 space-y-2.5 flex-1">
              {PRO_TIER_FEATURES.map((feature) => (
                <li key={feature} className="flex items-start gap-2.5 text-sm font-medium text-white/95">
                  <CheckCircle
                    weight="fill"
                    className="w-4 h-4 text-amber-300 shrink-0 mt-1"
                    aria-hidden="true"
                  />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>

            <Link
              to={`/pricing?cycle=${selectedCycle}`}
              className="relative z-10 mt-7 w-full inline-flex items-center justify-center gap-2 rounded-2xl bg-white hover:bg-blue-50 text-blue-700 px-5 py-3.5 text-sm font-brand font-black shadow-[0_4px_0_0_#1E40AF] active:translate-y-0.5 active:shadow-none transition-all focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-white/40"
            >
              <span>Mulai Merantalk Pro</span>
              <ArrowRight weight="bold" className="w-4 h-4 shrink-0" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
