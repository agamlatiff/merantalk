import { Suspense } from 'react'
import { Outlet } from 'react-router-dom'
import { AppLeftSidebar } from '@/shared/components/layout/left-sidebar/AppLeftSidebar'
import { AppShellContext } from '@/shared/components/layout/AppShellContext'
import { RouteLoadingFallback } from '@/shared/components/routing/RouteLoadingFallback'

/**
 * Keeps the primary navigation rail/bottom bar mounted across internal route switches
 * so only the main workspace pane transitions cleanly during lazy chunk loading.
 */
export const PersistentAppShell = () => (
  <div className="min-h-screen w-full overflow-x-clip bg-[#FAFAF9] text-slate-900 font-sans flex">
    <AppLeftSidebar />
    <AppShellContext.Provider value={true}>
      <div className="flex-1 min-w-0 flex flex-col">
        <Suspense fallback={<RouteLoadingFallback />}>
          <Outlet />
        </Suspense>
      </div>
    </AppShellContext.Provider>
  </div>
)
