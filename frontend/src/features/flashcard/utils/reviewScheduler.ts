import type { FlashcardCard } from '@/features/flashcard/types/flashcard'

export interface ReviewIntervalPreviews {
  again: string
  hard: string
  good: string
  easy: string
}

/** Formats day intervals into concise Indonesian review interval labels. */
export function formatReviewIntervalDays(days: number): string {
  if (days >= 365) {
    const years = days / 365
    const rounded = Number.isInteger(years) ? String(years) : years.toFixed(1).replace(/\.0$/, '')
    return `${rounded} thn`
  }
  if (days >= 30) {
    const months = Math.max(1, Math.round(days / 30))
    return `${months} bln`
  }
  return `${Math.max(1, days)} hr`
}

const MAX_SM2_INTERVAL_DAYS = 3650
const MAX_SM2_EASE_FACTOR = 3.5

/**
 * Mirrors backend adaptive review interval scheduling to display live next-interval
 * previews on the 4 self-rating buttons before the user submits a card review.
 */
export function previewReviewIntervals(card: FlashcardCard): ReviewIntervalPreviews {
  const prevReps = card.repetitions ?? 0
  const prevInterval = Math.min(MAX_SM2_INTERVAL_DAYS, Math.max(0, card.interval_days ?? 0))
  const rawEase = card.ease_factor ?? 0
  const prevEase = rawEase < 1.3 ? 2.5 : Math.min(MAX_SM2_EASE_FACTOR, rawEase)

  const hard =
    prevReps === 0
      ? '10 mnt'
      : formatReviewIntervalDays(
          Math.min(MAX_SM2_INTERVAL_DAYS, Math.max(1, Math.round(Math.max(1, prevInterval) * 1.2)))
        )

  const nextGoodReps = prevReps + 1
  const goodDays =
    nextGoodReps === 1
      ? 1
      : nextGoodReps === 2
        ? 3
        : Math.min(MAX_SM2_INTERVAL_DAYS, Math.max(4, Math.round(prevInterval * prevEase)))

  const easyDays =
    prevReps === 0
      ? 4
      : Math.min(MAX_SM2_INTERVAL_DAYS, Math.max(4, Math.round(prevInterval * prevEase * 1.3)))

  return {
    again: '1 mnt',
    hard,
    good: formatReviewIntervalDays(goodDays),
    easy: formatReviewIntervalDays(easyDays),
  }
}

/** Local fallback state when a card rated Again (1) fails network sync mid-session. */
export function resetCardForRequeue(card: FlashcardCard): FlashcardCard {
  const prevEase = (card.ease_factor ?? 0) < 1.3 ? 2.5 : card.ease_factor
  const nextEase = Math.max(1.3, Math.round((prevEase - 0.2) * 100) / 100)
  return {
    ...card,
    repetitions: 0,
    interval_days: 1,
    ease_factor: nextEase,
  }
}
