import type { MeraPose } from '@/shared/components/ui/Mera'

export interface MeraFeedback {
  combo: number
  misses: number
  pose: MeraPose
}

export const initialFeedback: MeraFeedback = { combo: 0, misses: 0, pose: 'idle' }

const regular: MeraPose[] = [
  'happy',
  'proud',
  'cheer',
  'surprise',
  'laugh',
  'proud',
  'happy',
  'shy',
  'cheer',
  'win',
]

// Milestones take priority over speed. Keep the last reaction within this lesson only.
export function reactToAnswer(
  previous: MeraFeedback,
  correct: boolean,
  seconds: number,
): MeraFeedback {
  if (!correct) {
    return {
      combo: 0,
      misses: previous.misses + 1,
      pose: previous.pose === 'confused' ? 'curious' : 'confused',
    }
  }

  const combo = previous.combo + 1
  let pose = regular[(combo - 1) % regular.length]
  if (previous.misses >= 2) pose = 'proud'
  else if (
    seconds > 0 &&
    seconds <= 2 &&
    previous.pose !== 'surprise' &&
    pose !== 'win' &&
    pose !== 'cheer' &&
    pose !== 'laugh'
  )
    pose = 'surprise'
  if (pose === previous.pose) pose = previous.pose === 'happy' ? 'proud' : 'happy'
  return { combo, misses: 0, pose }
}
