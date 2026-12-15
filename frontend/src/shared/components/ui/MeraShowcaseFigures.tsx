import type { FC } from 'react'
import { Mera, type MeraPose } from './Mera'

export type MeraShowcaseMood = 'happy' | 'excited' | 'listening' | 'pointing' | 'thinking'

export interface MeraFigureProps {
  mood?: MeraShowcaseMood
  size?: number
  badgeText?: string
  className?: string
}

const poses: Record<MeraShowcaseMood, MeraPose> = {
  happy: 'idle',
  excited: 'cheer',
  listening: 'curious',
  pointing: 'proud',
  thinking: 'confused',
}

export const MeraPolyglotFigure: FC<MeraFigureProps> = ({
  mood = 'happy',
  size = 176,
  badgeText,
  className = '',
}) => (
  <span
    className={`relative inline-block shrink-0 ${className}`}
    style={{ width: size, maxWidth: '100%', aspectRatio: '16/17' }}
  >
    <Mera pose={poses[mood]} className="size-full" />
    {badgeText && (
      <span className="absolute bottom-[10%] right-0 rounded-full border-2 border-white bg-blue-600 px-2 py-1 text-xs font-black text-white shadow-sm">
        {badgeText}
      </span>
    )}
  </span>
)

export const MeraTimekeeperFigure = MeraPolyglotFigure
export const MeraSenseiFigure: FC<MeraFigureProps> = (props) => (
  <MeraPolyglotFigure size={196} {...props} />
)

export const MeraTrioSquad: FC<{
  activeMood?: MeraShowcaseMood
  centerBadge?: string
  className?: string
}> = ({ activeMood = 'happy', centerBadge = '+1', className = '' }) => (
  <div
    className={`relative flex w-full max-w-[340px] items-end justify-center ${className}`}
    aria-hidden="true"
  >
    <Mera pose="curious" className="w-[32%] aspect-[16/17] -mr-4 -rotate-6" />
    <div className="relative z-10 w-[42%]">
      <MeraPolyglotFigure mood={activeMood} badgeText={centerBadge} />
    </div>
    <Mera pose="proud" className="w-[32%] aspect-[16/17] -ml-4 rotate-6" />
  </div>
)
