import { meraVoice } from '@/shared/services/meraVoice'
/**
 * [DOMAIN: AUDIO SERVICE & SOUNDSCAPE SYNTHESIZER]
 * Hardware & Web Audio API synthesizer driver for CodeAbroad.
 * Generates 100% royalty-free, mathematical background ambient soundscapes (Lo-Fi focus & Tokyo Zen)
 * and Merantalk tactile sound effects without requiring any external MP3 files.
 */

import axios from "axios"
import { api } from "@/shared/services/api"
import type { ApiResponse } from "@/shared/types/api"
import {
  SOUND_PRESETS,
  DEFAULT_MASTER_VOLUME,
  DEFAULT_BGM_VOLUME,
  UNIVERSAL_SOUNDSCAPE_CHORDS,
  JAPAN_SOUNDSCAPE_SCALE,
  type SoundEffectType,
  type SoundscapeTrack,
  type AudioPlaybackMode,
} from "@/shared/tokens/soundTokens"
import {
  sanitizeTextForSpeech,
  selectBestSpeechVoice,
  type SpeechFailureReason,
} from "@/shared/utils/speechUtils"

export { sanitizeTextForSpeech, type SpeechFailureReason }
export type { SoundEffectType, SoundscapeTrack, AudioPlaybackMode }

/**
 * Procedural BGM Soundscape Synthesizer.
 * Generates continuous mathematical ambient soundscapes for deep study focus.
 */
class SoundscapePlayer {
  private ctx: AudioContext
  private bgmGain: GainNode
  private track: SoundscapeTrack = 'universal'
  private intervalId: ReturnType<typeof setInterval> | null = null
  private chordIndex = 0

  constructor(ctx: AudioContext, destination: AudioNode, volume: number) {
    this.ctx = ctx
    this.bgmGain = ctx.createGain()
    this.bgmGain.gain.setValueAtTime(volume, ctx.currentTime)
    this.bgmGain.connect(destination)
  }

  public start(track: SoundscapeTrack) {
    this.stop()
    this.track = track
    this.playCycle()

    // Universal chill chords cycle every 6.5s; Japan zen koto cycles every 4.2s
    const intervalMs = track === 'japan' ? 4200 : 6500
    this.intervalId = setInterval(() => {
      this.playCycle()
    }, intervalMs)
  }

  private playCycle() {
    if (this.ctx.state === 'suspended') return

    if (this.track === 'japan') {
      this.playJapanNote()
    } else {
      this.playUniversalChord()
    }
  }

  /**
   * Universal Track: Ambient Lo-Fi 7th chords with warm analog low-pass filter.
   */
  private playUniversalChord() {
    const chords = UNIVERSAL_SOUNDSCAPE_CHORDS
    const chord = chords[this.chordIndex % chords.length]
    this.chordIndex++

    const now = this.ctx.currentTime
    const filter = this.ctx.createBiquadFilter()
    filter.type = 'lowpass'
    filter.frequency.setValueAtTime(420, now)

    const chordGain = this.ctx.createGain()
    chordGain.gain.setValueAtTime(0.0001, now)
    chordGain.gain.linearRampToValueAtTime(0.035, now + 1.6) // Breathing swell
    chordGain.gain.exponentialRampToValueAtTime(0.0001, now + 6.2) // Smooth tail

    filter.connect(chordGain)
    chordGain.connect(this.bgmGain)

    for (const freq of chord) {
      const osc = this.ctx.createOscillator()
      osc.type = 'sine'
      osc.frequency.setValueAtTime(freq, now)
      osc.connect(filter)
      osc.start(now)
      osc.stop(now + 6.2)
    }
  }

  /**
   * Japan Track: Meditative traditional Insen/Yo pentatonic scale (Koto & temple chime).
   */
  private playJapanNote() {
    const scale = JAPAN_SOUNDSCAPE_SCALE
    const now = this.ctx.currentTime

    // Pluck 2 harmonious pentatonic notes with gentle delay
    const note1 = scale[Math.floor(Math.random() * scale.length)]
    const note2 = scale[Math.floor(Math.random() * scale.length)]

    const notes = [
      { freq: note1, delay: 0 },
      { freq: note2, delay: 0.32 },
    ]

    for (const n of notes) {
      const osc = this.ctx.createOscillator()
      const gain = this.ctx.createGain()

      osc.type = 'triangle' // Crisp plucked koto harmonic
      osc.frequency.setValueAtTime(n.freq, now + n.delay)

      gain.gain.setValueAtTime(0.0001, now + n.delay)
      gain.gain.linearRampToValueAtTime(0.05, now + n.delay + 0.02)
      gain.gain.exponentialRampToValueAtTime(0.0001, now + n.delay + 2.8)

      osc.connect(gain)
      gain.connect(this.bgmGain)

      osc.start(now + n.delay)
      osc.stop(now + n.delay + 2.8)
    }
  }

  public setVolume(vol: number) {
    if (this.ctx.state !== 'closed') {
      this.bgmGain.gain.setValueAtTime(Math.max(0, Math.min(1, vol)), this.ctx.currentTime)
    }
  }

  public stop() {
    if (this.intervalId) {
      clearInterval(this.intervalId)
      this.intervalId = null
    }
  }
}

/**
 * AudioService (Driver Layer)
 * Manages Web Audio API context, master routing, and audio unlocking.
 */
class AudioService {
  private ctx: AudioContext | null = null
  private masterGain: GainNode | null = null
  private soundscape: SoundscapePlayer | null = null

  private mode: AudioPlaybackMode = 'all'
  private masterVolume: number = DEFAULT_MASTER_VOLUME
  private bgmVolume: number = DEFAULT_BGM_VOLUME
  private activeSoundscapeTrack: SoundscapeTrack = 'universal'
  private isUnlocked: boolean = false
  private isBgmActive: boolean = false
  private releaseVoice?: () => void
  private activeUtterance: SpeechSynthesisUtterance | null = null
  private activeHtmlAudio: HTMLAudioElement | null = null
  private resolvedAudioUrlCache = new Map<string, string>()
  private cloudTtsEnabled: boolean | null = null
  private cloudTtsUnavailableUntil: number = 0
  private speechSequenceId: number = 0
  private speechDispatchTimer: ReturnType<typeof setTimeout> | null = null
  private speechWatchdogTimer: ReturnType<typeof setTimeout> | null = null

  constructor() {
    this.setupAutoUnlock()
    this.setupVisibilityPause()
    this.warmUpSpeechVoices()
    this.warmUpCloudAudioStatus()
  }

  private warmUpCloudAudioStatus(): void {
    if (typeof window === 'undefined') return
    void api
      .get<ApiResponse<{ enabled?: boolean }>>('/audio/status', { timeout: 2500 })
      .then((res) => {
        const enabled = Boolean(res.data?.data?.enabled)
        this.cloudTtsEnabled = enabled
        if (!enabled) {
          this.cloudTtsUnavailableUntil = Date.now() + 5 * 60_000
        }
      })
      .catch(() => {
        // Keep null so dynamic lookup only pauses if /pronounce returns 503
      })
  }

  private warmUpSpeechVoices(): void {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return
    try {
      window.speechSynthesis.getVoices()
      window.speechSynthesis.addEventListener?.('voiceschanged', () => {
        window.speechSynthesis.getVoices()
      })
    } catch {
      // Ignore browser restrictions on speechSynthesis
    }
  }

  private clearSpeechTimers(): void {
    if (this.speechDispatchTimer !== null) {
      clearTimeout(this.speechDispatchTimer)
      this.speechDispatchTimer = null
    }
    if (this.speechWatchdogTimer !== null) {
      clearTimeout(this.speechWatchdogTimer)
      this.speechWatchdogTimer = null
    }
  }

  private isAuthRoute(): boolean {
    if (typeof window === 'undefined') return false
    const p = window.location.pathname
    return p === '/login' || p === '/register'
  }

  private setupVisibilityPause(): void {
    if (typeof document === 'undefined') return
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        meraVoice.stop()
        this.soundscape?.stop()
        if (this.ctx && this.ctx.state === 'running') {
          void this.ctx.suspend().catch(() => {})
        }
      } else if (this.isUnlocked && this.isBgmActive && this.mode === 'all' && !this.isAuthRoute()) {
        if (this.ctx && this.ctx.state === 'suspended') {
          void this.ctx.resume().then(() => {
            if (this.isBgmActive && this.mode === 'all' && !this.isAuthRoute()) {
              this.playBgm(this.activeSoundscapeTrack)
            }
          }).catch(() => {})
        }
      }
    })
  }

  /**
   * Registers user interaction listeners to unblock browser autoplay restrictions,
   * re-arming automatically if resume() is rejected or stays suspended.
   */
  private setupAutoUnlock(): void {
    if (typeof window === 'undefined') return

    const unlockHandler = async () => {
      await this.unlock()
      if (this.isUnlocked) {
        window.removeEventListener('pointerdown', unlockHandler)
        window.removeEventListener('keydown', unlockHandler)
      }
    }

    window.addEventListener('pointerdown', unlockHandler, { passive: true })
    window.addEventListener('keydown', unlockHandler, { passive: true })
  }

  /**
   * Lazily initializes and resumes the Web Audio Context on user gesture.
   */
  public async unlock(): Promise<void> {
    const ctx = this.getContext()
    if (ctx && ctx.state === 'suspended') {
      try {
        await ctx.resume()
        if ((ctx.state as AudioContextState) === 'running') {
          this.isUnlocked = true
          if (this.isBgmActive && this.mode === 'all' && !this.isAuthRoute()) {
            this.playBgm(this.activeSoundscapeTrack)
          }
        }
      } catch {
        // Ignored if user has not interacted with document yet; listener remains armed
      }
    } else if (ctx && ctx.state === 'running') {
      this.isUnlocked = true
      if (this.isBgmActive && this.mode === 'all' && !this.isAuthRoute()) {
        this.playBgm(this.activeSoundscapeTrack)
      }
    }
  }

  private getContext(): AudioContext | null {
    if (typeof window === 'undefined') return null

    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext

      if (!AudioCtx) return null

      this.ctx = new AudioCtx()
      this.masterGain = this.ctx.createGain()
      this.masterGain.gain.setValueAtTime(
        this.mode === 'muted' ? 0 : this.masterVolume,
        this.ctx.currentTime
      )
      this.masterGain.connect(this.ctx.destination)

      this.soundscape = new SoundscapePlayer(this.ctx, this.masterGain, this.bgmVolume)
    }

    if (this.ctx.state === 'suspended') {
      void this.ctx.resume().catch(() => {})
    }

    return this.ctx
  }

  /**
   * Plays a Merantalk procedural tactile sound effect.
   */
  public play(type: SoundEffectType, volumeMultiplier = 1): void {
    if (this.mode === 'muted') return

    const config = SOUND_PRESETS[type]
    if (!config) return

    const ctx = this.getContext()
    if (!ctx || !this.masterGain) return

    const baseTime = ctx.currentTime

    for (const step of config.steps) {
      try {
        const startTime = baseTime + (step.delay || 0)
        const stopTime = startTime + step.duration

        const osc = ctx.createOscillator()
        const gain = ctx.createGain()

        osc.type = step.type || 'sine'
        osc.frequency.setValueAtTime(step.freq, startTime)

        if (step.targetFreq) {
          if (step.rampType === 'linear') {
            osc.frequency.linearRampToValueAtTime(step.targetFreq, stopTime)
          } else {
            osc.frequency.exponentialRampToValueAtTime(
              Math.max(step.targetFreq, 0.01),
              stopTime
            )
          }
        }

        const peakGain = Math.max(step.gain * config.volume * volumeMultiplier, 0.0001)
        gain.gain.setValueAtTime(0.0001, startTime)
        gain.gain.linearRampToValueAtTime(peakGain, startTime + 0.008)
        gain.gain.exponentialRampToValueAtTime(0.0001, stopTime)

        osc.connect(gain)
        gain.connect(this.masterGain)

        osc.start(startTime)
        osc.stop(stopTime)
      } catch {
        // Graceful failover
      }
    }
  }

  /**
   * Starts ambient background soundscape (Lo-Fi or Tokyo Zen).
   */
  public playBgm(track: SoundscapeTrack = 'universal'): void {
    this.activeSoundscapeTrack = track
    this.isBgmActive = true
    if (!this.isUnlocked || this.mode !== 'all' || this.isAuthRoute()) return

    const ctx = this.getContext()
    if (!ctx || !this.soundscape) return

    this.soundscape.start(track)
  }

  /**
   * Stops ambient background soundscape.
   */
  public stopBgm(): void {
    this.isBgmActive = false
    if (this.soundscape) {
      this.soundscape.stop()
    }
  }

  /**
   * Updates playback mode ('all' | 'sfx_only' | 'muted').
   */
  public setMode(mode: AudioPlaybackMode): void {
    this.mode = mode

    if (this.ctx && this.masterGain) {
      this.masterGain.gain.setValueAtTime(
        mode === 'muted' ? 0 : this.masterVolume,
        this.ctx.currentTime
      )
    }

    if (mode === 'all') {
      if (this.isUnlocked && this.isBgmActive && !this.isAuthRoute()) {
        this.playBgm(this.activeSoundscapeTrack)
      }
    } else {
      if (this.soundscape) {
        this.soundscape.stop()
      }
      if (mode === 'muted') {
        this.stopSpeech()
      }
    }
  }

  public setMasterVolume(vol: number): void {
    this.masterVolume = Math.max(0, Math.min(1, vol))
    if (this.ctx && this.masterGain && this.mode !== 'muted') {
      this.masterGain.gain.setValueAtTime(this.masterVolume, this.ctx.currentTime)
    }
  }

  public setBgmVolume(vol: number): void {
    this.bgmVolume = Math.max(0, Math.min(1, vol))
    if (this.soundscape) {
      this.soundscape.setVolume(this.bgmVolume)
    }
  }

  public getIsUnlocked(): boolean {
    return this.isUnlocked
  }

  // ── Tactile Convenience API Aliases ──
  public playPop(): void {
    this.play('node_tap')
  }

  public playSuccess(): void {
    this.play('quest_start')
  }

  public playLevelUp(): void {
    this.play('trophy_tap')
  }

  public playError(): void {
    this.play('node_locked')
  }

  public playWhoosh(): void {
    this.play('track_change')
  }

  public playCoinJingle(): void {
    this.play('gem_collect')
  }

  public playChestClaim(): void {
    this.play('gem_collect')
  }

  public playRewardClaim(): void {
    this.play('gem_collect')
  }

  public playStreakFlame(): void {
    this.play('streak_ignite')
  }

  public playFanfare(): void {
    this.play('quest_complete')
  }

  /**
   * Plays a soft filtered white-noise sweep evoking physical cards sliding or flipping.
   */
  private playNoiseSweep(durationSec: number, startHz: number, endHz: number, peakGain: number): void {
    if (this.mode === 'muted') return
    const ctx = this.getContext()
    if (!ctx || !this.masterGain) return

    try {
      const sampleCount = Math.max(1, Math.floor(ctx.sampleRate * durationSec))
      const buffer = ctx.createBuffer(1, sampleCount, ctx.sampleRate)
      const data = buffer.getChannelData(0)
      for (let i = 0; i < sampleCount; i++) {
        data[i] = Math.random() * 2 - 1
      }

      const source = ctx.createBufferSource()
      source.buffer = buffer

      const now = ctx.currentTime
      const filter = ctx.createBiquadFilter()
      filter.type = 'bandpass'
      filter.Q.setValueAtTime(1.5, now)
      filter.frequency.setValueAtTime(startHz, now)
      filter.frequency.exponentialRampToValueAtTime(endHz, now + durationSec)

      const gain = ctx.createGain()
      gain.gain.setValueAtTime(0.0001, now)
      gain.gain.linearRampToValueAtTime(peakGain, now + durationSec * 0.28)
      gain.gain.exponentialRampToValueAtTime(0.0001, now + durationSec)

      source.connect(filter)
      filter.connect(gain)
      gain.connect(this.masterGain)

      source.start(now)
      source.stop(now + durationSec)
    } catch {
      // Degrade gracefully when AudioContext is not yet unlocked
    }
  }

  public playCardSlide(): void {
    this.playNoiseSweep(0.11, 750, 1850, 0.11)
  }

  public playCardFlip(): void {
    this.playNoiseSweep(0.075, 1350, 2600, 0.085)
  }

  private stopActiveHtmlAudio(): void {
    const htmlAudio = this.activeHtmlAudio
    if (htmlAudio) {
      htmlAudio.onended = null
      htmlAudio.onerror = null
      htmlAudio.pause()
      this.activeHtmlAudio = null
    }
  }

  private playResolvedAudioURL(
    url: string,
    rate: number,
    seq: number,
    onEnd?: () => void,
    onFallback?: () => void
  ): void {
    if (typeof Audio === 'undefined' || seq !== this.speechSequenceId) {
      onFallback?.()
      return
    }
    this.stopActiveHtmlAudio()
    const audio = new Audio(url)
    audio.volume = Math.max(0, Math.min(1, this.masterVolume))
    if (rate > 0) {
      audio.playbackRate = rate
      audio.preservesPitch = true
    }
    this.activeHtmlAudio = audio

    let fallbackCalled = false
    const triggerFallback = () => {
      if (fallbackCalled || seq !== this.speechSequenceId) return
      fallbackCalled = true
      if (this.activeHtmlAudio === audio) {
        this.activeHtmlAudio = null
      }
      onFallback?.()
    }

    audio.onended = () => {
      if (this.activeHtmlAudio === audio) {
        this.activeHtmlAudio = null
      }
      if (seq === this.speechSequenceId && !fallbackCalled) {
        onEnd?.()
      }
    }
    audio.onerror = triggerFallback
    void audio.play().catch(triggerFallback)
  }

  private async fetchCloudPronunciationURL(text: string, lang: string): Promise<string | null> {
    if (Date.now() < this.cloudTtsUnavailableUntil) {
      return null
    }
    const cacheKey = `${lang.toLowerCase()}|${text}`
    const cached = this.resolvedAudioUrlCache.get(cacheKey)
    if (cached) {
      return cached
    }
    try {
      const res = await api.get<ApiResponse<{ audio_url?: string }>>('/audio/pronounce', {
        params: { text, lang },
        timeout: 2500,
      })
      const audioURL = res.data?.data?.audio_url?.trim()
      if (res.data?.success && audioURL) {
        if (this.resolvedAudioUrlCache.size >= 500) {
          const oldestKey = this.resolvedAudioUrlCache.keys().next().value
          if (oldestKey !== undefined) {
            this.resolvedAudioUrlCache.delete(oldestKey)
          }
        }
        this.resolvedAudioUrlCache.set(cacheKey, audioURL)
        this.cloudTtsEnabled = true
        return audioURL
      }
      return null
    } catch (err: unknown) {
      if (axios.isAxiosError(err)) {
        const status = err.response?.status
        const payload = err.response?.data as { code?: string; error?: { code?: string } } | undefined
        const code = payload?.code || payload?.error?.code
        if (status === 503 || code === 'AUDIO_TTS_UNAVAILABLE') {
          this.cloudTtsUnavailableUntil = Date.now() + 5 * 60_000
        }
      }
      return null
    }
  }

  /**
   * Synthesizes language pronunciation via CDN audio first (pre-seeded URL or /api/v1/audio/pronounce),
   * falling back seamlessly to hardened Web Speech API with Chromium quirks & missing-voice detection.
   */
  public speakLanguage(
    text: string,
    lang = 'ja-JP',
    onEnd?: () => void,
    onError?: (reason?: SpeechFailureReason) => void,
    rate = 0.88,
    audioUrl?: string
  ): void {
    this.releaseVoice?.()
    this.clearSpeechTimers()
    this.speechSequenceId += 1
    const seq = this.speechSequenceId
    this.activeUtterance = null
    this.stopActiveHtmlAudio()

    const spokenText = sanitizeTextForSpeech(text, lang)
    if (!spokenText && !audioUrl) {
      onEnd?.()
      return
    }
    if (this.mode === 'muted') {
      onEnd?.()
      return
    }

    const release = meraVoice.hold()
    this.releaseVoice = release
    const finish = onEnd
    const fail = onError
    onEnd = () => { release(); finish?.() }
    onError = reason => { release(); fail?.(reason) }

    const startWebSpeechFallback = () => {
      if (seq !== this.speechSequenceId) return
      if (!spokenText) {
        onError?.('playback_error')
        return
      }
      this.speakViaWebSpeech(spokenText, lang, seq, rate, onEnd, onError)
    }

    const directOrCachedURL =
      audioUrl?.trim() ||
      (spokenText ? this.resolvedAudioUrlCache.get(`${lang.toLowerCase()}|${spokenText}`) : undefined)

    if (directOrCachedURL) {
      this.playResolvedAudioURL(directOrCachedURL, rate, seq, onEnd, startWebSpeechFallback)
      return
    }

    if (spokenText && this.cloudTtsEnabled !== false && Date.now() >= this.cloudTtsUnavailableUntil) {
      void this.fetchCloudPronunciationURL(spokenText, lang).then((resolvedURL) => {
        if (seq !== this.speechSequenceId) return
        if (resolvedURL) {
          this.playResolvedAudioURL(resolvedURL, rate, seq, onEnd, startWebSpeechFallback)
          return
        }
        startWebSpeechFallback()
      })
      return
    }

    startWebSpeechFallback()
  }

  private speakViaWebSpeech(
    spokenText: string,
    lang: string,
    seq: number,
    rate: number,
    onEnd?: () => void,
    onError?: (reason?: SpeechFailureReason) => void
  ): void {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      onError?.('unsupported')
      return
    }

    const synth = window.speechSynthesis

    const dispatchSpeak = (waitedForVoices: boolean) => {
      if (seq !== this.speechSequenceId) return

      try {
        const voices = synth.getVoices()
        if (voices.length === 0 && !waitedForVoices) {
          let resolved = false
          const retryOnce = () => {
            if (resolved) return
            resolved = true
            synth.removeEventListener?.('voiceschanged', retryOnce)
            dispatchSpeak(true)
          }
          synth.addEventListener?.('voiceschanged', retryOnce)
          this.speechDispatchTimer = setTimeout(retryOnce, 220)
          return
        }

        const matchedVoice = selectBestSpeechVoice(voices, lang)
        // If browser already loaded voices and lacks any voice for this language,
        // Chromium falls back to the English/OS default voice and outputs silence for non-Latin text.
        if (voices.length > 0 && !matchedVoice) {
          onError?.('missing_voice')
          return
        }
        if (voices.length === 0) {
          onError?.('missing_voice')
          return
        }
        const utterance = new SpeechSynthesisUtterance(spokenText)
        utterance.lang = lang
        utterance.rate = rate
        utterance.pitch = 1.05
        utterance.volume = Math.max(0, Math.min(1, this.masterVolume))
        if (matchedVoice) {
          utterance.voice = matchedVoice
        }

        // Retain reference on instance so Chromium GC does not drop callbacks mid-speech
        this.activeUtterance = utterance

        let didStart = false
        let settled = false
        let dispatchedAt = Date.now()

        const settleSuccess = () => {
          if (settled) return
          settled = true
          this.clearSpeechTimers()
          if (this.activeUtterance === utterance) {
            this.activeUtterance = null
          }
          onEnd?.()
        }

        const settleFailure = (reason: SpeechFailureReason) => {
          if (settled) return
          settled = true
          this.clearSpeechTimers()
          if (this.activeUtterance === utterance) {
            this.activeUtterance = null
          }
          onError?.(reason)
        }

        utterance.onstart = () => {
          if (seq !== this.speechSequenceId) return
          didStart = true
          dispatchedAt = Date.now()
          if (this.speechWatchdogTimer !== null) {
            clearTimeout(this.speechWatchdogTimer)
            this.speechWatchdogTimer = null
          }
        }

        utterance.onend = () => {
          if (seq !== this.speechSequenceId || settled) return
          // Chromium/Edge often finishes an unvoiced utterance immediately without firing onerror
          if (!didStart && !matchedVoice && Date.now() - dispatchedAt < 80) {
            settleFailure('missing_voice')
            return
          }
          settleSuccess()
        }

        utterance.onerror = (event) => {
          if (seq !== this.speechSequenceId || settled) return
          if (event.error === 'canceled' || event.error === 'interrupted') {
            settleSuccess()
            return
          }
          settleFailure(matchedVoice ? 'playback_error' : 'missing_voice')
        }

        if (!matchedVoice) {
          this.speechWatchdogTimer = setTimeout(() => {
            if (seq !== this.speechSequenceId || settled || didStart) return
            if (!synth.speaking) {
              try {
                synth.cancel()
              } catch {
                // Ignore cancel errors on unsupported browsers
              }
              settleFailure('missing_voice')
            }
          }, 900)
        }

        if (synth.paused) {
          synth.resume()
        }
        dispatchedAt = Date.now()
        synth.speak(utterance)
      } catch {
        settleFallback(onError)
      }
    }

    // Chromium can drop a newly spoken utterance if invoked in the same tick as cancel()
    if (synth.speaking || synth.pending || synth.paused) {
      try {
        synth.cancel()
      } catch {
        // Ignore cancel errors
      }
      this.speechDispatchTimer = setTimeout(() => dispatchSpeak(false), 50)
      return
    }

    dispatchSpeak(false)
  }

  public speakJapanese(
    text: string,
    onEnd?: () => void,
    onError?: (reason?: SpeechFailureReason) => void
  ): void {
    this.speakLanguage(text, 'ja-JP', onEnd, onError)
  }

  public playSpeech(text: string, lang = 'ja-JP'): void {
    this.speakLanguage(text, lang)
  }

  public stopSpeech(): void {
    this.releaseVoice?.()
    this.speechSequenceId += 1
    this.clearSpeechTimers()
    this.activeUtterance = null
    this.stopActiveHtmlAudio()
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      try {
        window.speechSynthesis.cancel()
      } catch {
        // Ignore browser errors during cleanup
      }
    }
  }
}

function settleFallback(onError?: (reason?: SpeechFailureReason) => void): void {
  onError?.('playback_error')
}

export const audioService = new AudioService()
