// A retry is queued only on a miss. Repeated misses on one question count once.
export function lessonOutcome(correctIds: string[], retryIds: string[], total: number) {
  const retries = new Set(retryIds)
  const mastered = new Set(correctIds)
  const recovered = [...mastered].filter((id) => retries.has(id)).length
  return { firstCorrect: mastered.size - recovered, recovered, total }
}
