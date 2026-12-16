/**
 * ONBOARDING v3.0 LANGUAGE MASTERY DOMAIN TYPES
 * Mirrors backend `backend/internal/app/onboarding/domain.go`.
 */

import type { BadgeDefinition } from '@/features/gamification/types/gamification'

export interface IllustrationProps {
  className?: string
  compact?: boolean
}

export interface OnboardingLanguage {
  id: string
  code: string
  name: string
  supported_scripts: string[]
  is_active: boolean
  created_at: string
}

export interface OnboardingProficiencyLevel {
  id: string
  language_id: string
  code: string
  name: string
  tier: 'beginner' | 'intermediate' | 'advanced' | string
  official_exam_name: string
  passing_score_percent: number
  order_index: number
  created_at: string
}

export interface PlacementQuestionOption {
  id?: string
  label?: string
  text?: string
}

export interface PlacementQuestionItem {
  id: string
  exercise_type: string
  skill_pillar: string
  prompt: string
  media_url?: string | null
  content?: {
    options?: Array<string | PlacementQuestionOption>
    tokens?: string[]
    question?: string
    sentence?: string
    sentence_template?: string
    audio_text?: string
    display_text?: string
    target_translation?: string
  }
}

export interface PlacementQuestionsResponse {
  language: OnboardingLanguage
  questions: PlacementQuestionItem[]
}

export interface PlacementAnswerItem {
  exercise_id: string
  user_answer: string
}

export interface OnboardingV3Payload {
  language_id: string
  daily_goal_minutes: 5 | 15 | 30 | 45
  initial_placement_type: 'zero_beginner' | 'placement_test'
  placement_answers?: PlacementAnswerItem[]
}

export type OnboardingPayload = OnboardingV3Payload

/** Mirrors backend onboarding.OnboardingResultResponse (nested shape). */
export interface OnboardingV3ResultResponse {
  user: {
    id: string
    email: string
    email_verified: boolean
    subscription_tier: string
    subscription_expires_at?: string | null
    created_at: string
    updated_at: string
  }
  profile: {
    name: string
    username: string
    bio: string | null
    avatar_url?: string | null
    active_frame_id?: string | null
    active_title_id?: string | null
    daily_goal_minutes: number
    is_onboarded: boolean
    has_seen_roadmap_tour: boolean
  }
  enrollment: {
    id: string
    user_id: string
    language_id: string
    current_level_id: string | null
    initial_placement_type: 'zero_beginner' | 'placement_test' | 'manual_select'
    placement_score_percent: number | null
    is_active: boolean
    enrolled_at: string
    language?: OnboardingLanguage | null
    current_level?: OnboardingProficiencyLevel | null
  }
  assigned_level: OnboardingProficiencyLevel
  placement_score_percent?: number | null
  gamification_stats: {
    xp: number
    current_level: number
    streak: number
    gems: number
    last_active_at: string | null
    xp_booster_expires_at?: string | null
  }
  awarded_badges?: BadgeDefinition[]
}

export interface OnboardingProfileResponse {
  id: string
  user_id: string
  is_onboarded: boolean
  xp: number
  current_level: number
  streak: number
  gems: number
  daily_goal_minutes?: number
  initial_placement_type?: 'zero_beginner' | 'placement_test' | 'manual_select'
  placement_score_percent?: number
  assigned_level_code?: string
  assigned_level_name?: string
  language_code?: string
  language_name?: string
}
