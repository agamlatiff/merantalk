import { Rive, RuntimeLoader } from '@rive-app/canvas'
import wasm from '@rive-app/canvas/rive.wasm?url'
import fallback from '@rive-app/canvas/rive_fallback.wasm?url'
import src from '@/assets/mascots/mera.riv?url'

RuntimeLoader.setWasmUrl(wasm)
RuntimeLoader.setWasmFallbackUrl(fallback)

export function createRig(canvas: HTMLCanvasElement, onLoad: () => void, onLoadError: () => void, buffer?: ArrayBuffer) {
  return new Rive({
    ...(buffer ? { buffer } : { src }),
    canvas,
    stateMachine: 'Mera',
    autoplay: true,
    onLoad,
    onLoadError,
    shouldDisableRiveListeners: true,
  })
}
