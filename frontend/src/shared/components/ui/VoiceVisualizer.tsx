import type { CSSProperties, FC } from 'react'
import { motion, useReducedMotion } from 'motion/react'

export type VoiceVisualizerTone = 'emerald' | 'blue' | 'amber'

interface TonePalette {
  surface: string
  glow: string
  barActive: string
  barIdle: string
  dot: string
  label: string
  orb: string
}

const VOICE_TONE_STYLES: Record<VoiceVisualizerTone, TonePalette> = {
  emerald: {
    surface: 'bg-emerald-50/85 border-emerald-200',
    glow: 'from-emerald-400/20 via-teal-300/10 to-emerald-400/20',
    barActive: 'bg-gradient-to-t from-emerald-600 to-emerald-400',
    barIdle: 'bg-emerald-400/70',
    dot: 'bg-emerald-500',
    label: 'text-emerald-800',
    orb: 'bg-emerald-500',
  },
  blue: {
    surface: 'bg-blue-50/85 border-blue-200',
    glow: 'from-blue-400/20 via-sky-300/10 to-blue-400/20',
    barActive: 'bg-gradient-to-t from-blue-600 to-sky-400',
    barIdle: 'bg-blue-400/70',
    dot: 'bg-blue-500',
    label: 'text-blue-800',
    orb: 'bg-blue-500',
  },
  amber: {
    surface: 'bg-amber-50/90 border-amber-200',
    glow: 'from-amber-400/20 via-orange-300/10 to-amber-400/20',
    barActive: 'bg-gradient-to-t from-amber-500 to-amber-300',
    barIdle: 'bg-amber-400/75',
    dot: 'bg-amber-500',
    label: 'text-amber-900',
    orb: 'bg-amber-500',
  },
}

interface WaveformBarProfile {
  idleScale: number
  keyframes: [number, number, number, number, number]
  duration: number
  delay: number
}

const FULL_BAR_PROFILES: ReadonlyArray<WaveformBarProfile> = [
  { idleScale: 0.24, keyframes: [0.24, 0.56, 0.3, 0.46, 0.24], duration: 1.05, delay: 0.0 },
  { idleScale: 0.3, keyframes: [0.3, 0.78, 0.36, 0.64, 0.3], duration: 0.92, delay: 0.12 },
  { idleScale: 0.38, keyframes: [0.38, 0.92, 0.44, 0.84, 0.38], duration: 0.84, delay: 0.24 },
  { idleScale: 0.34, keyframes: [0.34, 0.72, 0.96, 0.52, 0.34], duration: 0.98, delay: 0.08 },
  { idleScale: 0.44, keyframes: [0.44, 1.0, 0.48, 0.88, 0.44], duration: 0.78, delay: 0.2 },
  { idleScale: 0.48, keyframes: [0.48, 0.86, 1.0, 0.54, 0.48], duration: 0.88, delay: 0.32 },
  { idleScale: 0.42, keyframes: [0.42, 0.94, 0.42, 0.82, 0.42], duration: 0.82, delay: 0.16 },
  { idleScale: 0.36, keyframes: [0.36, 0.68, 0.94, 0.48, 0.36], duration: 0.96, delay: 0.28 },
  { idleScale: 0.38, keyframes: [0.38, 0.88, 0.42, 0.76, 0.38], duration: 0.86, delay: 0.06 },
  { idleScale: 0.28, keyframes: [0.28, 0.72, 0.34, 0.58, 0.28], duration: 0.94, delay: 0.18 },
  { idleScale: 0.24, keyframes: [0.24, 0.52, 0.28, 0.44, 0.24], duration: 1.08, delay: 0.3 },
]

const COMPACT_BAR_PROFILES: ReadonlyArray<WaveformBarProfile> = [
  { idleScale: 0.28, keyframes: [0.28, 0.68, 0.34, 0.54, 0.28], duration: 0.96, delay: 0.0 },
  { idleScale: 0.36, keyframes: [0.36, 0.88, 0.42, 0.72, 0.36], duration: 0.84, delay: 0.14 },
  { idleScale: 0.44, keyframes: [0.44, 1.0, 0.48, 0.84, 0.44], duration: 0.78, delay: 0.24 },
  { idleScale: 0.5, keyframes: [0.5, 0.82, 1.0, 0.56, 0.5], duration: 0.88, delay: 0.1 },
  { idleScale: 0.42, keyframes: [0.42, 0.94, 0.44, 0.78, 0.42], duration: 0.8, delay: 0.22 },
  { idleScale: 0.34, keyframes: [0.34, 0.82, 0.38, 0.66, 0.34], duration: 0.9, delay: 0.08 },
  { idleScale: 0.28, keyframes: [0.28, 0.64, 0.32, 0.5, 0.28], duration: 1.0, delay: 0.18 },
]

export interface VoiceWaveformProps {
  isActive?: boolean
  tone?: VoiceVisualizerTone
  compact?: boolean
  label?: string
  className?: string
}

/**
 * Multi-bar acoustic equalizer visualizer driven purely by staggered motion/react
 * keyframes so it never opens a competing microphone stream alongside SpeechRecognition.
 */
export const VoiceWaveform: FC<VoiceWaveformProps> = ({
  isActive = false,
  tone = 'blue',
  compact = false,
  label,
  className = '',
}) => {
  const shouldReduceMotion = Boolean(useReducedMotion())
  const palette = VOICE_TONE_STYLES[tone]
  const bars = compact ? COMPACT_BAR_PROFILES : FULL_BAR_PROFILES

  return (
    <div
      className={`relative overflow-hidden inline-flex items-center border transition-colors duration-200 ${
        compact
          ? `${label ? 'justify-between gap-2' : 'justify-center'} px-2.5 py-1.5 rounded-xl min-h-[38px]`
          : 'w-full justify-between gap-3 px-3.5 py-2.5 rounded-2xl'
      } ${
        isActive ? palette.surface : 'bg-slate-50/90 border-slate-200/90'
      } ${className}`.trim()}
    >
      {/* Ambient gradient glow behind active bars */}
      {isActive && (
        <motion.div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 bg-gradient-to-r ${palette.glow}`}
          animate={shouldReduceMotion ? { opacity: 0.75 } : { opacity: [0.45, 0.9, 0.45] }}
          transition={
            shouldReduceMotion
              ? { duration: 0.15 }
              : { duration: 1.8, repeat: Infinity, ease: 'easeInOut' }
          }
        />
      )}

      {(!compact || Boolean(label)) && (
        <div className="relative z-10 flex items-center gap-2 min-w-0">
          {!compact && (
            <span
              aria-hidden="true"
              className={`w-2 h-2 rounded-full shrink-0 transition-colors duration-200 ${
                isActive ? palette.dot : 'bg-slate-300'
              }`}
            />
          )}
          {label && (
            <span
              className={`truncate font-brand font-extrabold ${
                compact ? 'text-[11px]' : 'text-xs'
              } ${isActive ? palette.label : 'text-slate-600'}`}
            >
              {label}
            </span>
          )}
        </div>
      )}

      <div
        aria-hidden="true"
        className={`relative z-10 flex items-center shrink-0 ${
          compact ? 'h-4 gap-[3px]' : 'h-7 gap-1'
        }`}
      >
        {bars.map((bar, index) => {
          const barColor = isActive ? palette.barActive : palette.barIdle
          const animateTarget = isActive
            ? shouldReduceMotion
              ? { scaleY: bar.keyframes[1] * 0.78, opacity: 0.95 }
              : {
                  scaleY: bar.keyframes,
                  opacity: [0.76, 1, 0.84, 1, 0.76],
                }
            : { scaleY: bar.idleScale, opacity: 0.48 }

          const transitionConfig =
            isActive && !shouldReduceMotion
              ? {
                  duration: bar.duration,
                  delay: bar.delay,
                  repeat: Infinity,
                  ease: 'easeInOut' as const,
                }
              : {
                  duration: 0.24,
                  ease: 'easeOut' as const,
                  repeat: 0,
                }

          return (
            <motion.span
              key={index}
              className={`block rounded-full h-full ${
                compact ? 'w-[3px]' : 'w-1'
              } ${barColor}`}
              style={{ transformOrigin: 'center' }}
              initial={false}
              animate={animateTarget}
              transition={transitionConfig}
            />
          )
        })}
      </div>
    </div>
  )
}

export interface ThinkingOrbsProps {
  isActive?: boolean
  tone?: VoiceVisualizerTone
  label?: string
  size?: 'sm' | 'md'
  className?: string
}

const ORB_INDICES = [0, 1, 2] as const

/**
 * Compact 3-orb animated indicator paired with listening or audio playback status labels.
 */
export const ThinkingOrbs: FC<ThinkingOrbsProps> = ({
  isActive = true,
  tone = 'blue',
  label,
  size = 'sm',
  className = '',
}) => {
  const shouldReduceMotion = Boolean(useReducedMotion())
  const palette = VOICE_TONE_STYLES[tone]
  const dotSizeClass = size === 'md' ? 'w-2 h-2' : 'w-1.5 h-1.5'

  return (
    <span className={`inline-flex items-center gap-2 ${className}`.trim()}>
      <span aria-hidden="true" className="inline-flex items-center gap-1 shrink-0">
        {ORB_INDICES.map((idx) => (
          <motion.span
            key={idx}
            className={`block rounded-full ${dotSizeClass} ${palette.orb}`}
            initial={false}
            animate={
              isActive && !shouldReduceMotion
                ? {
                    y: [0, -3.5, 0],
                    opacity: [0.42, 1, 0.42],
                    scale: [0.88, 1.12, 0.88],
                  }
                : {
                    y: 0,
                    opacity: isActive ? 0.9 : 0.4,
                    scale: 1,
                  }
            }
            transition={
              isActive && !shouldReduceMotion
                ? {
                    duration: 0.9,
                    delay: idx * 0.16,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }
                : {
                    duration: 0.2,
                    ease: 'easeOut',
                    repeat: 0,
                  }
            }
          />
        ))}
      </span>
      {label && (
        <span className={`text-xs font-brand font-extrabold ${palette.label}`}>
          {label}
        </span>
      )}
    </span>
  )
}

export interface BorderBeamGlowProps {
  active?: boolean
  tone?: VoiceVisualizerTone
  duration?: number
  className?: string
}

const BORDER_BEAM_GRADIENTS: Record<VoiceVisualizerTone, string> = {
  amber:
    'conic-gradient(from 0deg, transparent 0deg, transparent 250deg, rgba(253, 230, 138, 0.45) 285deg, #FBBF24 318deg, rgba(255, 255, 255, 0.92) 340deg, rgba(253, 230, 138, 0.35) 356deg, transparent 360deg)',
  blue:
    'conic-gradient(from 0deg, transparent 0deg, transparent 250deg, rgba(186, 230, 253, 0.45) 285deg, #38BDF8 318deg, rgba(255, 255, 255, 0.92) 340deg, rgba(186, 230, 253, 0.35) 356deg, transparent 360deg)',
  emerald:
    'conic-gradient(from 0deg, transparent 0deg, transparent 250deg, rgba(167, 243, 208, 0.45) 285deg, #34D399 318deg, rgba(255, 255, 255, 0.92) 340deg, rgba(167, 243, 208, 0.35) 356deg, transparent 360deg)',
}

const BORDER_MASK_STYLE: CSSProperties = {
  padding: '2px',
  maskImage: 'linear-gradient(#fff 0 0), linear-gradient(#fff 0 0)',
  maskOrigin: 'content-box, border-box',
  maskClip: 'content-box, border-box',
  maskComposite: 'exclude',
  WebkitMaskImage: 'linear-gradient(#fff 0 0), linear-gradient(#fff 0 0)',
  WebkitMaskOrigin: 'content-box, border-box',
  WebkitMaskClip: 'content-box, border-box',
  WebkitMaskComposite: 'xor',
}

/**
 * Lightweight masked border shimmer overlay highlighting a featured card perimeter
 * without tinting interior surfaces or interfering with pointer events.
 */
export const BorderBeamGlow: FC<BorderBeamGlowProps> = ({
  active = true,
  tone = 'amber',
  duration = 7,
  className = '',
}) => {
  const shouldReduceMotion = Boolean(useReducedMotion())

  if (!active) return null

  return (
    <div
      aria-hidden="true"
      style={BORDER_MASK_STYLE}
      className={`pointer-events-none absolute -inset-[2px] rounded-[inherit] overflow-hidden flex items-center justify-center ${className}`.trim()}
    >
      {shouldReduceMotion ? (
        <div
          className="absolute inset-0 rounded-[inherit] opacity-80"
          style={{ background: BORDER_BEAM_GRADIENTS[tone] }}
        />
      ) : (
        <motion.div
          className="w-[1050px] h-[1050px] shrink-0"
          style={{ background: BORDER_BEAM_GRADIENTS[tone] }}
          animate={{ rotate: 360 }}
          transition={{
            duration,
            repeat: Infinity,
            ease: 'linear',
          }}
        />
      )}
    </div>
  )
}
