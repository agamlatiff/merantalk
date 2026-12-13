import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { DotsThree, LockSimple, X, type Icon as PhosphorIcon } from '@phosphor-icons/react'
import { triggerHaptic } from '@/shared/utils/haptics'

export interface MobileNavItem {
  label: string
  href: string
  icon: PhosphorIcon
  isActive: boolean
  hasBadge?: boolean
  requiresAuth?: boolean
  tourId?: string
}

interface MobileBottomNavProps {
  navItems: MobileNavItem[]
  isAuthenticated: boolean
  onNavClick: (e: React.MouseEvent<HTMLAnchorElement>, requiresAuth?: boolean) => void
  onPrefetch: (href: string) => void
}

const SECONDARY_HREFS = new Set(['/quests', '/leaderboard', '/pricing'])

/**
 * Mobile bottom navigation bar (`< md`) capped at 4–5 balanced touch slots plus a clean "Lainnya" drawer sheet.
 */
export const MobileBottomNav = ({
  navItems,
  isAuthenticated,
  onNavClick,
  onPrefetch,
}: MobileBottomNavProps) => {
  const [openRouteKey, setOpenRouteKey] = useState<string | null>(null)
  const location = useLocation()
  const currentRouteKey = `${location.pathname}${location.search}`
  const isMoreOpen = openRouteKey === currentRouteKey

  const primaryItems = navItems.filter((item) => !SECONDARY_HREFS.has(item.href))
  const secondaryItems = navItems.filter((item) => SECONDARY_HREFS.has(item.href))

  const hasMoreItems = secondaryItems.length > 0
  const isSecondaryActive = secondaryItems.some((item) => item.isActive)
  const hasSecondaryBadge = secondaryItems.some(
    (item) => item.hasBadge || (!isAuthenticated && item.requiresAuth)
  )

  useEffect(() => {
    if (!isMoreOpen) return
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpenRouteKey(null)
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isMoreOpen])

  const totalSlots = primaryItems.length + (hasMoreItems ? 1 : 0)
  const gridColsClass =
    totalSlots === 5
      ? 'grid-cols-5'
      : totalSlots === 4
        ? 'grid-cols-4'
        : totalSlots === 3
          ? 'grid-cols-3'
          : 'grid-cols-5'

  return (
    <>
      {isMoreOpen && (
        <div
          aria-hidden="true"
          onClick={() => setOpenRouteKey(null)}
          className="md:hidden fixed inset-0 z-30 bg-slate-900/25 backdrop-blur-[1px]"
        />
      )}

      {isMoreOpen && hasMoreItems && (
        <div
          role="dialog"
          aria-label="Menu navigasi lainnya"
          className="md:hidden fixed bottom-[76px] inset-x-3 z-40 rounded-3xl bg-white border-2 border-slate-200/90 shadow-[0_12px_32px_rgba(15,23,42,0.16)] p-3 space-y-2 animate-pop"
        >
          <div className="flex items-center justify-between px-2 pt-0.5 pb-1 border-b border-slate-100">
            <span className="text-[11px] font-brand font-black uppercase tracking-wider text-slate-400">
              Menu Lainnya
            </span>
            <button
              type="button"
              onClick={() => {
                triggerHaptic('tap')
                setOpenRouteKey(null)
              }}
              aria-label="Tutup menu lainnya"
              className="w-7 h-7 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-600 flex items-center justify-center transition-colors cursor-pointer"
            >
              <X weight="bold" className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-1 gap-1.5">
            {secondaryItems.map((item) => {
              const Icon = item.icon
              return (
                <Link
                  key={item.href}
                  to={item.href}
                  data-tour={item.tourId}
                  onTouchStart={() => onPrefetch(item.href)}
                  onClick={(e) => {
                    setOpenRouteKey(null)
                    onNavClick(e, item.requiresAuth)
                  }}
                  className={`flex items-center justify-between gap-3 px-3.5 min-h-[48px] rounded-2xl border transition-all ${
                    item.isActive
                      ? 'bg-blue-50/90 border-blue-200 text-blue-700 font-black'
                      : 'bg-white hover:bg-slate-50 border-slate-200/80 text-slate-700 font-bold'
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span
                      className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${
                        item.isActive ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-600'
                      }`}
                    >
                      <Icon weight={item.isActive ? 'fill' : 'duotone'} className="w-4.5 h-4.5" />
                    </span>
                    <span className="text-sm font-brand truncate">{item.label}</span>
                  </div>

                  <div className="flex items-center gap-1.5 shrink-0">
                    {item.hasBadge && (
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-amber-100 text-amber-800 text-[10px] font-brand font-black">
                        Aktif
                      </span>
                    )}
                    {!isAuthenticated && item.requiresAuth && (
                      <span className="w-6 h-6 rounded-full bg-slate-100 text-slate-500 flex items-center justify-center">
                        <LockSimple weight="bold" className="w-3.5 h-3.5" />
                      </span>
                    )}
                  </div>
                </Link>
              )
            })}
          </div>
        </div>
      )}

      <nav
        aria-label="Navigasi seluler"
        className={`md:hidden fixed bottom-0 inset-x-0 z-40 bg-white/95 backdrop-blur-md border-t-2 border-slate-200/90 px-2 pt-1.5 pb-[calc(0.5rem+env(safe-area-inset-bottom))] grid ${gridColsClass} items-center gap-1 shadow-[0_-4px_16px_rgba(15,23,42,0.06)]`}
      >
        {primaryItems.map((item) => {
          const Icon = item.icon
          return (
            <Link
              key={item.label}
              to={item.href}
              data-tour={item.tourId}
              aria-label={item.label}
              aria-current={item.isActive ? 'page' : undefined}
              onTouchStart={() => onPrefetch(item.href)}
              onClick={(e) => {
                setOpenRouteKey(null)
                onNavClick(e, item.requiresAuth)
              }}
              className={`relative flex flex-col items-center justify-center gap-1 min-h-[48px] px-1 py-1 rounded-2xl transition-all min-w-0 ${
                item.isActive
                  ? 'bg-blue-50/90 text-blue-600 font-black'
                  : 'text-slate-500 hover:text-slate-800 font-semibold'
              }`}
            >
              <Icon weight={item.isActive ? 'duotone' : 'bold'} className="w-5 h-5 shrink-0" />
              <span className="text-[11px] font-brand leading-none tracking-tight truncate max-w-full">
                {item.label}
              </span>
              {item.hasBadge && (
                <span className="absolute top-1.5 right-3 w-2 h-2 bg-amber-500 rounded-full ring-2 ring-white" />
              )}
              {!isAuthenticated && item.requiresAuth && (
                <span className="absolute top-1.5 right-3 w-2 h-2 rounded-full bg-slate-700 ring-2 ring-white" />
              )}
            </Link>
          )
        })}

        {hasMoreItems && (
          <button
            type="button"
            onClick={() => {
              triggerHaptic('tap')
              setOpenRouteKey((prev) => (prev === currentRouteKey ? null : currentRouteKey))
            }}
            aria-expanded={isMoreOpen}
            aria-label="Menu lainnya: Misi, Peringkat, dan Pro"
            className={`relative flex flex-col items-center justify-center gap-1 min-h-[48px] px-1 py-1 rounded-2xl transition-all cursor-pointer min-w-0 ${
              isMoreOpen || isSecondaryActive
                ? 'bg-blue-50/90 text-blue-600 font-black'
                : 'text-slate-500 hover:text-slate-800 font-semibold'
            }`}
          >
            <DotsThree weight="bold" className="w-5 h-5 shrink-0" />
            <span className="text-[11px] font-brand leading-none tracking-tight">Lainnya</span>
            {hasSecondaryBadge && (
              <span className="absolute top-1.5 right-3 w-2 h-2 bg-amber-500 rounded-full ring-2 ring-white" />
            )}
          </button>
        )}
      </nav>
    </>
  )
}
