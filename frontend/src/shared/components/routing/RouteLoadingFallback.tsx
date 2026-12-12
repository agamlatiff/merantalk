import type { ReactNode } from 'react'
import { useLocation } from 'react-router-dom'
import { useIsInsideAppShell } from '@/shared/components/layout/AppShellContext'
import { Skeleton } from '@/shared/components/ui/Skeleton'

const DesktopRailSkeleton = () => (
  <div className="hidden md:flex w-[76px] shrink-0 border-r-2 border-slate-200/80 bg-white py-5 flex-col items-center gap-4">
    <Skeleton tone="blue" className="w-10 h-10 rounded-2xl" />
    <div className="w-8 h-px bg-slate-200/80 my-1" />
    {[0, 1, 2, 3, 4, 5].map((i) => (
      <Skeleton
        key={i}
        tone={i === 0 ? 'blue' : 'soft'}
        className="w-10 h-10 rounded-xl"
      />
    ))}
  </div>
)

const AppTopBarSkeleton = () => (
  <div className="h-12 flex items-center justify-between gap-3">
    <div className="flex items-center gap-2.5 min-w-0">
      <Skeleton tone="soft" className="h-8 w-36 rounded-2xl border border-slate-200/80" />
      <Skeleton tone="soft" className="h-4 w-36 rounded-md hidden sm:block" />
    </div>
    <div className="flex items-center gap-2 shrink-0">
      <Skeleton tone="amber" variant="pill" className="h-8 w-20" />
      <Skeleton tone="blue" variant="pill" className="h-8 w-20 hidden sm:block" />
      <Skeleton tone="soft" className="h-9 w-28 rounded-2xl border border-slate-200/80 hidden sm:block" />
    </div>
  </div>
)

const FilterToolbarSkeleton = ({ optionCount = 5 }: { optionCount?: number }) => (
  <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
    <div className="flex flex-wrap items-center gap-2.5">
      <div className="inline-flex items-center gap-1.5 p-1 rounded-2xl bg-slate-100/90 border border-slate-200/80">
        {Array.from({ length: optionCount }).map((_, idx) => (
          <Skeleton
            key={idx}
            tone={idx === 0 ? 'blue' : 'soft'}
            className="h-7 w-12 rounded-xl"
          />
        ))}
      </div>
      <Skeleton tone="soft" className="h-9 w-40 rounded-xl border border-slate-200/80" />
    </div>
    <Skeleton tone="soft" className="h-9 w-full lg:w-64 rounded-xl border border-slate-200/80" />
  </div>
)

const AppPageFrameSkeleton = ({
  label,
  maxWidthClass = 'max-w-6xl',
  children,
}: {
  label: string
  maxWidthClass?: string
  children: ReactNode
}) => {
  const isInsideShell = useIsInsideAppShell()
  return (
    <div
      role="status"
      aria-live="polite"
      aria-label={label}
      className="min-h-screen bg-[#FAFAF9] flex w-full"
    >
      {!isInsideShell && <DesktopRailSkeleton />}
      <div className={`flex-1 min-w-0 ${maxWidthClass} w-full mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-5 space-y-5`}>
        <AppTopBarSkeleton />
        {children}
      </div>
    </div>
  )
}

const LandingSkeletonFallback = () => (
  <div
    role="status"
    aria-live="polite"
    aria-label="Memuat halaman utama Merantalk"
    className="min-h-screen w-full max-w-full overflow-x-clip bg-white flex flex-col"
  >
    <div className="min-h-[41px] w-full bg-[#FAFAFA] border-b border-black/10 px-4 py-2 flex items-center justify-center">
      <Skeleton tone="soft" className="h-3.5 w-64 sm:w-96 rounded-md" />
    </div>

    <div className="h-16 border-b border-black/10 bg-white/95">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 h-full flex items-center justify-between gap-4">
        <Skeleton tone="blue" className="h-8 w-28 sm:w-32 rounded-xl shrink-0" />
        <div className="hidden md:flex items-center gap-7">
          {[0, 1, 2, 3, 4].map((i) => (
            <Skeleton key={i} tone="soft" className="h-4 w-16 rounded-md" />
          ))}
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <Skeleton tone="soft" className="hidden md:block h-10 w-24 rounded-[14px] border border-slate-200/80" />
          <Skeleton tone="blue" className="h-9 md:h-10 w-20 md:w-32 rounded-[12px] md:rounded-[14px]" />
        </div>
      </div>
    </div>

    <main className="flex-1 bg-white pt-8 pb-12 sm:pt-14 sm:pb-20 px-4 sm:px-6">
      <div className="max-w-[1140px] mx-auto text-center">
        <div className="space-y-3 max-w-4xl mx-auto flex flex-col items-center">
          <Skeleton className="h-9 sm:h-12 lg:h-14 w-11/12 sm:w-4/5 rounded-2xl" />
          <Skeleton className="h-9 sm:h-12 lg:h-14 w-3/4 sm:w-3/5 rounded-2xl" />
        </div>
        <div className="mt-5 space-y-2 max-w-2xl mx-auto flex flex-col items-center">
          <Skeleton tone="soft" className="h-5 sm:h-6 w-5/6 rounded-lg" />
          <Skeleton tone="blue" className="h-5 sm:h-6 w-2/3 rounded-lg" />
        </div>
        <Skeleton className="mt-8 sm:mt-11 h-5 w-56 mx-auto rounded-lg" />
        <div className="mt-4 sm:mt-5 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4 max-w-[920px] mx-auto">
          {[0, 1, 2, 3, 4].map((idx) => (
            <div
              key={idx}
              className={`min-h-[124px] sm:min-h-[168px] rounded-[20px] sm:rounded-[24px] border-2 p-3 sm:p-4 flex flex-col items-center justify-between gap-2 ${
                idx === 4 ? 'col-span-2 sm:col-span-1' : ''
              } ${idx === 0 ? 'border-[#2563EB] bg-blue-50/35' : 'border-slate-200/90 bg-white'}`}
            >
              <Skeleton
                tone={idx === 0 ? 'blue' : 'soft'}
                variant="circle"
                className="w-11 h-11 sm:w-14 sm:h-14 border border-slate-200/80"
              />
              <Skeleton className="h-4.5 w-24 rounded-md" />
              <Skeleton tone="soft" variant="pill" className="h-3.5 w-20" />
            </div>
          ))}
        </div>
      </div>
    </main>
  </div>
)

const AuthSkeletonFallback = () => (
  <div
    role="status"
    aria-live="polite"
    aria-label="Memuat halaman autentikasi"
    className="min-h-screen bg-[#FAFAF9] flex flex-col items-center justify-center px-4 py-10"
  >
    <div className="w-full max-w-md rounded-3xl border-2 border-slate-200/90 bg-white p-6 sm:p-8 shadow-[0_6px_0_0_#E2E8F0] space-y-5">
      <div className="flex flex-col items-center gap-3">
        <Skeleton tone="blue" className="h-9 w-32 rounded-xl" />
        <Skeleton className="h-7 w-48 rounded-lg" />
        <Skeleton tone="soft" className="h-4 w-64 max-w-full rounded-md" />
      </div>
      <Skeleton tone="soft" className="h-11 w-full rounded-2xl border border-slate-200/80" />
      <div className="space-y-3 pt-1">
        <Skeleton tone="soft" className="h-11 w-full rounded-2xl" />
        <Skeleton tone="soft" className="h-11 w-full rounded-2xl" />
      </div>
      <Skeleton tone="blue" className="h-12 w-full rounded-2xl" />
    </div>
  </div>
)

const FullscreenSessionSkeletonFallback = () => (
  <div
    role="status"
    aria-live="polite"
    aria-label="Menyiapkan sesi latihan"
    className="min-h-screen bg-[#FAFAF9] flex flex-col"
  >
    <header className="h-16 bg-white border-b-2 border-slate-200 px-4 sm:px-6 flex items-center justify-between gap-4">
      <Skeleton tone="soft" className="w-10 h-10 rounded-xl shrink-0" />
      <div className="flex-1 max-w-2xl flex items-center gap-3">
        <Skeleton tone="blue" variant="pill" className="flex-1 h-4" />
        <Skeleton tone="soft" variant="pill" className="w-12 h-4" />
      </div>
      <Skeleton tone="amber" variant="pill" className="w-20 h-7 hidden sm:block shrink-0" />
    </header>
    <main className="flex-1 flex flex-col justify-center max-w-2xl w-full mx-auto px-4 sm:px-6 py-8 gap-5">
      <Skeleton tone="blue" variant="pill" className="h-6 w-32" />
      <Skeleton className="h-8 w-4/5 rounded-xl" />
      <div className="space-y-3 pt-2">
        {[0, 1, 2, 3].map((idx) => (
          <div
            key={idx}
            className="h-14 rounded-2xl bg-white border-2 border-slate-200/90 shadow-[0_3px_0_0_#E2E8F0] px-4 flex items-center gap-3"
          >
            <Skeleton tone="soft" className="w-7 h-7 rounded-lg shrink-0" />
            <Skeleton className="h-4 flex-1 max-w-[240px] rounded-md" />
          </div>
        ))}
      </div>
    </main>
  </div>
)

const FlashcardsRouteSkeletonFallback = () => (
  <AppPageFrameSkeleton label="Memuat halaman flashcard">
    {/* Compact Single Action Header */}
    <div className="rounded-2xl border border-slate-200/90 bg-white px-5 py-4 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
      <div className="flex items-center gap-3.5 flex-1">
        <Skeleton tone="blue" className="w-11 h-11 rounded-2xl shrink-0" />
        <div className="space-y-1.5 flex-1">
          <Skeleton className="h-6 w-52 rounded-lg" />
          <Skeleton tone="soft" className="h-4 w-80 max-w-full rounded-md" />
        </div>
      </div>
      <Skeleton tone="amber" className="h-11 w-full sm:w-64 rounded-2xl shrink-0" />
    </div>

    {/* Underline Tabs */}
    <div className="flex items-center justify-between border-b border-slate-200 pb-2.5">
      <div className="flex items-center gap-6">
        <Skeleton tone="blue" className="h-5 w-28 rounded-md" />
        <Skeleton tone="soft" className="h-5 w-32 rounded-md" />
      </div>
      <Skeleton tone="soft" className="h-4 w-16 rounded-md" />
    </div>

    <FilterToolbarSkeleton optionCount={6} />

    {/* 6 Collectible Deck Skeletons */}
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
      {Array.from({ length: 6 }).map((_, idx) => (
        <div
          key={idx}
          className="rounded-3xl bg-white border-2 border-slate-200/90 p-5 flex flex-col gap-4 overflow-hidden"
        >
          <div className="-mx-5 -mt-5 px-5 pt-4 pb-2.5 border-b border-slate-100 bg-slate-50/70 flex items-center justify-center gap-2">
            <Skeleton tone="soft" className="w-14 h-16 rounded-xl -rotate-6" />
            <Skeleton tone="blue" className="w-16 h-18 rounded-xl z-10" />
            <Skeleton tone="soft" className="w-14 h-16 rounded-xl rotate-6" />
          </div>
          <div className="flex items-start gap-3">
            <Skeleton tone="blue" className="w-11 h-11 rounded-2xl shrink-0" />
            <div className="flex-1 space-y-2">
              <Skeleton tone="soft" className="h-3.5 w-20 rounded-md" />
              <Skeleton className="h-5 w-4/5 rounded-lg" />
            </div>
          </div>
          <Skeleton tone="soft" variant="pill" className="h-1.5 w-full" />
        </div>
      ))}
    </div>
  </AppPageFrameSkeleton>
)

const GrammarRouteSkeletonFallback = () => (
  <AppPageFrameSkeleton label="Memuat panduan grammar">
    <div className="rounded-2xl border border-slate-200/90 bg-white px-4 py-3.5 sm:px-5 sm:py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3.5">
      <div className="flex items-center gap-3.5 flex-1">
        <Skeleton tone="blue" className="w-10 h-10 rounded-xl shrink-0" />
        <div className="space-y-1.5 flex-1">
          <Skeleton className="h-5 w-44 rounded-lg" />
          <Skeleton tone="soft" className="h-3.5 w-80 max-w-full rounded-md" />
        </div>
      </div>
      <Skeleton tone="emerald" className="h-8 w-36 rounded-xl shrink-0" />
    </div>

    <FilterToolbarSkeleton optionCount={6} />

    <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
      {[0, 1, 2, 3].map((idx) => (
        <div
          key={idx}
          className="rounded-2xl border border-slate-200/90 bg-white overflow-hidden flex"
        >
          <Skeleton tone="blue" className="w-1.5 shrink-0 rounded-none" />
          <div className="flex-1 p-4 sm:p-5 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-1.5">
                <Skeleton className="h-4.5 w-10 rounded-md" />
                <Skeleton tone="soft" className="h-4.5 w-28 rounded-md" />
              </div>
              <Skeleton className="h-3.5 w-7 rounded-md" />
            </div>
            <Skeleton className="h-5 w-3/4 rounded-md" />
            <div className="rounded-xl bg-[#FAFAF9] border border-slate-200/80 px-3 py-2 space-y-1.5">
              <Skeleton className="h-3.5 w-5/6 rounded-md" />
              <Skeleton tone="blue" className="h-3 w-1/2 rounded-md" />
            </div>
            <Skeleton tone="soft" className="h-3.5 w-full rounded-md" />
          </div>
        </div>
      ))}
    </div>
  </AppPageFrameSkeleton>
)

const GrammarDetailRouteSkeletonFallback = () => (
  <AppPageFrameSkeleton label="Memuat detail tata bahasa">
    <header className="space-y-2.5 pt-1">
      <div className="flex items-center justify-between gap-2.5">
        <div className="flex items-center gap-2">
          <Skeleton tone="blue" className="h-5 w-16 rounded-md" />
          <Skeleton tone="soft" className="h-4 w-28 rounded-md" />
        </div>
        <Skeleton className="h-8 w-44 rounded-xl border border-slate-200/80" />
      </div>
      <Skeleton className="h-8 w-80 max-w-full rounded-xl" />
      <Skeleton tone="soft" className="h-4 w-2/3 rounded-md" />
    </header>

    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
      <div className="lg:col-span-7 space-y-4">
        <div className="rounded-2xl border border-slate-200/90 bg-white p-4 sm:p-5 space-y-3">
          <Skeleton tone="blue" className="h-3.5 w-32 rounded-md" />
          <div className="flex flex-wrap gap-2">
            <Skeleton tone="blue" className="h-12 w-24 rounded-xl" />
            <Skeleton tone="emerald" className="h-12 w-28 rounded-xl" />
            <Skeleton tone="amber" className="h-12 w-24 rounded-xl" />
          </div>
        </div>
        <div className="rounded-2xl border border-slate-200/90 bg-white p-4 sm:p-5 space-y-3">
          <Skeleton className="h-4.5 w-44 rounded-md" />
          <Skeleton tone="soft" className="h-28 w-full rounded-xl" />
          <Skeleton tone="soft" className="h-24 w-full rounded-xl" />
        </div>
      </div>

      <div className="lg:col-span-5 space-y-4">
        <div className="rounded-2xl border border-slate-200/90 bg-white p-4 sm:p-5 space-y-3">
          <Skeleton tone="blue" className="h-4 w-36 rounded-md" />
          <Skeleton tone="soft" className="h-20 w-full rounded-xl" />
          <div className="flex flex-wrap gap-1.5">
            <Skeleton tone="blue" className="h-9 w-24 rounded-xl" />
            <Skeleton tone="soft" className="h-9 w-24 rounded-xl" />
          </div>
        </div>
        <div className="rounded-2xl border border-slate-200/90 bg-white p-4 sm:p-5 space-y-3">
          <Skeleton tone="soft" className="h-4 w-32 rounded-md" />
          <Skeleton tone="soft" className="h-36 w-full rounded-xl" />
        </div>
      </div>
    </div>
  </AppPageFrameSkeleton>
)

const LeaderboardRouteSkeletonFallback = () => (
  <AppPageFrameSkeleton label="Memuat papan peringkat">
    <div className="rounded-3xl border border-slate-200/90 bg-white p-5 sm:p-6 space-y-4">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="space-y-2.5 flex-1">
          <Skeleton tone="amber" variant="pill" className="h-5 w-44" />
          <Skeleton className="h-7 w-52 rounded-lg" />
          <Skeleton tone="soft" className="h-4 w-80 max-w-full rounded-md" />
        </div>
        <Skeleton tone="blue" className="h-16 w-48 rounded-2xl shrink-0" />
      </div>
      <Skeleton tone="soft" className="h-12 w-full rounded-2xl" />
    </div>
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
      {[0, 1, 2, 3].map((idx) => (
        <Skeleton key={idx} tone={idx === 1 ? 'blue' : 'soft'} className="h-24 rounded-2xl border border-slate-200/80" />
      ))}
    </div>
    <div className="rounded-3xl border border-slate-200/90 bg-white p-4 space-y-2.5">
      {Array.from({ length: 4 }).map((_, idx) => (
        <Skeleton key={idx} tone="soft" className="h-14 w-full rounded-2xl" />
      ))}
    </div>
  </AppPageFrameSkeleton>
)

const QuestsRouteSkeletonFallback = () => (
  <AppPageFrameSkeleton label="Memuat misi dan lencana">
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
      <div className="lg:col-span-8 space-y-4">
        <div className="rounded-2xl border border-slate-200/90 bg-white p-4 sm:p-5 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 flex-1">
            <Skeleton tone="amber" className="w-11 h-11 rounded-2xl shrink-0" />
            <div className="space-y-1.5 flex-1">
              <Skeleton className="h-5 w-48 rounded-lg" />
              <Skeleton tone="soft" className="h-3.5 w-72 max-w-full rounded-md" />
            </div>
          </div>
          <Skeleton tone="amber" className="h-8 w-32 rounded-xl shrink-0" />
        </div>
        <div className="rounded-2xl border border-amber-200/80 bg-white p-4 space-y-3">
          <Skeleton tone="amber" variant="pill" className="h-2.5 w-full" />
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
            {[0, 1, 2].map((idx) => (
              <Skeleton key={idx} tone="soft" className="h-20 rounded-2xl" />
            ))}
          </div>
        </div>
        {[0, 1].map((idx) => (
          <Skeleton key={idx} tone="soft" className="h-24 rounded-2xl border border-slate-200/80" />
        ))}
      </div>
      <div className="lg:col-span-4 space-y-4">
        <Skeleton tone="amber" className="h-64 rounded-2xl border border-amber-200/80" />
        <Skeleton tone="soft" className="h-36 rounded-2xl border border-slate-200/80" />
      </div>
    </div>
  </AppPageFrameSkeleton>
)

const PricingRouteSkeletonFallback = () => (
  <AppPageFrameSkeleton label="Memuat paket langganan" maxWidthClass="max-w-6xl">
    <div className="text-center space-y-3 py-2 flex flex-col items-center">
      <Skeleton tone="amber" variant="pill" className="h-6 w-52" />
      <Skeleton className="h-9 w-80 max-w-full rounded-xl" />
      <Skeleton tone="soft" className="h-4 w-96 max-w-full rounded-md" />
    </div>
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {[0, 1, 2].map((idx) => (
        <Skeleton
          key={idx}
          tone={idx === 2 ? 'blue' : 'soft'}
          className="h-96 rounded-3xl border border-slate-200/80"
        />
      ))}
    </div>
  </AppPageFrameSkeleton>
)

const StudioRouteSkeletonFallback = ({ modeCount = 3 }: { modeCount?: 3 | 4 }) => (
  <AppPageFrameSkeleton label="Memuat studio huruf dan aksara">
    <div className="rounded-3xl border-2 border-slate-200/80 bg-white p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
      <div className="space-y-2 flex-1 min-w-0">
        <Skeleton tone="amber" variant="pill" className="h-5 w-48" />
        <Skeleton className="h-7 w-72 max-w-full rounded-xl" />
        <Skeleton tone="soft" className="h-4 w-96 max-w-full rounded-md" />
      </div>
      <div className="flex flex-wrap items-center gap-3 shrink-0">
        <Skeleton tone="emerald" className="h-14 w-52 rounded-2xl" />
        <Skeleton tone="emerald" className="h-11 w-40 rounded-2xl" />
      </div>
    </div>

    <div
      className={
        modeCount === 4
          ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5'
          : 'grid grid-cols-1 sm:grid-cols-3 gap-3.5'
      }
    >
      {Array.from({ length: modeCount }).map((_, idx) => (
        <div
          key={idx}
          className="rounded-2xl border-2 border-slate-200/80 bg-white p-3.5 flex items-center gap-3"
        >
          <Skeleton tone={idx === 0 ? 'blue' : 'soft'} className="w-12 h-12 rounded-2xl shrink-0" />
          <div className="flex-1 space-y-2">
            <Skeleton className="h-4 w-3/4 rounded-md" />
            <Skeleton tone="soft" className="h-3 w-full rounded-md" />
          </div>
        </div>
      ))}
    </div>

    <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
      <div className="xl:col-span-7 rounded-3xl border-2 border-slate-200/80 bg-white p-5 space-y-4">
        <div className="flex gap-2">
          <Skeleton tone="soft" className="h-10 flex-1 rounded-xl" />
          <Skeleton tone="soft" className="h-10 w-24 rounded-xl" />
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
          {Array.from({ length: 9 }).map((_, idx) => (
            <Skeleton key={idx} tone="soft" className="h-28 rounded-2xl" />
          ))}
        </div>
      </div>
      <div className="xl:col-span-5 rounded-3xl border-2 border-slate-200/90 bg-white p-5 space-y-4">
        <div className="flex items-center gap-3.5">
          <Skeleton tone="blue" className="w-16 h-16 rounded-2xl shrink-0" />
          <div className="space-y-2 flex-1">
            <Skeleton tone="blue" className="h-3.5 w-24 rounded-md" />
            <Skeleton className="h-6 w-36 rounded-lg" />
          </div>
        </div>
        <Skeleton tone="soft" className="h-52 w-full rounded-2xl" />
      </div>
    </div>
  </AppPageFrameSkeleton>
)

const CurriculumRouteSkeletonFallback = () => {
  const isInsideShell = useIsInsideAppShell()
  return (
    <div
      role="status"
      aria-live="polite"
      aria-label="Memuat peta kurikulum"
      className="min-h-screen w-full overflow-x-clip bg-[#FAFAF9] flex"
    >
      {!isInsideShell && <DesktopRailSkeleton />}

      <div className="flex-1 min-w-0 flex flex-col xl:flex-row pb-20 md:pb-8 xl:pb-0">
        <main className="flex-1 min-w-0 px-3.5 sm:px-8 py-4 sm:py-5 pb-12 space-y-4 sm:space-y-5">
          <AppTopBarSkeleton />

          <div className="w-full bg-white rounded-3xl border-2 border-slate-200/90 shadow-sm p-4 sm:p-6 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <Skeleton tone="blue" className="w-9 h-9 rounded-xl shrink-0" />
                <div className="space-y-1.5">
                  <Skeleton className="h-4 w-28 rounded-md" />
                  <Skeleton tone="soft" className="h-3 w-36 rounded-md" />
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Skeleton tone="soft" className="h-9 w-44 rounded-xl border border-slate-200/80" />
                <Skeleton tone="blue" className="h-9 w-28 rounded-xl" />
              </div>
            </div>

            <div className="space-y-8 py-2">
              {[1, 2].map((skeletonIdx) => (
                <div key={skeletonIdx} className="space-y-6">
                  <Skeleton
                    tone={skeletonIdx === 1 ? 'blue' : 'soft'}
                    className="h-24 w-full rounded-3xl"
                  />
                  <div className="flex flex-col items-center gap-6">
                    <Skeleton tone="blue" variant="circle" className="w-18 h-18" />
                    <Skeleton variant="circle" className="w-18 h-18 translate-x-8" />
                    <Skeleton variant="circle" className="w-18 h-18 -translate-x-8" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </main>

        <aside className="hidden xl:flex flex-col w-[354px] shrink-0 border-l border-slate-200/80 bg-white p-4 space-y-4 sticky top-0 h-screen overflow-hidden self-start">
          <Skeleton className="h-5 w-32 rounded-md" />
          <div className="grid grid-cols-7 gap-1.5">
            {Array.from({ length: 7 }).map((_, idx) => (
              <Skeleton key={idx} tone={idx < 5 ? 'amber' : 'soft'} variant="circle" className="w-8 h-8 mx-auto" />
            ))}
          </div>
          <Skeleton tone="soft" className="h-40 w-full rounded-2xl" />
          <Skeleton tone="soft" className="h-40 w-full rounded-2xl" />
        </aside>
      </div>
    </div>
  )
}

/**
 * Route-aware Suspense fallback matching each destination page layout cleanly
 * without flashing generic "Memuat halaman..." cards or hiding live navigation rails.
 */
export const RouteLoadingFallback = () => {
  const { pathname } = useLocation()

  if (pathname === '/' || pathname === '/welcome') {
    return <LandingSkeletonFallback />
  }

  if (pathname === '/login' || pathname === '/register') {
    return <AuthSkeletonFallback />
  }

  if (/^\/(learn|review|mistakes|exam|onboarding)(\/|$)/.test(pathname)) {
    return <FullscreenSessionSkeletonFallback />
  }

  if (/^\/(alfabet\/zh|pinyin)(\/|$)/.test(pathname)) {
    return <StudioRouteSkeletonFallback modeCount={4} />
  }

  if (/^\/(kana|alfabet)(\/|$)/.test(pathname)) {
    return <StudioRouteSkeletonFallback modeCount={3} />
  }

  if (/^\/curriculum(\/|$)/.test(pathname)) {
    return <CurriculumRouteSkeletonFallback />
  }

  if (/^\/flashcards?(\/|$)/.test(pathname)) {
    return <FlashcardsRouteSkeletonFallback />
  }

  if (/^\/grammar\/[^/]+/.test(pathname)) {
    return <GrammarDetailRouteSkeletonFallback />
  }

  if (/^\/grammar(\/|$)/.test(pathname)) {
    return <GrammarRouteSkeletonFallback />
  }

  if (/^\/leaderboard(\/|$)/.test(pathname)) {
    return <LeaderboardRouteSkeletonFallback />
  }

  if (/^\/quests(\/|$)/.test(pathname)) {
    return <QuestsRouteSkeletonFallback />
  }

  if (/^\/pricing(\/|$)/.test(pathname)) {
    return <PricingRouteSkeletonFallback />
  }

  return <CurriculumRouteSkeletonFallback />
}
