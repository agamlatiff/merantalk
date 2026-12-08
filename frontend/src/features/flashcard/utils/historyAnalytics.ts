import type {
  FlashcardReviewHistoryLogItem,
  FlashcardScheduledCardItem,
} from '@/features/flashcard/types/flashcard'

export type ScheduleFilterKey =
  | 'all'
  | 'week'
  | 'later'
  | 'day-0'
  | 'day-1'
  | 'day-2'
  | 'day-3'
  | 'day-4'
  | 'day-5'
  | 'day-6'

export type QualityFilterKey = 'all' | 'again' | 'hard' | 'good' | 'easy'

export interface ForecastBucket {
  key: 'day-0' | 'day-1' | 'day-2' | 'day-3' | 'day-4' | 'day-5' | 'day-6'
  offset: number
  label: string
  shortDate: string
  count: number
  isToday: boolean
}

export interface ForecastSummary {
  buckets: ForecastBucket[]
  maxCount: number
  laterCount: number
  weekCount: number
  earliestUpcomingAt: string | null
}

export interface MasteryBreakdown {
  baru: number
  menguat: number
  hafal: number
  total: number
  baruPercent: number
  menguatPercent: number
  hafalPercent: number
}

const WEEKDAY_SHORT_ID = ['Min', 'Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab'] as const
const DAY_MS = 86_400_000

/** Classifies a self-rating quality score into a filter bucket key. */
export function getQualityBucketKey(quality: number): Exclude<QualityFilterKey, 'all'> {
  if (quality < 3) return 'again'
  if (quality === 3) return 'hard'
  if (quality === 4) return 'good'
  return 'easy'
}

/** Counts chronological review logs grouped by self-rating category. */
export function computeQualityFilterCounts(
  logs: FlashcardReviewHistoryLogItem[]
): Record<QualityFilterKey, number> {
  const counts: Record<QualityFilterKey, number> = {
    all: logs.length,
    again: 0,
    hard: 0,
    good: 0,
    easy: 0,
  }
  for (const log of logs) {
    counts[getQualityBucketKey(log.quality)] += 1
  }
  return counts
}

/** Filters review logs by self-rating category. */
export function filterLogsByQuality(
  logs: FlashcardReviewHistoryLogItem[],
  filter: QualityFilterKey
): FlashcardReviewHistoryLogItem[] {
  if (filter === 'all') return logs
  return logs.filter((log) => getQualityBucketKey(log.quality) === filter)
}

/** Resolves day offset from local midnight today (0 = due today or overdue, null = invalid date). */
export function getScheduledDayOffset(
  isDue: boolean,
  nextReviewAt: string,
  now = new Date()
): number | null {
  if (isDue) return 0
  const target = new Date(nextReviewAt)
  if (Number.isNaN(target.getTime())) return null

  const todayMidnight = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime()
  const targetMidnight = new Date(
    target.getFullYear(),
    target.getMonth(),
    target.getDate()
  ).getTime()
  const dayOffset = Math.floor((targetMidnight - todayMidnight) / DAY_MS)
  return dayOffset <= 0 ? 0 : dayOffset
}

/** Groups scheduled flashcards into a 7-day rolling forecast starting at local midnight today. */
export function buildForecastBuckets(
  upcomingCards: FlashcardScheduledCardItem[],
  now = new Date()
): ForecastSummary {
  const todayMidnight = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime()

  const buckets: ForecastBucket[] = Array.from({ length: 7 }, (_, offset) => {
    const date = new Date(todayMidnight + offset * DAY_MS)
    const label =
      offset === 0
        ? 'H. Ini'
        : offset === 1
          ? 'Besok'
          : (WEEKDAY_SHORT_ID[date.getDay()] ?? `+${offset}h`)
    return {
      key: `day-${offset}` as ForecastBucket['key'],
      offset,
      label,
      shortDate: date.toLocaleDateString('id-ID', { day: 'numeric', month: 'short' }),
      count: 0,
      isToday: offset === 0,
    }
  })

  let laterCount = 0
  let weekCount = 0
  let earliestMs = Number.POSITIVE_INFINITY
  let earliestUpcomingAt: string | null = null

  for (const card of upcomingCards) {
    const parsedMs = new Date(card.next_review_at).getTime()
    if (!Number.isNaN(parsedMs) && parsedMs < earliestMs) {
      earliestMs = parsedMs
      earliestUpcomingAt = card.next_review_at
    }

    const dayOffset = getScheduledDayOffset(card.is_due, card.next_review_at, now)
    if (dayOffset === null) continue

    if (dayOffset < 7) {
      buckets[dayOffset].count += 1
      weekCount += 1
    } else {
      laterCount += 1
    }
  }

  let maxCount = 0
  for (const bucket of buckets) {
    if (bucket.count > maxCount) {
      maxCount = bucket.count
    }
  }

  return { buckets, maxCount, laterCount, weekCount, earliestUpcomingAt }
}

/** Filters upcoming scheduled cards by a forecast day column, weekly window, or later bucket. */
export function filterScheduledCardsByBucket(
  upcomingCards: FlashcardScheduledCardItem[],
  filterKey: ScheduleFilterKey,
  now = new Date()
): FlashcardScheduledCardItem[] {
  if (filterKey === 'all') return upcomingCards
  if (filterKey === 'week') {
    return upcomingCards.filter((card) => {
      const offset = getScheduledDayOffset(card.is_due, card.next_review_at, now)
      return offset !== null && offset < 7
    })
  }
  if (filterKey === 'later') {
    return upcomingCards.filter((card) => {
      const offset = getScheduledDayOffset(card.is_due, card.next_review_at, now)
      return offset !== null && offset >= 7
    })
  }
  const targetOffset = Number(filterKey.replace('day-', ''))
  return upcomingCards.filter(
    (card) => getScheduledDayOffset(card.is_due, card.next_review_at, now) === targetOffset
  )
}

/**
 * Computes mastery distribution across scheduled cards.
 * Requiring both >= 14 days interval and >= 2 repetitions prevents early cards
 * from prematurely appearing as fully mastered ("Sudah Hafal").
 */
export function computeMasteryBreakdown(
  upcomingCards: FlashcardScheduledCardItem[]
): MasteryBreakdown {
  let baru = 0
  let menguat = 0
  let hafal = 0

  for (const card of upcomingCards) {
    if (card.interval_days >= 14 && card.repetitions >= 2) {
      hafal += 1
    } else if (card.interval_days >= 3) {
      menguat += 1
    } else {
      baru += 1
    }
  }

  const total = upcomingCards.length
  const pct = (count: number) => (total > 0 ? Math.round((count / total) * 100) : 0)

  return {
    baru,
    menguat,
    hafal,
    total,
    baruPercent: pct(baru),
    menguatPercent: pct(menguat),
    hafalPercent: pct(hafal),
  }
}
