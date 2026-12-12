import { useEffect, useState, type RefCallback } from 'react'

export interface UseInfiniteSliceResult {
  visibleCount: number
  hasMore: boolean
  attachSentinel: RefCallback<HTMLDivElement>
  revealMore: () => void
  ensureVisibleIndex: (index: number) => void
}

/**
 * Progressive infinite-scroll batching hook for long rendered arrays (Curriculum Map, History lists, Grammar).
 * Uses a callback ref + IntersectionObserver so delayed/tabbed sentinels attach reliably and stay React Compiler clean.
 */
export function useInfiniteSlice(
  totalCount: number,
  initialBatch = 10,
  stepSize = 10,
  resetKey = ''
): UseInfiniteSliceResult {
  const normalizedInitial = Math.max(1, initialBatch)
  const [prevResetKey, setPrevResetKey] = useState(resetKey)
  const [visibleCount, setVisibleCount] = useState(() =>
    Math.min(totalCount, normalizedInitial)
  )
  const [sentinelEl, setSentinelEl] = useState<HTMLDivElement | null>(null)

  if (prevResetKey !== resetKey) {
    setPrevResetKey(resetKey)
    setVisibleCount(Math.min(totalCount, normalizedInitial))
  }

  const effectiveVisibleCount = Math.min(Math.max(visibleCount, normalizedInitial), totalCount)
  const hasMore = effectiveVisibleCount < totalCount

  useEffect(() => {
    if (!hasMore || !sentinelEl || typeof IntersectionObserver === 'undefined') return

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setVisibleCount((prev) =>
            Math.min(totalCount, Math.max(prev, normalizedInitial) + stepSize)
          )
        }
      },
      { rootMargin: '320px 0px' }
    )

    observer.observe(sentinelEl)
    return () => observer.disconnect()
  }, [hasMore, normalizedInitial, sentinelEl, stepSize, totalCount])

  return {
    visibleCount: effectiveVisibleCount,
    hasMore,
    attachSentinel: setSentinelEl,
    revealMore: () =>
      setVisibleCount((prev) =>
        Math.min(totalCount, Math.max(prev, normalizedInitial) + stepSize)
      ),
    ensureVisibleIndex: (index: number) => {
      if (index < 0) return
      setVisibleCount((prev) => Math.max(prev, Math.min(totalCount, index + 1)))
    },
  }
}
