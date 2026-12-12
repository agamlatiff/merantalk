import { useLocation } from 'react-router-dom'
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
  <div className="h-14 rounded-2xl border-2 border-slate-200/80 bg-white px-4 flex items-center justify-between gap-3">
    <div className="flex items-center gap-2.5 min-w-0">
      <Skeleton tone="soft" className="h-6 w-24 rounded-lg" />
      <Skeleton tone="soft" className="h-4 w-32 rounded-md hidden sm:block" />
    </div>
    <div className="flex items-center gap-2">
      <Skeleton tone="blue" variant="pill" className="h-8 w-28" />
      <Skeleton tone="amber" variant="pill" className="h-8 w-20 hidden sm:block" />
    </div>
  </div>
)

const LandingSkeletonFallback = () => (
  <div
    role="status"
    aria-live="polite"
    aria-label="Memuat halaman utama Merantalk"
    className="min-h-screen w-full max-w-full overflow-x-clip bg-white flex flex-col"
  >
    {/* Hello Bar Strip */}
    <div className="min-h-[41px] w-full bg-[#FAFAFA] border-b border-black/10 px-4 py-2 flex items-center justify-center">
      <Skeleton tone="soft" className="h-3.5 w-64 sm:w-96 rounded-md" />
    </div>

    {/* Sticky Landing Navbar */}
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

    {/* Centered Editorial Landing Hero */}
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

        {/* 5 Language Selector Cards */}
        <div className="mt-4 sm:mt-5 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4 max-w-[920px] mx-auto">
          {[0, 1, 2, 3, 4].map((idx) => (
            <div
              key={idx}
              className={`min-h-[124px] sm:min-h-[168px] rounded-[20px] sm:rounded-[24px] border-2 p-3 sm:p-4 flex flex-col items-center justify-between gap-2 shadow-[0_6px_0_0_rgba(45,64,150,0.06)] ${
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

        {/* Hero Primary CTA & Audio Preview Pill */}
        <div className="mt-7 sm:mt-8 flex flex-col items-center gap-3.5 max-w-2xl mx-auto">
          <Skeleton tone="blue" variant="pill" className="h-13 sm:h-14 w-full sm:w-72" />
          <Skeleton tone="soft" variant="pill" className="h-10 w-64 sm:w-80 border border-slate-200/80" />
        </div>

        {/* Verifiable Trust Strip */}
        <div className="mt-5 sm:mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
          {[0, 1, 2].map((idx) => (
            <Skeleton key={idx} tone="emerald" variant="pill" className="h-4 w-36" />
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
    <footer className="border-t-2 border-slate-200 bg-white px-4 sm:px-6 py-4">
      <div className="max-w-3xl mx-auto flex items-center justify-between gap-4">
        <Skeleton tone="soft" className="h-4 w-44 hidden sm:block rounded-md" />
        <Skeleton tone="blue" className="h-12 w-full sm:w-48 rounded-2xl" />
      </div>
    </footer>
  </div>
)

const StudioRouteSkeletonFallback = () => (
  <div
    role="status"
    aria-live="polite"
    aria-label="Memuat studio huruf dan aksara"
    className="min-h-screen bg-[#FAFAF9] flex"
  >
    <DesktopRailSkeleton />
    <div className="flex-1 min-w-0 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-5 space-y-5">
      <AppTopBarSkeleton />

      {/* Studio Header Card */}
      <div className="rounded-3xl border-2 border-slate-200/80 bg-white p-5 sm:p-6 shadow-[0_4px_0_0_#E2E8F0] flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-2 flex-1 min-w-0">
          <Skeleton tone="amber" variant="pill" className="h-5 w-48" />
          <Skeleton className="h-7 w-72 max-w-full rounded-xl" />
          <Skeleton tone="soft" className="h-4 w-full max-w-xl rounded-md" />
        </div>
        <div className="flex flex-col sm:flex-row md:flex-col gap-2 shrink-0">
          <Skeleton tone="emerald" className="h-10 w-44 rounded-2xl" />
          <Skeleton tone="soft" className="h-9 w-44 rounded-2xl" />
        </div>
      </div>

      {/* Category Tabs Row */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {[0, 1, 2, 3].map((idx) => (
          <div
            key={idx}
            className={`rounded-2xl border-2 p-3.5 space-y-2 ${
              idx === 0 ? 'border-blue-300 bg-blue-50/40' : 'border-slate-200/80 bg-white'
            }`}
          >
            <div className="flex items-center justify-between gap-2">
              <Skeleton className="h-4 w-24 rounded-md" />
              <Skeleton tone={idx === 0 ? 'blue' : 'soft'} variant="pill" className="h-4 w-14" />
            </div>
            <Skeleton tone="soft" className="h-3 w-full rounded-md" />
          </div>
        ))}
      </div>

      {/* 2-Column Studio Grid + Detail Panel */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
        <div className="xl:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-3">
          {Array.from({ length: 9 }).map((_, idx) => (
            <div
              key={idx}
              className="rounded-2xl border-2 border-slate-200/80 bg-white p-4 space-y-2"
            >
              <div className="flex items-start justify-between gap-2">
                <Skeleton tone={idx === 0 ? 'blue' : 'default'} className="h-8 w-12 rounded-lg" />
                <Skeleton tone="soft" variant="circle" className="w-6 h-6" />
              </div>
              <Skeleton className="h-3.5 w-20 rounded-md" />
              <Skeleton tone="soft" className="h-3 w-16 rounded-md" />
            </div>
          ))}
        </div>
        <div className="xl:col-span-5 rounded-3xl border-2 border-slate-200/90 bg-white p-5 sm:p-6 space-y-4">
          <div className="flex items-center gap-4">
            <Skeleton tone="blue" className="w-16 h-16 rounded-2xl shrink-0" />
            <div className="space-y-2 flex-1">
              <Skeleton tone="blue" className="h-3 w-24 rounded-md" />
              <Skeleton className="h-6 w-32 rounded-lg" />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-2.5">
            <Skeleton tone="blue" className="h-10 rounded-xl" />
            <Skeleton tone="soft" className="h-10 rounded-xl" />
          </div>
          <Skeleton tone="soft" className="h-24 w-full rounded-2xl" />
          <Skeleton tone="amber" className="h-20 w-full rounded-2xl" />
        </div>
      </div>
    </div>
  </div>
)

const CurriculumRouteSkeletonFallback = () => (
  <div
    role="status"
    aria-live="polite"
    aria-label="Memuat peta kurikulum"
    className="min-h-screen w-full overflow-x-clip bg-[#FAFAF9] flex"
  >
    <DesktopRailSkeleton />

    <div className="flex-1 min-w-0 flex flex-col xl:flex-row pb-20 md:pb-8 xl:pb-0">
      <main className="flex-1 min-w-0 px-3.5 sm:px-8 py-4 sm:py-5 pb-12 space-y-4 sm:space-y-5">
        {/* Top Bar + Breadcrumb Utility Controls Skeleton */}
        <div className="flex flex-col gap-2.5 sm:gap-3 min-w-0 w-full">
          <div className="flex items-center justify-between gap-2 min-w-0 w-full">
            <div className="flex items-center gap-2.5 min-w-0">
              <Skeleton
                tone="soft"
                className="h-10 w-36 sm:w-44 rounded-2xl border border-slate-200/80"
              />
              <Skeleton
                tone="soft"
                variant="pill"
                className="hidden xl:block h-8 w-44 border border-slate-200/80"
              />
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <Skeleton tone="amber" variant="pill" className="h-9 w-20" />
              <Skeleton tone="blue" variant="pill" className="h-9 w-20 hidden sm:block" />
              <Skeleton
                tone="soft"
                className="h-10 w-10 sm:w-32 rounded-2xl border border-slate-200/80"
              />
            </div>
          </div>

          <div className="flex items-center justify-between gap-2.5 sm:gap-3 flex-wrap pt-0.5">
            <div className="flex items-center gap-1.5">
              <Skeleton tone="soft" className="h-4 w-18 rounded-md" />
              <Skeleton tone="soft" className="h-5 w-20 rounded-lg" />
            </div>
            <div className="flex items-center flex-wrap gap-1.5">
              <div className="flex items-center gap-0.5 bg-white/95 p-0.5 rounded-xl border border-slate-200/80">
                {[0, 1, 2, 3].map((idx) => (
                  <Skeleton
                    key={idx}
                    tone={idx === 0 ? 'blue' : 'soft'}
                    className="w-9 h-7 rounded-lg"
                  />
                ))}
              </div>
              <Skeleton tone="emerald" className="h-8 w-8 rounded-xl" />
            </div>
          </div>
        </div>

        {/* Map Canvas Skeleton mirroring CurriculumMapView */}
        <div className="w-full bg-white rounded-3xl border-2 border-slate-200/90 shadow-sm p-4 sm:p-6 space-y-6 sm:space-y-7 bg-[radial-gradient(#E2E8F0_1.2px,transparent_1.2px)] [background-size:24px_24px]">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3">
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
              <Skeleton tone="soft" className="h-9 w-16 rounded-xl hidden sm:block" />
            </div>
          </div>

          <div className="space-y-12 sm:space-y-16">
            {[1, 2].map((skeletonIdx) => (
              <div key={skeletonIdx} className="space-y-6 py-2">
                <div
                  className={`rounded-[24px] border-2 px-4 py-4 sm:px-6 sm:py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3.5 sm:gap-4 ${
                    skeletonIdx === 1
                      ? 'bg-blue-50/85 border-blue-200/75 shadow-[0_6px_0_0_rgba(147,197,253,0.45)]'
                      : 'bg-slate-100/85 border-slate-200/80 shadow-[0_6px_0_0_rgba(203,213,225,0.55)]'
                  }`}
                >
                  <div className="flex items-start gap-3.5 sm:gap-4 flex-1 min-w-0">
                    <Skeleton
                      tone={skeletonIdx === 1 ? 'blue' : 'soft'}
                      className="w-13 h-13 sm:w-14 sm:h-14 rounded-2xl shrink-0"
                    />
                    <div className="space-y-2 flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <Skeleton
                          tone={skeletonIdx === 1 ? 'blue' : 'soft'}
                          variant="pill"
                          className="h-5 w-16"
                        />
                        <Skeleton
                          tone={skeletonIdx === 1 ? 'amber' : 'soft'}
                          variant="pill"
                          className="h-5 w-18"
                        />
                      </div>
                      <Skeleton
                        tone={skeletonIdx === 1 ? 'blue' : 'soft'}
                        className="h-5 w-3/4 sm:w-1/2 rounded-lg"
                      />
                      <Skeleton tone="soft" className="h-3.5 w-11/12 sm:w-2/3 rounded-md" />
                    </div>
                  </div>
                  <div className="flex items-center justify-between sm:justify-end gap-3 shrink-0 pt-2.5 sm:pt-0 border-t border-slate-200/60 sm:border-t-0">
                    <div className="flex items-center gap-2.5">
                      <Skeleton
                        tone={skeletonIdx === 1 ? 'amber' : 'soft'}
                        className="w-11 h-11 rounded-full shrink-0"
                      />
                      <div className="space-y-1.5">
                        <Skeleton
                          tone={skeletonIdx === 1 ? 'blue' : 'soft'}
                          className="h-3.5 w-10 rounded-md"
                        />
                        <Skeleton tone="soft" className="h-2.5 w-14 rounded-md" />
                      </div>
                    </div>
                    {skeletonIdx === 1 && (
                      <Skeleton tone="blue" className="h-9 w-22 rounded-xl shrink-0" />
                    )}
                  </div>
                </div>

                <div className="relative flex flex-col items-center gap-7 py-3">
                  <div
                    aria-hidden="true"
                    className="absolute inset-y-8 w-0.5 border-l-2 border-dashed border-slate-200/80 pointer-events-none"
                  />
                  {skeletonIdx === 1 && (
                    <div className="relative flex flex-col items-center gap-1.5">
                      <Skeleton tone="blue" variant="pill" className="h-5 w-16" />
                      <Skeleton
                        tone="blue"
                        variant="circle"
                        className="w-18 h-18 border-4 border-white shadow-sm"
                      />
                      <Skeleton tone="soft" variant="pill" className="h-3.5 w-24" />
                    </div>
                  )}
                  <div className="relative flex flex-col items-center gap-1.5 translate-x-10">
                    <Skeleton
                      variant="circle"
                      className="w-18 h-18 border-4 border-white shadow-sm"
                    />
                    <Skeleton tone="soft" variant="pill" className="h-3.5 w-20" />
                  </div>
                  <div className="relative flex flex-col items-center gap-1.5 -translate-x-9">
                    <Skeleton
                      variant="circle"
                      className="w-18 h-18 border-4 border-white shadow-sm"
                    />
                    <Skeleton tone="soft" variant="pill" className="h-3.5 w-24" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>

      {/* Right Rail Skeleton mirroring AppRightSidebar */}
      <aside className="hidden xl:flex flex-col w-[354px] shrink-0 border-l border-slate-200/80 bg-white p-4 xl:px-4.5 xl:py-4 pb-8 space-y-4 sticky top-0 h-screen overflow-hidden self-start">
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <Skeleton className="h-4 w-28 rounded-md" />
            <Skeleton tone="amber" variant="pill" className="h-6 w-20" />
          </div>
          <div className="grid grid-cols-7 gap-1.5">
            {Array.from({ length: 7 }).map((_, idx) => (
              <Skeleton
                key={idx}
                tone={idx < 5 ? 'amber' : 'soft'}
                variant="circle"
                className="w-8 h-8 mx-auto"
              />
            ))}
          </div>
        </div>
        <div className="h-px bg-slate-100" />
        <div className="space-y-3">
          <Skeleton className="h-4 w-36 rounded-md" />
          {[0, 1, 2].map((idx) => (
            <div
              key={idx}
              className="rounded-2xl border border-slate-200/80 p-3 flex items-center justify-between gap-2.5"
            >
              <Skeleton tone="blue" className="w-8 h-8 rounded-xl shrink-0" />
              <div className="flex-1 space-y-1.5">
                <Skeleton className="h-3.5 w-28 rounded-md" />
                <Skeleton tone="soft" className="h-2.5 w-20 rounded-md" />
              </div>
              <Skeleton tone="blue" className="h-7 w-14 rounded-lg shrink-0" />
            </div>
          ))}
        </div>
        <div className="h-px bg-slate-100" />
        <div className="rounded-2xl border border-slate-200/80 p-4 space-y-3">
          <Skeleton tone="soft" className="h-4 w-32 rounded-md" />
          <Skeleton className="h-24 w-full rounded-2xl" />
        </div>
      </aside>
    </div>
  </div>
)

const AppShellSkeletonFallback = () => (
  <div
    role="status"
    aria-live="polite"
    aria-label="Memuat halaman"
    className="min-h-screen bg-[#FAFAF9] flex"
  >
    <DesktopRailSkeleton />

    <div className="flex-1 min-w-0 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-5 space-y-5">
      <AppTopBarSkeleton />

      <div className="inline-flex items-center gap-2.5 rounded-2xl border-2 border-blue-200 bg-[#EFF6FF] px-4 py-2 shadow-[0_3px_0_0_#DBEAFE]">
        <div className="w-4 h-4 rounded-full border-2 border-blue-300 border-t-[#2563EB] animate-spin shrink-0" />
        <span className="text-xs font-brand font-extrabold text-[#2563EB]">
          Memuat halaman...
        </span>
      </div>

      <div className="rounded-3xl border-2 border-slate-200/80 bg-white p-5 sm:p-6 shadow-[0_4px_0_0_#E2E8F0] space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-2 flex-1">
            <Skeleton tone="blue" variant="pill" className="h-5 w-28" />
            <Skeleton className="h-7 w-2/3 sm:w-1/2 rounded-xl" />
            <Skeleton tone="soft" className="h-4 w-5/6 rounded-md" />
          </div>
          <Skeleton tone="blue" variant="circle" className="w-20 h-20 hidden sm:block shrink-0" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 pt-2 border-t border-slate-100">
          {[0, 1, 2].map((idx) => (
            <div
              key={idx}
              className="rounded-2xl border border-slate-200/80 p-4 space-y-2.5"
            >
              <Skeleton tone={idx === 0 ? 'blue' : 'soft'} className="w-10 h-10 rounded-xl" />
              <Skeleton className="h-4 w-3/4 rounded-md" />
              <Skeleton tone="soft" className="h-3 w-full rounded-md" />
            </div>
          ))}
        </div>
      </div>
    </div>
  </div>
)

/**
 * Route-aware Suspense fallback so lazy-loaded chunks show a matching page silhouette
 * instead of flashing the internal app shell on public landing, auth, or session routes.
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

  if (/^\/(kana|alfabet|pinyin)(\/|$)/.test(pathname)) {
    return <StudioRouteSkeletonFallback />
  }

  if (/^\/curriculum(\/|$)/.test(pathname)) {
    return <CurriculumRouteSkeletonFallback />
  }

  return <AppShellSkeletonFallback />
}
