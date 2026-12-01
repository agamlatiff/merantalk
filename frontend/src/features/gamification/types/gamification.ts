/**
 * GAMIFICATION DOMAIN CONTRACTS
 * Directly mirrors backend `backend/internal/app/gamification/domain.go`.
 */

export type ShopItemType = 'consumable' | 'instant' | 'cosmetic'

export type CosmeticSlot = 'frame' | 'title'

export interface ShopItem {
  id: string
  title: string
  name?: string
  subtitle: string
  description?: string
  category: string
  price_gems: number
  badge: string
  icon?: string
  sort_order: number
  item_type: ShopItemType
  is_active: boolean
  is_available?: boolean
}

export interface ShopCatalogPage {
  items: ShopItem[]
  next_cursor: string
  has_more: boolean
  total_count: number
}

export interface UserInventoryItem {
  id: string
  user_id: string
  item_id: string
  quantity: number
  item?: ShopItem
  created_at: string
  updated_at: string
}

export interface BadgeDefinition {
  id: string
  title: string
  description: string
  icon: string
  category: string
  xp_reward: number
}

export interface UserBadge {
  id: string
  user_id: string
  badge_key: string
  badge?: BadgeDefinition
  awarded_at: string
}

export interface GamificationStatus {
  xp?: number
  current_level?: number
  streak?: number
  gems: number
  xp_booster_expires_at?: string | null
  xp_booster_active?: boolean
  inventory: Record<string, number>
  inventory_items?: UserInventoryItem[]
  claimed_chests: number[]
  badges?: UserBadge[]
  monthly_badge_claimed?: boolean
  monthly_badge_key?: string
  monthly_completed_count?: number
  monthly_target_count?: number
  active_frame_id?: string | null
  active_title_id?: string | null
  can_repair_streak?: boolean
}

export interface MonthlyBadgeClaim {
  id: string
  user_id: string
  month_key: string
  badge_key: string
  completed_count: number
  xp_awarded: number
  claimed_at: string
}

export interface ClaimMonthlyBadgeResponse {
  claim: MonthlyBadgeClaim
  status: GamificationStatus
}

export interface ClaimChestRequest {
  tier: number
}

export interface DailyChestClaim {
  id: string
  user_id: string
  claim_date: string
  tier: number
  gems_awarded: number
  xp_awarded: number
}

export interface ClaimChestResponse {
  claim: DailyChestClaim
  status: GamificationStatus
}

export interface ShopBuyRequest {
  item_id: string
}

export interface EquipCosmeticRequest {
  item_id: string | null
  slot: CosmeticSlot
}

export interface DailyQuestApiItem {
  id: string
  code: string
  slot_category: string
  title: string
  chip_label: string
  metric_type: string
  current_value: number
  target_value: number
  progress_percent: number
  progress_text: string
  xp_reward: number
  route: string
  icon_name: string
  is_completed: boolean
  is_claimed: boolean
}

export interface ClaimDailyQuestApiResponse {
  quest_id: string
  xp_awarded: number
  current_xp: number
  current_level: number
  streak: number
  claimed_at: string
}
