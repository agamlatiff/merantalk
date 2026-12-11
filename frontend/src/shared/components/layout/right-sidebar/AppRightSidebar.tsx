import { createPortal } from 'react-dom'
import { Gift, Lightning, X } from '@phosphor-icons/react'
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from '@/components/ui/sheet'
import { triggerHaptic } from '@/shared/utils/haptics'
import { useAppRightSidebar } from '@/shared/hooks/layout/right-sidebar/useAppRightSidebar'
import { useMediaQuery } from '@/shared/hooks/useMediaQuery'
import { useAuthStore } from '@/features/auth/store/authStore'
import { StreakSection } from './StreakSection'
import { QuestsSection } from './QuestsSection'
import { SrsMistakeReviewCard } from './SrsMistakeReviewCard'
import { DailyLanguageCard } from './DailyLanguageCard'
import { GuestConversionSidebarCard } from './GuestConversionSidebarCard'

export interface AppRightSidebarProps {
  className?: string
  activeTrack?: string
  isMobileDrawerOpen?: boolean
  onCloseMobileDrawer?: () => void
}

/**
 * AppRightSidebar (SSOT)
 * Pure declarative right-rail gamification sidebar for CodeAbroad.
 * Powered 1:1 by useAppRightSidebar.
 */
export const AppRightSidebar = ({
  className = '',
  isMobileDrawerOpen = false,
  onCloseMobileDrawer,
}: AppRightSidebarProps) => {
  const isDesktopRail = useMediaQuery('(min-width: 1280px)')
  const isAuthenticated = useAuthStore((s) => Boolean(s.isAuthenticated && s.user))
  const {
    floatingRewards,
    claimingQuestId,
    isClaimingQuest,
    isClaimingChest,
    handleClaimDailyQuest,
    handleClaimChest,
    handleCloseMobileDrawer,
  } = useAppRightSidebar({ onCloseMobileDrawer })

  const sidebarContent = isAuthenticated ? (
    <>
      <div data-tour="right-streak-quests" className="space-y-3">
        {/* ── 1. 7-DAY STREAK CONSISTENCY TRACKER (1:1 Hook) ── */}
        <StreakSection />

        {/* ── SUBTLE SECTION DIVIDER ── */}
        <div className="h-[1px] bg-slate-100" />

        {/* ── 2. MISI & TARGET HARIAN (1:1 Hook) ── */}
        <QuestsSection
          onClaimDailyQuest={(questId, e) => handleClaimDailyQuest(questId, e)}
          onClaimChestReward={(e, onClaimed) => handleClaimChest(e, onClaimed)}
          isClaimingQuest={isClaimingQuest}
          claimingQuestId={claimingQuestId}
          isClaimingChest={isClaimingChest}
        />
      </div>

      {/* ── SUBTLE SECTION DIVIDER ── */}
      <div className="h-[1px] bg-slate-100" />

      {/* ── 3. ULASAN SOAL YANG PERNAH SALAH (/review) ── */}
      <SrsMistakeReviewCard />

      {/* ── SUBTLE SECTION DIVIDER ── */}
      <div className="h-[1px] bg-slate-100" />

      {/* ── 4. KOSAKATA KERJA HARIAN SESUAI DESTINASI (1:1 Hook) ── */}
      <div data-tour="right-daily-card">
        <DailyLanguageCard />
      </div>
    </>
  ) : (
    <GuestConversionSidebarCard />
  )

  return (
    <>
      {/* ── DESKTOP STICKY RIGHT RAIL (XL & UP — SINGLE ACTIVE MOUNT) ── */}
      {isDesktopRail && (
        <aside
          className={`w-[354px] shrink-0 border-l border-slate-200/80 bg-white p-4 xl:px-4.5 xl:py-4 pb-8 space-y-3 select-none sticky top-0 h-screen overflow-y-auto custom-scrollbar self-start ${className}`}
        >
          {sidebarContent}
        </aside>
      )}

      {/* ── MOBILE & TABLET SLIDE-OVER DRAWER (shadcn Sheet) ── */}
      {!isDesktopRail && (
        <Sheet
          open={isMobileDrawerOpen}
          onOpenChange={(open) => {
            if (!open) handleCloseMobileDrawer()
          }}
        >
          <SheetContent
            side="right"
            aria-describedby={undefined}
            className="w-full max-w-[360px] sm:max-w-[390px] p-0 border-l border-slate-200"
          >
            {/* Drawer Header */}
            <SheetHeader className="flex-row items-center justify-between px-4 py-3.5 border-b border-slate-200/90 bg-white shrink-0 space-y-0">
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-xl bg-orange-100/80 text-orange-600 flex items-center justify-center font-bold shrink-0">
                  <Gift weight="fill" className="w-4 h-4 text-orange-500" />
                </div>
                <div>
                  <SheetTitle className="font-brand font-black text-sm text-slate-900 leading-none">
                    {isAuthenticated ? 'Misi & Hadiah Harian' : 'Simpan Progres Belajarmu'}
                  </SheetTitle>
                  <SheetDescription className="text-[10px] text-slate-500 font-medium">
                    {isAuthenticated ? 'Streak, target XP & kosakata harian' : 'Mode Coba • Buat akun gratis'}
                  </SheetDescription>
                </div>
              </div>
              <button
                type="button"
                onClick={() => {
                  triggerHaptic('tap')
                  handleCloseMobileDrawer()
                }}
                className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-500 hover:text-slate-800 flex items-center justify-center cursor-pointer transition-colors active:scale-90"
                aria-label="Tutup Menu Hadiah"
              >
                <X weight="bold" className="w-4 h-4" />
              </button>
            </SheetHeader>

            {/* Drawer Scrollable Content */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 custom-scrollbar">
              {sidebarContent}
            </div>
          </SheetContent>
        </Sheet>
      )}

      {/* ── FLOATING XP BURST REWARDS ── */}
      {typeof document !== 'undefined' &&
        createPortal(
          <div className="fixed inset-0 pointer-events-none z-[9999]">
            {floatingRewards.map((reward) => (
              <div
                key={reward.id}
                className="absolute transform -translate-x-1/2 -translate-y-full animate-float-up-fade flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-gradient-to-r from-amber-400 via-yellow-400 to-amber-500 text-amber-950 font-brand font-black text-sm shadow-[0_4px_16px_rgba(245,158,11,0.5)] border-2 border-white ring-2 ring-amber-400/50"
                style={{ left: reward.x, top: reward.y }}
              >
                <Lightning weight="fill" className="w-4 h-4 text-amber-950" />
                <span>+{reward.amount} XP</span>
              </div>
            ))}
          </div>,
          document.body
        )}
    </>
  )
}
