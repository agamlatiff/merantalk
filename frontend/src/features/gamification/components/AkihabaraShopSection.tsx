import { useEffect, useId, useRef, useState } from 'react'
import {
  CheckCircle,
  Lightning,
  Snowflake,
  Sparkle,
  Storefront,
} from '@phosphor-icons/react'
import { Button3D } from "@/shared/components/ui/Button3D"
import { GemIcon } from "@/shared/components/ui/GamificationIcons"
import { Skeleton } from "@/shared/components/ui/Skeleton"
import { triggerHaptic } from "@/shared/utils/haptics"
import {
  getBoosterDurationMinutes,
  getCosmeticSlot,
  isBoosterItem,
  type ShopCategoryFilter,
  type ShopItem,
} from "@/features/gamification/constants/gamificationCatalog"
import type { CosmeticSlot } from "@/features/gamification/types/gamification"

export interface AkihabaraShopSectionProps {
  shopItems: ShopItem[]
  shopCategory: ShopCategoryFilter
  onChangeCategory: (category: ShopCategoryFilter) => void
  userGems: number
  inventory: Record<string, number>
  isPurchasingItemId: string | null
  xpBoosterActive?: boolean
  xpBoosterExpiresAt?: string | null
  activeFrameId?: string | null
  activeTitleId?: string | null
  canRepairStreak?: boolean
  isProActive?: boolean
  isLifetimePro?: boolean
  isActivatingItemId?: string | null
  isEquippingItemId?: string | null
  isLoading?: boolean
  isFetchingNextPage?: boolean
  hasNextPage?: boolean
  onLoadMore?: () => void
  onActivateItem?: (itemId: string) => void
  onEquipCosmetic?: (itemId: string | null, slot: CosmeticSlot) => void
  onPurchaseItem: (item: ShopItem) => void
}

const SHOP_FILTER_OPTIONS: ReadonlyArray<{ id: ShopCategoryFilter; label: string }> = [
  { id: 'all', label: 'Semua' },
  { id: 'protection', label: 'Proteksi' },
  { id: 'booster', label: 'Booster' },
  { id: 'access', label: 'Akses' },
  { id: 'cosmetic', label: 'Kosmetik' },
]

const ShopSkeletonRows = ({ count = 2 }: { count?: number }) => (
  <>
    {Array.from({ length: count }).map((_, idx) => (
      <div
        key={`shop-skeleton-${idx}`}
        role="status"
        aria-label="Memuat item toko"
        className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
      >
        <div className="flex items-center gap-3.5 min-w-0 flex-1">
          <Skeleton tone={idx === 0 ? 'amber' : 'blue'} className="w-13 h-13 rounded-2xl shrink-0" />
          <div className="space-y-2 min-w-0 flex-1">
            <div className="flex items-center gap-2">
              <Skeleton className="h-4 w-40 rounded-lg" />
              <Skeleton tone="soft" className="h-4 w-16 rounded-md" />
            </div>
            <Skeleton tone="soft" className="h-3 w-72 max-w-full rounded-md" />
          </div>
        </div>
        <div className="flex items-center justify-between sm:justify-end gap-3 shrink-0">
          <Skeleton tone="blue" className="h-8 w-20 rounded-xl" />
          <Skeleton tone="amber" className="h-9 w-28 rounded-xl" />
        </div>
      </div>
    ))}
  </>
)

export const AkihabaraShopSection = ({
  shopItems,
  shopCategory,
  onChangeCategory,
  userGems,
  inventory,
  isPurchasingItemId,
  xpBoosterActive = false,
  xpBoosterExpiresAt,
  activeFrameId = null,
  activeTitleId = null,
  canRepairStreak = false,
  isProActive = false,
  isLifetimePro = false,
  isActivatingItemId,
  isEquippingItemId,
  isLoading = false,
  isFetchingNextPage = false,
  hasNextPage = false,
  onLoadMore,
  onActivateItem,
  onEquipCosmetic,
  onPurchaseItem,
}: AkihabaraShopSectionProps) => {
  const patternId = `guild-shop-seigaiha-${useId().replace(/:/g, '')}`
  const [nowMs, setNowMs] = useState<number>(() => Date.now())
  const loadMoreSentinelRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    if (!xpBoosterActive) return
    const timer = setInterval(() => {
      setNowMs(Date.now())
    }, 30_000)
    return () => clearInterval(timer)
  }, [xpBoosterActive])

  useEffect(() => {
    const sentinel = loadMoreSentinelRef.current
    if (!sentinel || !hasNextPage || isFetchingNextPage || !onLoadMore) return
    if (typeof IntersectionObserver === 'undefined') return

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          onLoadMore()
        }
      },
      { rootMargin: '160px' }
    )

    observer.observe(sentinel)
    return () => observer.disconnect()
  }, [hasNextPage, isFetchingNextPage, onLoadMore])

  const boosterExpiresMs = xpBoosterExpiresAt ? new Date(xpBoosterExpiresAt).getTime() : 0
  const isBoosterCurrentlyActive =
    xpBoosterActive && Number.isFinite(boosterExpiresMs) && boosterExpiresMs > nowMs
  const boosterRemainingMinutes = isBoosterCurrentlyActive
    ? Math.max(1, Math.ceil((boosterExpiresMs - nowMs) / 60_000))
    : 0
  return (
    <div className="space-y-4">
      {/* Japanese Guild Stall Top Banner */}
      <div className="relative bg-gradient-to-r from-blue-600 via-blue-700 to-indigo-700 text-white rounded-3xl shadow-md border-b-[5px] border-b-blue-900 overflow-hidden">
        {/* Golden Guild Awning Accent Strip */}
        <div className="h-1.5 w-full bg-gradient-to-r from-amber-300 via-yellow-400 to-amber-400" />

        {/* Subtle Seigaiha Wave Texture */}
        <svg
          className="absolute inset-0 w-full h-full opacity-[0.09] pointer-events-none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <defs>
            <pattern id={patternId} width="48" height="24" patternUnits="userSpaceOnUse">
              <path
                d="M0 24A12 12 0 0 1 24 24M24 24A12 12 0 0 1 48 24M12 12A12 12 0 0 1 36 12"
                fill="none"
                stroke="#FFFFFF"
                strokeWidth="1.5"
              />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill={`url(#${patternId})`} />
        </svg>

        <div className="relative z-10 p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <div className="w-12 h-12 rounded-2xl bg-white/15 border-2 border-white/25 flex items-center justify-center shrink-0 backdrop-blur-xs">
              <Storefront weight="fill" className="w-6 h-6 text-amber-300" />
            </div>
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <h2 className="font-brand font-black text-base sm:text-lg tracking-tight">
                  Toko Hadiah &amp; Perlengkapan
                </h2>
                <span className="bg-amber-400 text-amber-950 font-black text-[10px] px-2 py-0.5 rounded-full uppercase">
                  LANGSUNG AKTIF
                </span>
              </div>
              <p className="text-xs text-blue-100 max-w-md font-medium">
                Tukarkan Gems hasil belajarmu dengan pelindung streak, bonus XP, tiket Pro, dan kosmetik profil.
              </p>
            </div>
          </div>

          {/* Live Gems Coin Vault */}
          <div className="bg-white/15 border-2 border-white/25 rounded-2xl px-4 py-2.5 flex items-center gap-3 shrink-0 self-start sm:self-auto backdrop-blur-xs">
            <GemIcon className="w-7 h-7 shrink-0" />
            <div>
              <span className="text-[10px] font-black text-blue-200 block uppercase tracking-wider">
                Saldo Gems Kamu
              </span>
              <span className="text-base font-brand font-black text-amber-300">
                {userGems} Gems
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Category Filter Chips */}
      <div className="flex items-center gap-2 flex-wrap">
        {SHOP_FILTER_OPTIONS.map((option) => {
          const isSelected = shopCategory === option.id
          return (
            <button
              key={option.id}
              type="button"
              aria-pressed={isSelected}
              onClick={() => {
                triggerHaptic('tap')
                onChangeCategory(option.id)
              }}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-black border-2 transition-all cursor-pointer ${
                isSelected
                  ? 'bg-[#2563EB] text-white border-[#1D4ED8] shadow-xs'
                  : 'bg-white text-slate-600 border-slate-200 hover:border-slate-300 hover:bg-slate-50'
              }`}
            >
              {option.label}
            </button>
          )
        })}
      </div>

      {/* Unified Vending Shelf Rack */}
      <div className="bg-white border-2 border-slate-200/90 rounded-3xl divide-y-2 divide-slate-100 shadow-2xs overflow-hidden">
        {isLoading && shopItems.length === 0 ? (
          <ShopSkeletonRows count={4} />
        ) : (
          shopItems.map((item) => {
            const ItemIcon = item.icon
            const ownedCount = inventory[item.id] || 0
            const freezeStock = inventory['streak-freeze'] || 0
            const isAffordable = userGems >= item.price
            const missingGems = item.price - userGems
            const boosterMinutes = getBoosterDurationMinutes(item.id)
            const isBooster = isBoosterItem(item.id) && boosterMinutes !== null
            const cosmeticSlot = getCosmeticSlot(item.id)
            const isCosmetic = item.itemType === 'cosmetic' && cosmeticSlot !== null
            const isInstant = item.itemType === 'instant'
            const isCosmeticOwned = isCosmetic && ownedCount > 0
            const isCosmeticEquipped =
              cosmeticSlot === 'frame'
                ? activeFrameId === item.id
                : cosmeticSlot === 'title'
                  ? activeTitleId === item.id
                  : false
            const isAnyMutationBusy =
              Boolean(isPurchasingItemId) ||
              Boolean(isActivatingItemId) ||
              Boolean(isEquippingItemId)
            const isEquippingThis =
              isEquippingItemId === item.id ||
              (cosmeticSlot !== null && isEquippingItemId === `unequip-${cosmeticSlot}` && isCosmeticEquipped)

            let statusHeading = 'Stok Tas'
            let statusValue = ownedCount > 0 ? `${ownedCount}x Dimiliki` : 'Belum Ada'
            let statusValueClass = 'text-slate-700'

            if (item.id === 'streak-freeze-pack') {
              statusHeading = 'Stok Freeze'
              statusValue = `Stok Freeze: ${freezeStock}x`
              statusValueClass = freezeStock > 0 ? 'text-sky-700' : 'text-slate-600'
            } else if (isInstant) {
              statusHeading = 'Status'
              if (item.id === 'streak-repair') {
                statusValue = canRepairStreak ? 'Langsung Aktif' : 'Streak Aman'
                statusValueClass = canRepairStreak ? 'text-rose-700' : 'text-emerald-700'
              } else if (item.id === 'pro-trial-pass') {
                statusValue = isLifetimePro
                  ? 'Pro Seumur Hidup'
                  : isProActive
                    ? 'Pro Aktif'
                    : 'Langsung Aktif'
                statusValueClass = isProActive ? 'text-emerald-700' : 'text-blue-700'
              } else {
                statusValue = 'Langsung Aktif'
              }
            } else if (isCosmetic) {
              statusHeading = 'Status'
              if (isCosmeticEquipped) {
                statusValue = 'Sedang Dipakai'
                statusValueClass = 'text-emerald-700'
              } else if (isCosmeticOwned) {
                statusValue = 'Dimiliki'
                statusValueClass = 'text-blue-700'
              } else {
                statusValue = 'Permanen'
                statusValueClass = 'text-slate-500'
              }
            }

            const isInstantDisabled =
              (item.id === 'streak-repair' && !canRepairStreak) ||
              (item.id === 'pro-trial-pass' && isLifetimePro)

            return (
              <div
                key={item.id}
                className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-slate-50/80 transition-colors group"
              >
                {/* Left Item Token & Info */}
                <div className="flex items-center gap-3.5 min-w-0 flex-1">
                  <div
                    className={`w-13 h-13 rounded-2xl ${item.iconBg} flex items-center justify-center ${item.iconColor} shrink-0 group-hover:scale-105 transition-transform`}
                  >
                    <ItemIcon weight="fill" className="w-6 h-6" />
                  </div>

                  <div className="space-y-0.5 min-w-0 flex-1">
                    <div className="flex items-center gap-2 flex-wrap">
                      <h3 className="font-black text-sm sm:text-base text-slate-900">
                        {item.title}
                      </h3>
                      <span
                        className={`text-[10px] font-black px-2 py-0.5 rounded border ${item.badgeColor} uppercase tracking-wider`}
                      >
                        {item.badge}
                      </span>
                    </div>

                    <p className="text-xs text-slate-500 font-medium leading-relaxed">
                      {item.subtitle}
                    </p>
                  </div>
                </div>

                {/* Right: Contextual Status & Purchase/Action Buttons */}
                <div className="flex items-center justify-between sm:justify-end gap-3 shrink-0 pt-2 sm:pt-0 border-t sm:border-t-0 border-slate-100 flex-wrap">
                  <div className="text-left sm:text-right">
                    <span className="text-[10px] font-bold text-slate-500 block uppercase tracking-wider">
                      {statusHeading}
                    </span>
                    <span className={`font-mono font-black text-xs ${statusValueClass}`}>
                      {statusValue}
                    </span>
                  </div>

                  {/* Active 2x XP booster pill */}
                  {isBooster && isBoosterCurrentlyActive && (
                    <span className="text-[11px] font-mono font-black bg-purple-100 text-purple-800 border border-purple-300 px-3 py-1.5 rounded-xl shadow-2xs inline-flex items-center gap-1">
                      <Lightning weight="fill" className="w-3.5 h-3.5 text-purple-600" />
                      <span>2x XP Aktif • {boosterRemainingMinutes} mnt</span>
                    </span>
                  )}

                  {/* Multi-duration booster quick activate button */}
                  {isBooster && ownedCount > 0 && onActivateItem && (
                    <Button3D
                      variant="emerald"
                      size="sm"
                      onClick={() => onActivateItem(item.id)}
                      loading={isActivatingItemId === item.id}
                      loadingText="MENGAKTIFKAN..."
                      disabled={isAnyMutationBusy}
                      className="text-xs px-3.5 py-2 border-b-emerald-800"
                    >
                      <span className="inline-flex items-center gap-1.5">
                        <Lightning weight="fill" className="w-3.5 h-3.5" />
                        <span>
                          {isBoosterCurrentlyActive
                            ? `PERPANJANG +${boosterMinutes}m`
                            : `AKTIFKAN +${boosterMinutes}m`}
                        </span>
                      </span>
                    </Button3D>
                  )}

                  {ownedCount > 0 && item.id === 'streak-freeze' && (
                    <span className="text-[10px] font-mono font-bold bg-sky-50 text-sky-800 border border-sky-200 px-2.5 py-1.5 rounded-xl inline-flex items-center gap-1 shadow-2xs">
                      <Snowflake weight="fill" className="w-3.5 h-3.5 text-sky-500" />
                      <span>Proteksi Siap</span>
                    </span>
                  )}

                  {/* Cosmetic equip/unequip button once owned */}
                  {isCosmetic && isCosmeticOwned && onEquipCosmetic && cosmeticSlot ? (
                    <Button3D
                      variant={isCosmeticEquipped ? 'white' : 'emerald'}
                      size="sm"
                      onClick={() =>
                        onEquipCosmetic(isCosmeticEquipped ? null : item.id, cosmeticSlot)
                      }
                      loading={isEquippingThis}
                      loadingText="MEMPROSES..."
                      disabled={isAnyMutationBusy}
                      className={`text-xs px-3.5 py-2 ${
                        isCosmeticEquipped
                          ? 'bg-emerald-50 text-emerald-800 border-2 border-emerald-300'
                          : 'border-b-emerald-800'
                      }`}
                    >
                      <span className="inline-flex items-center gap-1.5">
                        {isCosmeticEquipped ? (
                          <>
                            <CheckCircle weight="fill" className="w-3.5 h-3.5 text-emerald-600" />
                            <span>Sedang Dipakai (Lepas)</span>
                          </>
                        ) : (
                          <>
                            <Sparkle weight="fill" className="w-3.5 h-3.5" />
                            <span>Pakai</span>
                          </>
                        )}
                      </span>
                    </Button3D>
                  ) : (
                    <Button3D
                      variant={isAffordable && !isInstantDisabled ? 'blue' : 'ghost'}
                      size="sm"
                      onClick={() => onPurchaseItem(item)}
                      loading={isPurchasingItemId === item.id}
                      loadingText="MEMPROSES..."
                      disabled={!isAffordable || isInstantDisabled || isAnyMutationBusy}
                      className={`text-xs px-4 py-2 min-w-[132px] ${
                        !isAffordable || isInstantDisabled
                          ? 'bg-slate-100 text-slate-400 border border-slate-200 cursor-not-allowed'
                          : ''
                      }`}
                    >
                      {isInstantDisabled ? (
                        <span>
                          {item.id === 'streak-repair' ? 'Streak Aman' : 'Pro Seumur Hidup'}
                        </span>
                      ) : isAffordable ? (
                        <span className="inline-flex items-center gap-1.5">
                          <span>{isInstant ? 'Gunakan Sekarang' : 'Beli'}</span>
                          <GemIcon className="w-3.5 h-3.5 shrink-0" />
                          <span className="font-mono font-black">{item.price}</span>
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1">
                          <span>Kurang {missingGems}</span>
                          <GemIcon className="w-3.5 h-3.5 shrink-0" />
                        </span>
                      )}
                    </Button3D>
                  )}
                </div>
              </div>
            )
          })
        )}

        {isFetchingNextPage && <ShopSkeletonRows count={2} />}
      </div>

      {/* Infinite Scroll Sentinel + Fallback Button */}
      <div ref={loadMoreSentinelRef} className="flex flex-col items-center pt-1">
        {hasNextPage && !isFetchingNextPage && onLoadMore && (
          <Button3D
            variant="white"
            size="sm"
            onClick={() => {
              triggerHaptic('tap')
              onLoadMore()
            }}
            className="text-xs px-5 py-2 text-slate-700"
          >
            Muat Item Lainnya
          </Button3D>
        )}
      </div>
    </div>
  )
}
