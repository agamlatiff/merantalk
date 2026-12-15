import type { FC } from 'react'
import {
  MASCOT_TOKENS,
  SPEECH_BUBBLE_TOKENS,
  type KodiStudyEmotion,
} from '@/shared/tokens/mascotTokens'
import { Mera, type MeraPose } from './Mera'

export type KodiEmotion =
  | 'welcome'
  | 'happy'
  | 'coding'
  | 'studying'
  | 'celebrate'
  | 'thinking'
  | 'worried'
  | 'warning'
  | 'onFire'
  | 'proud'
  | KodiStudyEmotion

export interface KodiCharacterProps {
  emotion?: KodiEmotion
  size?: 'sm' | 'md' | 'lg' | 'xl' | number
  showSpeechBubble?: boolean
  speechText?: string
  interactive?: boolean
  onClick?: () => void
  className?: string
}

// Preserve existing feature props while routing every emotion through the Explorer rig.
const poses: Record<KodiEmotion, MeraPose> = {
  welcome: 'idle',
  happy: 'happy',
  coding: 'curious',
  studying: 'curious',
  celebrate: 'win',
  thinking: 'curious',
  worried: 'confused',
  warning: 'surprise',
  onFire: 'cheer',
  proud: 'proud',
  curious: 'curious',
  reading: 'curious',
  idea: 'surprise',
  polite: 'shy',
  explaining: 'idle',
  listening: 'curious',
  writing: 'curious',
  chatting: 'happy',
  clock: 'sleep',
  cheering: 'cheer',
}

export const KodiCharacter: FC<KodiCharacterProps> = ({
  emotion = 'welcome',
  size = 'md',
  showSpeechBubble,
  speechText,
  interactive = true,
  onClick,
  className = '',
}) => {
  const pixels = typeof size === 'number' ? size : MASCOT_TOKENS.sizePixels[size]
  return (
    <div className={`relative inline-flex flex-col items-center select-none ${className}`}>
      {showSpeechBubble && speechText && (
        <div className={SPEECH_BUBBLE_TOKENS.containerClass}>
          <div className={SPEECH_BUBBLE_TOKENS.bubbleClass}>
            <span>{speechText}</span>
            <div className={SPEECH_BUBBLE_TOKENS.tailClass} />
          </div>
        </div>
      )}
      <div style={{ width: pixels, height: pixels * 1.1 }}>
        <Mera
          key={emotion}
          pose={poses[emotion]}
          keepSmile={emotion === 'happy'}
          interactive={interactive}
          onClick={onClick}
          voice={emotion === 'celebrate'}
          className="size-full"
        />
      </div>
    </div>
  )
}
