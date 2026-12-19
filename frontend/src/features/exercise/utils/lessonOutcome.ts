// A retry is queued only on a miss. Repeated misses on one question count once.
export function lessonOutcome(correctIds: string[], retryIds: string[], total: number) {
  const retries = new Set(retryIds)
  const mastered = new Set(correctIds)
  const recovered = [...mastered].filter((id) => retries.has(id)).length
  return { firstCorrect: mastered.size - recovered, recovered, total }
}

const activityByPillar = new Map([
  ['reading', 'membaca dan tata bahasa'],
  ['writing', 'menulis dan menyusun kalimat'],
  ['listening', 'menyimak'],
  ['speaking', 'berbicara dan pelafalan'],
])

export function recoveryMessage(
  exercises: ReadonlyArray<{ id: string; skill_pillar: string }>,
  correctIds: readonly string[],
  retryIds: readonly string[],
) {
  const retried = new Set(retryIds)
  const recoveredIds = new Set(correctIds.filter((id) => retried.has(id)))
  const counts = new Map<string, number>()
  for (const exercise of exercises) {
    if (!recoveredIds.delete(exercise.id)) continue
    const activity = activityByPillar.get(exercise.skill_pillar)
    if (activity) counts.set(activity, (counts.get(activity) ?? 0) + 1)
  }
  const strongest = [...counts].sort((a, b) => b[1] - a[1])[0]
  if (!strongest) return undefined
  const [activity, count] = strongest
  return `Kamu berhasil memperbaiki ${count} soal ${activity} setelah mencoba lagi.`
}
