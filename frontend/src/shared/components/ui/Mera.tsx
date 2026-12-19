import { meraVoice } from '@/shared/services/meraVoice'
import { useAudioStore } from '@/shared/store/audioStore'
import { useEffect, useState } from 'react'
import { MERA_MASCOT_IMAGES } from '@/shared/assets/meraMascots'
import { triggerHaptic } from '@/shared/utils/haptics'
import { playSound } from '@/shared/utils/sound'
import { useMeraRig } from './useMeraRig'
import './Mera.css'

export type MeraPose =
  | 'idle'
  | 'happy'
  | 'confused'
  | 'cheer'
  | 'laugh'
  | 'win'
  | 'proud'
  | 'sleep'
  | 'cry'
  | 'curious'
  | 'surprise'
  | 'shy'

interface MeraProps {
  pose: MeraPose
  className: string
  interactive?: boolean
  canNap?: boolean
  keepSmile?: boolean
  onClick?: () => void
  voice?: boolean
  locale?: string
  phrase?: string
  preview?: { svg?: string; buffer?: ArrayBuffer; speed: number }
}

const art = MERA_MASCOT_IMAGES.idle
// A distinct URL prevents Chromium from reusing the animated picture source.
const still = art + (art.includes('?') ? '&still' : '?still')

export function Mera({
  pose,
  className,
  interactive,
  canNap,
  keepSmile = false,
  onClick,
  voice = false,
  locale,
  phrase,
  preview,
}: MeraProps) {
  const [rest, setRest] = useState<MeraPose | null>(null)
  const [shy, setShy] = useState(false)
  const [landed, setLanded] = useState(false)

  useEffect(() => {
    if (!canNap) return
    let timer: number
    let look: number
    function wake() {
      setRest(null)
      window.clearTimeout(look)
      look = window.setTimeout(() => setRest('curious'), 15000)
      window.clearTimeout(timer)
      timer = window.setTimeout(() => setRest('sleep'), 60000)
    }
    wake()
    const events = ['pointerdown', 'keydown', 'scroll', 'focus']
    events.forEach((event) => window.addEventListener(event, wake, true))
    return () => {
      window.clearTimeout(timer)
      window.clearTimeout(look)
      events.forEach((event) => window.removeEventListener(event, wake, true))
    }
  }, [canNap])

  useEffect(() => {
    if (!shy) return
    const timer = window.setTimeout(() => setShy(false), 1500)
    return () => window.clearTimeout(timer)
  }, [shy])

  const current = shy ? 'shy' : canNap && rest ? rest : pose === 'happy' && landed ? 'idle' : pose
  const canvas = useMeraRig(current, !preview?.svg, preview?.buffer)
  useEffect(() => {
    if (!shy && (!voice || landed || (canNap && rest))) return
    let cancel: (() => void) | undefined
    const timer = window.setTimeout(
      () => {
        const target = canvas.current
        if (!target || !target.getClientRects().length) return
        const speech = useAudioStore.getState().autoPlayVoice ? locale : undefined
        cancel = meraVoice.play(current, speech, false, undefined, shy ? undefined : phrase)
      },
      current === 'win' ? 260 : 80,
    )
    return () => {
      window.clearTimeout(timer)
      cancel?.()
    }
  }, [canvas, current, landed, locale, phrase, shy, voice, canNap, rest])
  const source = preview?.svg ?? art
  useEffect(() => {
    if (!preview) return
    const host = canvas.current?.closest('[data-mera]')
    host?.getAnimations({ subtree: true }).forEach((animation) => {
      animation.playbackRate = preview.speed
    })
  }, [canvas, current, preview])
  const fragment = current === 'happy' ? 'mera' : current
  const picture = (
    <span className="relative block size-full" data-mera={current}>
      <span
        className="mera-art block size-full"
        onAnimationEnd={
          current === 'happy' && !preview && !keepSmile ? () => setLanded(true) : undefined
        }
      >
        <picture className="block size-full">
          <source media="(prefers-reduced-motion: reduce)" srcSet={`${still}#${fragment}-still`} />
          <img
            alt=""
            className="size-full object-contain"
            src={current === 'idle' ? source : `${source}#${fragment}`}
          />
        </picture>
        <canvas
          aria-hidden="true"
          ref={canvas}
          className="pointer-events-none absolute inset-0 size-full"
        />
      </span>
      {current === 'win' &&
        Array.from({ length: 16 }, (_, i) => (
          <i
            key={i}
            aria-hidden="true"
            style={{ left: `${((i * 37) % 130) - 15}%`, animationDelay: `${i * 41}ms` }}
          />
        ))}
    </span>
  )

  const classes = `relative block shrink-0 ${className}`
  if (!interactive) return <span className={classes}>{picture}</span>
  return (
    <button
      type="button"
      aria-label="Sapa Mera"
      className={`${classes} cursor-pointer rounded-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-700`}
      onClick={(event) => {
        event.stopPropagation()
        triggerHaptic('tap')
        playSound('node_tap')
        setShy(true)
        onClick?.()
      }}
    >
      {picture}
    </button>
  )
}
