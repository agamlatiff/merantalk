// Count accepted answers only. XP bonuses and retries are separate from this counter.
export function nextCombo(previous: number, correct: boolean) {
  return correct ? previous + 1 : 0
}

export function feedbackPose(correct: boolean, combo: number, retryLesson: boolean) {
  if (retryLesson) return 'cry'
  if (!correct) return 'confused'
  if (combo > 0 && combo % 5 === 0) return 'laugh'
  if (combo > 0 && combo % 3 === 0) return 'cheer'
  return 'happy'
}
