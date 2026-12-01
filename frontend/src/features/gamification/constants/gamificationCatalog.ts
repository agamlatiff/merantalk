import {
  ShieldCheck,
  Snowflake,
  ClockCounterClockwise,
  Flask,
  Lightning,
  Flame,
  Crown,
  Sparkle,
  Star,
  Compass,
  type Icon,
} from '@phosphor-icons/react'
import type { ReadinessExamResponse } from '@/features/exercise/types/exercise'
import type { CosmeticSlot, ShopItemType } from '@/features/gamification/types/gamification'

export type QuestPageTab = 'daily' | 'milestones' | 'shop'

export type ShopItemCategory = 'protection' | 'booster' | 'access' | 'cosmetic'

export type ShopCategoryFilter = 'all' | ShopItemCategory

export type BadgeFilterTab = 'all' | 'earned' | 'locked'

export interface ShopItem {
  id: string
  title: string
  subtitle: string
  price: number
  badge: string
  badgeColor: string
  icon: Icon
  iconBg: string
  iconColor: string
  category: ShopItemCategory
  itemType: ShopItemType
  sortOrder: number
}

export interface DailyChestTierConfig {
  tier: 1 | 2 | 3
  label: string
  reward: string
  gemReward: number
  xpReward: number
  icon: string
}

export interface DailyChestItem extends DailyChestTierConfig {
  unlocked: boolean
}

export interface DailyQuestViewItem {
  id: string
  title: string
  chip_label: string
  difficulty: string
  xp_reward: number
  gem_reward: number
  estimated_minutes: number
  isCompleted: boolean
  isClaimed?: boolean
  route: string
  icon: Icon
  iconName?: string
  progressText: string
  progressPercent: number
}

export interface LevelExamSummary {
  levelId: string
  levelCode: string
  languageName: string
  examName: string
  passingScorePercent: number
  completedLessons: number
  totalLessons: number
  progressPercent: number
  status: 'locked' | 'ready' | 'passed'
  nextLessonRoute: string
  nextLessonTitle: string | null
  examRoute: string
  passedResult: ReadinessExamResponse | null
}

export interface AchievementBadgeViewItem {
  id: string
  title: string
  description: string
  category: string
  icon: string
  xpReward: number
  isEarned: boolean
  awardedAt: string | null
  currentProgress: number
  targetProgress: number
  progressLabel: string
  progressPercent: number
  actionLabel: string | null
  actionType: 'navigate' | 'switch_tab_daily' | 'open_track_switcher' | null
  actionRoute?: string
}

export const DAILY_CHEST_TIERS: DailyChestTierConfig[] = [
  {
    tier: 1,
    label: 'Peti Perunggu',
    reward: '+5 Gems · +20 XP',
    gemReward: 5,
    xpReward: 20,
    icon: 'bronze',
  },
  {
    tier: 2,
    label: 'Peti Perak',
    reward: '+15 Gems · +50 XP',
    gemReward: 15,
    xpReward: 50,
    icon: 'silver',
  },
  {
    tier: 3,
    label: 'Peti Emas',
    reward: '+30 Gems · +100 XP',
    gemReward: 30,
    xpReward: 100,
    icon: 'gold',
  },
]

export const BOOSTER_DURATION_MINUTES: Readonly<Record<string, number>> = {
  'xp-booster': 15,
  'xp-booster-30': 30,
  'xp-booster-60': 60,
}

export function isBoosterItem(itemId: string): boolean {
  return Object.prototype.hasOwnProperty.call(BOOSTER_DURATION_MINUTES, itemId)
}

export function getBoosterDurationMinutes(itemId: string): number | null {
  return BOOSTER_DURATION_MINUTES[itemId] ?? null
}

export function getCosmeticSlot(itemId: string): CosmeticSlot | null {
  if (itemId.startsWith('frame-')) return 'frame'
  if (itemId.startsWith('title-')) return 'title'
  return null
}

export const SHOP_ITEMS: ShopItem[] = [
  {
    id: 'streak-freeze',
    title: 'Streak Freeze (1 Hari)',
    subtitle: 'Perlindungan 1 hari penuh agar streak tetap aman saat kamu berhalangan belajar.',
    price: 20,
    badge: 'POPULER',
    badgeColor: 'bg-blue-100 text-blue-700 border-blue-200',
    icon: ShieldCheck,
    iconBg: 'bg-gradient-to-b from-sky-400 to-blue-600 shadow-[0_3px_0_0_#1D4ED8]',
    iconColor: 'text-white',
    category: 'protection',
    itemType: 'consumable',
    sortOrder: 1,
  },
  {
    id: 'streak-freeze-pack',
    title: 'Paket 3x Streak Freeze',
    subtitle: 'Tambahkan langsung +3 stok Streak Freeze ke tasmu dengan lebih hemat 10 Gems.',
    price: 50,
    badge: 'HEMAT 10 GEMS',
    badgeColor: 'bg-cyan-100 text-cyan-800 border-cyan-200',
    icon: Snowflake,
    iconBg: 'bg-gradient-to-b from-cyan-400 to-sky-600 shadow-[0_3px_0_0_#0369A1]',
    iconColor: 'text-white',
    category: 'protection',
    itemType: 'consumable',
    sortOrder: 2,
  },
  {
    id: 'streak-repair',
    title: 'Pulihkan Streak',
    subtitle: 'Pulihkan streak yang baru saja putus dalam batas waktu 48 jam terakhir.',
    price: 60,
    badge: 'INSTAN',
    badgeColor: 'bg-rose-100 text-rose-800 border-rose-200',
    icon: ClockCounterClockwise,
    iconBg: 'bg-gradient-to-b from-rose-400 to-red-600 shadow-[0_3px_0_0_#B91C1C]',
    iconColor: 'text-white',
    category: 'protection',
    itemType: 'instant',
    sortOrder: 3,
  },
  {
    id: 'xp-booster',
    title: 'XP Booster 2x (15 Menit)',
    subtitle: 'Gandakan perolehan XP selama 15 menit saat belajar pelajaran maupun flashcard.',
    price: 35,
    badge: 'BONUS XP',
    badgeColor: 'bg-amber-100 text-amber-800 border-amber-200',
    icon: Flask,
    iconBg: 'bg-gradient-to-b from-amber-400 to-orange-500 shadow-[0_3px_0_0_#B45309]',
    iconColor: 'text-white',
    category: 'booster',
    itemType: 'consumable',
    sortOrder: 4,
  },
  {
    id: 'xp-booster-30',
    title: 'XP Booster 2x (30 Menit)',
    subtitle: 'Gandakan perolehan XP selama 30 menit penuh untuk sesi belajar intensif.',
    price: 60,
    badge: 'FAVORIT',
    badgeColor: 'bg-orange-100 text-orange-800 border-orange-200',
    icon: Lightning,
    iconBg: 'bg-gradient-to-b from-orange-400 to-amber-600 shadow-[0_3px_0_0_#C2410C]',
    iconColor: 'text-white',
    category: 'booster',
    itemType: 'consumable',
    sortOrder: 5,
  },
  {
    id: 'xp-booster-60',
    title: 'XP Booster 2x (60 Menit)',
    subtitle: 'Gandakan perolehan XP selama 60 menit penuh untuk dorong peringkat mingguanmu.',
    price: 100,
    badge: 'MAKSIMAL',
    badgeColor: 'bg-purple-100 text-purple-800 border-purple-200',
    icon: Flame,
    iconBg: 'bg-gradient-to-b from-violet-500 to-purple-600 shadow-[0_3px_0_0_#6D28D9]',
    iconColor: 'text-white',
    category: 'booster',
    itemType: 'consumable',
    sortOrder: 6,
  },
  {
    id: 'pro-trial-pass',
    title: 'Tiket Coba Pro 24 Jam',
    subtitle: 'Buka seluruh materi Pro, tata bahasa, dan latihan eksklusif selama 24 jam penuh.',
    price: 120,
    badge: 'AKSES PRO',
    badgeColor: 'bg-emerald-100 text-emerald-800 border-emerald-200',
    icon: Crown,
    iconBg: 'bg-gradient-to-b from-emerald-400 to-teal-600 shadow-[0_3px_0_0_#0F766E]',
    iconColor: 'text-white',
    category: 'access',
    itemType: 'instant',
    sortOrder: 7,
  },
  {
    id: 'frame-sakura',
    title: 'Bingkai Sakura Emas',
    subtitle: 'Bingkai avatar gradien emas-pink sakura permanen yang tampil di profil & leaderboard.',
    price: 80,
    badge: 'KOSMETIK',
    badgeColor: 'bg-pink-100 text-pink-800 border-pink-200',
    icon: Sparkle,
    iconBg: 'bg-gradient-to-b from-pink-400 via-rose-400 to-amber-400 shadow-[0_3px_0_0_#BE185D]',
    iconColor: 'text-white',
    category: 'cosmetic',
    itemType: 'cosmetic',
    sortOrder: 8,
  },
  {
    id: 'frame-global-star',
    title: 'Bingkai Bintang Biru',
    subtitle: 'Bingkai avatar biru royal-cyan berbintang permanen yang tampil di profil & leaderboard.',
    price: 80,
    badge: 'KOSMETIK',
    badgeColor: 'bg-indigo-100 text-indigo-800 border-indigo-200',
    icon: Star,
    iconBg: 'bg-gradient-to-b from-sky-400 via-blue-500 to-indigo-600 shadow-[0_3px_0_0_#3730A3]',
    iconColor: 'text-white',
    category: 'cosmetic',
    itemType: 'cosmetic',
    sortOrder: 9,
  },
  {
    id: 'title-polyglot',
    title: 'Gelar "Penjelajah Bahasa"',
    subtitle: 'Gelar permanen "Penjelajah Bahasa" yang tampil di bawah namamu pada profil & leaderboard.',
    price: 120,
    badge: 'GELAR',
    badgeColor: 'bg-amber-100 text-amber-900 border-amber-300',
    icon: Compass,
    iconBg: 'bg-gradient-to-b from-amber-400 to-yellow-600 shadow-[0_3px_0_0_#A16207]',
    iconColor: 'text-white',
    category: 'cosmetic',
    itemType: 'cosmetic',
    sortOrder: 10,
  },
]

export const SHOP_ITEM_META_BY_ID: Readonly<Record<string, ShopItem>> = Object.fromEntries(
  SHOP_ITEMS.map((item) => [item.id, item])
)
