import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, CaretDown, Question } from '@phosphor-icons/react'
import { LANDING_FAQ_ITEMS } from '@/features/pricing/constants/pricingCatalog'

/**
 * Interactive FAQ Accordion section on the Landing Page (#faq).
 * Shares canonical curriculum & Midtrans pricing facts with PricingPage.
 */
export const LandingFaqSection = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  return (
    <section
      id="faq"
      aria-labelledby="landing-faq-heading"
      className="bg-white py-16 sm:py-24 px-4 sm:px-6 scroll-mt-20"
    >
      <div className="max-w-[920px] mx-auto">
        <div className="text-center max-w-2xl mx-auto">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 border border-blue-200 px-3.5 py-1 text-xs font-brand font-bold text-[#2563EB]">
            <Question weight="fill" className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>Pertanyaan Umum</span>
          </div>

          <h2
            id="landing-faq-heading"
            className="mt-4 font-brand font-black text-[#1E293B] text-2xl sm:text-4xl lg:text-[40px] leading-[1.15] tracking-tight"
          >
            Semua yang sering ditanyakan sebelum mulai.
          </h2>

          <p className="mt-3 text-sm sm:text-base font-medium text-[#475569] leading-relaxed">
            Penjelasan singkat soal akses gratis, cakupan 4 bahasa, serta pembayaran Merantalk Pro lewat Midtrans.
          </p>
        </div>

        <div className="mt-8 sm:mt-10 space-y-3">
          {LANDING_FAQ_ITEMS.map((item, idx) => {
            const isOpen = openIndex === idx
            const panelId = `landing-faq-panel-${idx}`
            const triggerId = `landing-faq-trigger-${idx}`

            return (
              <div
                key={item.q}
                className={`rounded-2xl border-2 transition-colors overflow-hidden ${
                  isOpen
                    ? 'bg-[#F8FAFF] border-blue-300 shadow-[0_3px_0_0_#DBEAFE]'
                    : 'bg-white border-slate-200/90 hover:border-slate-300 shadow-2xs'
                }`}
              >
                <button
                  id={triggerId}
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => setOpenIndex((prev) => (prev === idx ? null : idx))}
                  className="w-full px-5 sm:px-6 py-4 sm:py-4.5 flex items-center justify-between gap-4 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#2563EB]"
                >
                  <div className="min-w-0 space-y-1">
                    <span className="inline-block text-[10px] font-brand font-black uppercase tracking-wider text-blue-700">
                      {item.category}
                    </span>
                    <h3 className="font-brand font-black text-sm sm:text-base text-[#1E293B] leading-snug">
                      {item.q}
                    </h3>
                  </div>
                  <span
                    className={`w-8 h-8 rounded-xl border flex items-center justify-center shrink-0 transition-all ${
                      isOpen
                        ? 'bg-blue-600 border-blue-700 text-white rotate-180'
                        : 'bg-slate-50 border-slate-200 text-slate-600'
                    }`}
                    aria-hidden="true"
                  >
                    <CaretDown weight="bold" className="w-4 h-4" />
                  </span>
                </button>

                {isOpen && (
                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={triggerId}
                    className="px-5 sm:px-6 pb-5 pt-0.5 border-t border-blue-100/80"
                  >
                    <p className="pt-3 text-xs sm:text-sm font-medium text-[#475569] leading-relaxed">
                      {item.a}
                    </p>
                  </div>
                )}
              </div>
            )
          })}
        </div>

        <div className="mt-7 text-center">
          <Link
            to="/pricing"
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-brand font-black text-[#2563EB] hover:text-[#1D4ED8] transition-colors"
          >
            <span>Lihat tabel perbandingan lengkap di halaman Paket &amp; Harga</span>
            <ArrowRight weight="bold" className="w-4 h-4 shrink-0" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  )
}
