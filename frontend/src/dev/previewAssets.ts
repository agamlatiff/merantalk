import svg from '@/assets/mascots/mera-tenang.svg?raw'
import rig from '@/assets/mascots/mera.riv?url'

// Only for our own compiler's linear-animation records (scripts/build-mera.mjs).
// Insert property 56 (frames per second) before the duration. Never edit the source file.
export async function previewAssets(renderer: string, speed: number) {
  if (renderer === 'SVG') {
    const scaled = svg.replace(
      /(\d*\.?\d+)(ms|s)\b/g,
      (_, n, unit) => String(Number(n) / speed) + unit,
    )
    return { speed, svg: 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(scaled) }
  }
  if (speed === 1) return { speed }
  const bytes = new Uint8Array(await (await fetch(rig)).arrayBuffer())
  const starts: number[] = []
  for (let i = 0; i < bytes.length; i++) {
    if (bytes[i] !== 31 || bytes[i + 1] !== 55) continue
    const at = i + 3 + bytes[i + 2]
    if ([57, 240, 1, 59, 1, 0].every((value, j) => bytes[at + j] === value)) starts.push(at)
  }
  if (starts.length !== 12) throw new Error('Format timeline Mera berubah.')
  const result = new Uint8Array(bytes.length + 2 * starts.length)
  let prev = 0,
    offset = 0
  for (const at of starts) {
    result.set(bytes.subarray(prev, at), prev + offset)
    result.set([56, Math.round(60 * speed)], at + offset)
    offset += 2
    prev = at
  }
  result.set(bytes.subarray(prev), prev + offset)
  return { speed, buffer: result.buffer }
}
