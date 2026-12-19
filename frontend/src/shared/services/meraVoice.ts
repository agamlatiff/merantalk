import type { MeraPose } from '@/shared/components/ui/Mera'

const praise: Record<string, string> = {
  ja: 'すごい！',
  en: 'Awesome!',
  fr: 'Bravo !',
  de: 'Super!',
  zh: '太棒了！',
}

// One shared channel. Material playback and recognition always take precedence.
class MeraVoice {
  private player?: HTMLAudioElement
  private spoken?: SpeechSynthesisUtterance
  private blockers = new Set<symbol>()
  private variants = new Map<MeraPose, number>()
  private lastStart = -Infinity
  private volume = 0
  private gain = 1

  setVolume(volume: number) {
    this.volume = Math.max(0, Math.min(1, volume))
    if (!this.volume) this.stop()
    else if (this.player) this.player.volume = this.volume * this.gain
  }

  hold() {
    const token = Symbol()
    this.blockers.add(token)
    this.stop()
    return () => {
      this.blockers.delete(token)
    }
  }

  stop() {
    this.player?.pause()
    this.player = undefined
    if (this.spoken) {
      this.spoken = undefined
      window.speechSynthesis?.cancel()
    }
  }

  play(pose: MeraPose, locale?: string, preview = false, sample?: 0 | 1 | 2, phrase?: string) {
    const now = performance.now()
    const synth = window.speechSynthesis
    if (!this.volume || document.hidden || this.blockers.size || synth?.speaking || synth?.pending)
      return
    if (!preview && now - this.lastStart < 1250) return
    this.stop()
    this.lastStart = now
    const variant = sample ?? (this.variants.get(pose) ?? 0) % 3
    if (sample === undefined) this.variants.set(pose, variant + 1)
    const player = new Audio(`/audio/mera/${pose}-${variant}.mp3`)
    this.player = player
    // Reserve the full user-selected volume for celebrations and sample previews.
    this.gain = preview || pose === 'win' ? 1 : pose === 'cheer' || pose === 'laugh' ? 0.92 : 0.78
    player.volume = this.volume * this.gain
    let praiseWord: SpeechSynthesisUtterance | undefined
    const clear = () => {
      if (this.player === player) this.player = undefined
    }
    player.onended = () => {
      if (this.player !== player) return
      clear()
      if (
        (!phrase && pose !== 'win') ||
        !locale ||
        !synth ||
        synth.speaking ||
        synth.pending ||
        document.hidden
      )
        return
      const lang = locale.split('-')[0]
      const local = synth.getVoices().filter((v) => v.localService)
      const voice =
        local.find((v) => v.lang === locale) ?? local.find((v) => v.lang.split('-')[0] === lang)
      const text = phrase || praise[lang]
      if (!voice || !text) return
      const word = new SpeechSynthesisUtterance(text)
      word.voice = voice
      word.lang = voice.lang
      word.pitch = 1.23
      word.volume = this.volume
      praiseWord = word
      this.spoken = word
      word.onend = word.onerror = () => {
        if (this.spoken === word) this.spoken = undefined
      }
      synth.speak(word)
    }
    player.onerror = clear
    void player.play().catch(clear)
    return () => {
      if (this.player === player || (praiseWord && this.spoken === praiseWord)) this.stop()
    }
  }
}

export const meraVoice = new MeraVoice()
