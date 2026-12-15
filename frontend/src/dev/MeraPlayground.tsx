import { useEffect, useRef, useState } from 'react'
import {
  ArrowClockwise,
  SpeakerHigh,
  SpeakerSlash,
  Waveform,
  Lightning,
  Sparkle,
  DeviceMobile,
  Monitor,
  DeviceTablet,
  Check,
  X,
  Trophy,
  Fire,
} from '@phosphor-icons/react'
import { Mera, type MeraPose } from '@/shared/components/ui/Mera'
import { MERA_MASCOT_IMAGES } from '@/shared/assets/meraMascots'
import { initialFeedback, reactToAnswer } from '@/features/exercise/utils/meraFeedback'
import { useAudioStore } from '@/shared/store/audioStore'
import { meraVoice } from '@/shared/services/meraVoice'
import { previewAssets } from './previewAssets'
import './playground.css'

const names = {
  idle: 'Tenang',
  happy: 'Senang',
  curious: 'Penasaran',
  surprise: 'Kaget',
  cheer: 'Semangat',
  sleep: 'Mengantuk',
  cry: 'Menangis',
  proud: 'Bangga',
  confused: 'Bingung',
  laugh: 'Tertawa',
  shy: 'Malu',
  win: 'Menang',
} satisfies Record<MeraPose, string>
const poses = Object.keys(names) as MeraPose[]
const devices = [
  ['HP', 360, DeviceMobile],
  ['Tablet', 768, DeviceTablet],
  ['Desktop', 1180, Monitor],
] as const

export default function MeraPlayground() {
  const [pose, setPose] = useState<MeraPose>('idle')
  const [take, setTake] = useState(0)
  const [feedback, setFeedback] = useState(initialFeedback)
  const [width, setWidth] = useState(0)
  const [bounds, setBounds] = useState([0, 0])
  const height = width === 360 ? 740 : width === 768 ? 1024 : 780
  const scale = width ? Math.min(bounds[0] / width, (bounds[1] - 96) / height) : 1
  const [renderer, setRenderer] = useState('Rive')
  const [assets, setAssets] = useState<Awaited<ReturnType<typeof previewAssets>>>({ speed: 1 })
  const [sample, setSample] = useState<0 | 1 | 2>(0)
  const [sound, setSound] = useState(true)
  const [status, setStatus] = useState('SVG')
  const [error, setError] = useState('')
  const request = useRef(0)
  const stage = useRef<HTMLDivElement>(null)
  const enabled = useAudioStore(
    (s) => s.meraEnabled && s.meraVolume > 0 && s.masterVolume > 0 && s.audioMode === 'all',
  )

  useEffect(() => {
    const el = stage.current!
    const update = () => setStatus(el.querySelector('[data-rendered]') ? 'Rive' : 'SVG')
    const observer = new MutationObserver(update)
    const resize = new ResizeObserver(([{ contentRect: r }]) => setBounds([r.width, r.height]))
    resize.observe(el)
    observer.observe(el, {
      subtree: true,
      attributes: true,
      attributeFilter: ['data-rendered'],
      childList: true,
    })
    update()
    return () => {
      resize.disconnect()
      observer.disconnect()
      meraVoice.stop()
    }
  }, [])

  async function configure(engine: string, rate: number) {
    const id = ++request.current
    try {
      const next = await previewAssets(engine, rate)
      if (id !== request.current) return
      setError('')
      setRenderer(engine)
      setAssets(next)
      setTake((n) => n + 1)
    } catch {
      if (id === request.current) setError('Pratinjau gagal dimuat. Coba kecepatan normal.')
    }
  }
  function play(next: MeraPose, variant = sample) {
    setPose(next)
    setSample(variant)
    setTake((n) => n + 1)
    if (sound && enabled) meraVoice.play(next, undefined, true, variant)
  }
  function answer(correct: boolean, seconds = 5) {
    const next = reactToAnswer(feedback, correct, seconds)
    setFeedback(next)
    play(next.pose)
  }
  return (
    <main className="mera-lab">
      <header>
        <div className="flex items-center gap-3">
          <span className="lab-mark">
            <Sparkle weight="fill" size={24} />
          </span>
          <h1>Mera Playground</h1>
        </div>
        <span className="lab-tag">DEV</span>
      </header>
      <div className="lab-grid">
        <section className="lab-preview">
          <div className="lab-bar">
            <div className="lab-toggle">
              {['Rive', 'SVG'].map((engine) => (
                <button
                  key={engine}
                  aria-pressed={renderer === engine}
                  onClick={() => configure(engine, assets.speed)}
                >
                  {engine}
                </button>
              ))}
            </div>
            <div className="lab-toggle">
              {devices.map(([label, w, Icon]) => (
                <button
                  key={w}
                  title={label}
                  aria-label={label}
                  aria-pressed={width === w}
                  onClick={() => setWidth(width === w ? 0 : w)}
                >
                  <Icon weight="bold" size={19} />
                </button>
              ))}
            </div>
          </div>
          <div className="lab-view" ref={stage}>
            <span className="lab-status">{status} aktif</span>
            <button className="lab-reset" onClick={() => play(pose)} aria-label="Putar ulang">
              <ArrowClockwise size={21} weight="bold" />
            </button>
            <div
              className={width ? 'lab-device framed' : 'lab-device'}
              style={
                width
                  ? { width, height, transform: 'scale(' + Math.max(0, scale) + ')' }
                  : undefined
              }
            >
              <div className="lab-sky">
                <Sparkle weight="fill" size={32} />
                <Sparkle weight="fill" size={18} />
                <Sparkle weight="fill" size={22} />
                <Mera key={take} className="lab-actor" pose={pose} preview={assets} />
              </div>
            </div>
            <h2 aria-live="polite">
              {names[pose]}
              {width > 0 && (
                <small>
                  {' '}
                  · {width} × {height}
                </small>
              )}
            </h2>
          </div>
          <div className="lab-bar">
            <strong>Kecepatan</strong>
            <div className="lab-toggle">
              {[0.5, 1, 1.5, 2].map((rate) => (
                <button
                  key={rate}
                  aria-pressed={assets.speed === rate}
                  onClick={() => configure(renderer, rate)}
                >
                  {rate}×
                </button>
              ))}
            </div>
          </div>
          {error && <p role="alert">{error}</p>}
        </section>
        <div className="lab-controls">
          <section>
            <h2>
              <Sparkle weight="fill" />
              Ekspresi <small>12</small>
            </h2>
            <div className="lab-poses">
              {poses.map((p) => (
                <button key={p} aria-pressed={p === pose} onClick={() => play(p)}>
                  <img
                    alt=""
                    src={MERA_MASCOT_IMAGES.idle + '#' + (p === 'happy' ? 'mera' : p) + '-still'}
                  />
                  {names[p]}
                </button>
              ))}
            </div>
          </section>
          <section>
            <h2>
              <Waveform weight="bold" />
              Suara Mera
              <button
                className="lab-muted"
                disabled={!enabled}
                aria-label="Suara pratinjau"
                aria-pressed={enabled && sound}
                onClick={() => {
                  meraVoice.stop()
                  setSound(!sound)
                }}
              >
                {enabled && sound ? <SpeakerHigh /> : <SpeakerSlash />}
              </button>
            </h2>
            <div className="lab-row">
              {([0, 1, 2] as const).map((v) => (
                <button
                  key={v}
                  disabled={!enabled || !sound}
                  aria-pressed={sample === v}
                  onClick={() => {
                    setSample(v)
                    meraVoice.play(pose, undefined, true, v)
                  }}
                >
                  Variasi {v + 1}
                </button>
              ))}
            </div>
            {!enabled && <p>Aktifkan Suara Mera dan mode BGM &amp; SFX di pengaturan.</p>}
          </section>
        </div>
        <section className="lab-sim">
          <h2>
            <Lightning weight="fill" />
            Simulasi latihan <small aria-live="polite">Combo {feedback.combo}×</small>
          </h2>
          <div className="lab-row">
            <button onClick={() => answer(true)}>
              <Check />
              Benar
            </button>
            <button onClick={() => answer(true, 1)}>
              <Lightning />
              Cepat
            </button>
            <button onClick={() => answer(false)}>
              <X />
              Salah
            </button>
            <button
              onClick={() => {
                setFeedback({ combo: 3, misses: 0, pose: 'cheer' })
                play('cheer')
              }}
            >
              <Lightning />
              Combo 3×
            </button>
            <button
              onClick={() => {
                setFeedback({ combo: 5, misses: 0, pose: 'laugh' })
                play('laugh')
              }}
            >
              <Lightning />
              Combo 5×
            </button>
            <button onClick={() => play('proud')}>
              <Fire />
              Streak
            </button>
            <button
              onClick={() => {
                setFeedback(initialFeedback)
                play('win')
              }}
            >
              <Trophy />
              Selesai
            </button>
          </div>
        </section>
      </div>
    </main>
  )
}
