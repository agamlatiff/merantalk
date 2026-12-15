// Encode the subset of the Rive 7 runtime format used by Mera.
// Keys follow rive-app/rive-runtime/include/rive/generated/*_base.hpp.
import { readFileSync, writeFileSync } from 'node:fs'
import { chromium } from 'playwright-core'
import svgpath from 'svgpath'

const bytes = [...Buffer.from('RIVE'), 7, 0, 0, 0]
function uint(n) {
  while (n >= 128) {
    bytes.push((n & 127) | 128)
    n >>>= 7
  }
  bytes.push(n)
}
const floatKeys = new Set([
  7, 8, 11, 12, 13, 14, 15, 16, 17, 18, 20, 21, 24, 25, 47, 70, 84, 85, 86, 87, 89, 90, 91, 140,
  157,
])
function record(type, props = {}) {
  uint(type)
  for (const [key, value] of Object.entries(props)) {
    uint(+key)
    if (typeof value === 'string') {
      const text = Buffer.from(value)
      uint(text.length)
      bytes.push(...text)
    } else if (floatKeys.has(+key) || +key === 37) {
      const data = Buffer.alloc(4)
      if (+key === 37) data.writeUInt32LE(value)
      else data.writeFloatLE(value)
      bytes.push(...data)
    } else uint(value)
  }
  uint(0)
}
let index = 0
function component(type, parent, props) {
  record(type, { 5: parent, ...props })
  return ++index
}
record(23)
record(1, { 4: 'Mera', 7: 320, 8: 340, 11: 0, 12: 0 })
const rig = component(2, 0, { 4: 'Rig' })
function track(id, property, frames) {
  record(25, { 51: id })
  record(26, { 53: property })
  for (const [frame, value] of frames) record(30, { 67: frame, 68: 1, 70: value })
}
function machine(poses) {
  record(53, { 55: 'Mera' })
  record(56, { 138: 'pose' })
  record(57, { 138: 'Expression' })
  record(63)
  record(65, { 151: 3 })
  record(64)
  record(62)
  poses.forEach((_, i) => {
    record(65, { 151: 3 + i })
    record(70, { 155: 0, 156: 0, 157: i })
  })
  poses.forEach((_, i) => record(61, { 149: i }))
}
// Resolve SVG inheritance, transforms, and pose selectors once during authoring.
const browser = await chromium.launch({
  executablePath: process.env.CHROMIUM_PATH || '/usr/bin/chromium',
})
const page = await browser.newPage()
const svg = readFileSync('src/assets/mascots/mera-tenang.svg', 'utf8')
const poses = [
  'idle',
  'happy',
  'confused',
  'cheer',
  'laugh',
  'win',
  'proud',
  'sleep',
  'cry',
  'curious',
  'surprise',
  'shy',
]
const layers = []
await page.setContent('<style>body{margin:0}svg{width:320px;height:340px}</style>' + svg)
for (const name of poses) {
  const fragment = name === 'happy' ? 'mera' : name
  const parts = await page.evaluate((fragment) => {
    location.hash = fragment + '-still'
    const paths = document.querySelectorAll('path,circle,ellipse')
    return [...paths].flatMap((el) => {
      const style = getComputedStyle(el)
      if (!el.getClientRects().length || el.closest('defs')) return []
      for (let node = el; node; node = node.parentElement) {
        if (getComputedStyle(node).display === 'none') return []
      }
      const { a, b, c, d, e, f } = el.getCTM()
      const group = el.closest(
        '#head,#arm-left,#arm-right,#tail,#body,#foot-left,#foot-right,#scarf-front,#scarf-back,#trophy,#fists,#paw,#question,#zzz,#shadow',
      )
      const attr = (key) => Number(el.getAttribute(key))
      return [
        {
          eye: Boolean(el.closest('#eye-left,#eye-right')),
          group: group?.id ?? 'torso',
          matrix: [a, b, c, d, e, f],
          path: el.getAttribute('d'),
          ellipse: [attr('cx'), attr('cy'), attr('r') || attr('rx'), attr('r') || attr('ry')],
          fill: style.fill,
          stroke: style.stroke,
          width: parseFloat(style.strokeWidth),
        },
      ]
    })
  }, fragment)
  if (!parts.length) throw Error('Missing SVG geometry: ' + name)
  layers.push(parts)
}
await browser.close()

// Rive detached cubic vertices store handles as angle and length.
function vertices(points, closed, parent) {
  const path = component(16, parent, { 32: Number(closed) })
  for (const { x, y, incoming, outgoing } of points) {
    const props = { 24: x, 25: y }
    for (const [handle, key] of [
      [incoming, 84],
      [outgoing, 86],
    ]) {
      if (!handle) continue
      const dx = handle[0] - x,
        dy = handle[1] - y
      props[key] = Math.atan2(dy, dx)
      props[key + 1] = Math.hypot(dx, dy)
    }
    component(incoming || outgoing ? 6 : 5, path, props)
  }
}
function drawPath(shape, part, px, py) {
  const [x, y, rx, ry] = part.ellipse
  const source =
    part.path || `M${x - rx} ${y} a${rx} ${ry} 0 1 0 ${rx * 2} 0 a${rx} ${ry} 0 1 0 ${-rx * 2} 0z`
  const segments = svgpath(source)
    .abs()
    .unshort()
    .unarc()
    .matrix(part.matrix)
    .translate(-px, -py)
    .round(4).segments
  let points = []
  function flush(closed) {
    if (points.length < 2) return
    const last = points.at(-1),
      first = points[0]
    if (closed && Math.hypot(last.x - first.x, last.y - first.y) < 0.001) {
      first.incoming = last.incoming
      points.pop()
    }
    vertices(points, closed, shape)
    points = []
  }
  for (const [cmd, ...v] of segments) {
    if (cmd === 'Z') {
      flush(true)
      continue
    }
    if (cmd === 'M') flush(false)
    const prev = points.at(-1)
    const pt = { x: cmd === 'V' ? prev.x : (v.at(-2) ?? v[0]), y: cmd === 'H' ? prev.y : v.at(-1) }
    if (cmd === 'C') {
      prev.outgoing = v.slice(0, 2)
      pt.incoming = v.slice(2, 4)
    } else if (cmd === 'Q') {
      const handle = (p) => [(p.x + 2 * v[0]) / 3, (p.y + 2 * v[1]) / 3]
      prev.outgoing = handle(prev)
      pt.incoming = handle(pt)
    } else if (!'MLHV'.includes(cmd)) throw Error(cmd)
    points.push(pt)
  }
  flush(false)
  for (const [paint, color] of [
    [20, part.fill],
    [24, part.stroke],
  ]) {
    if (color === 'none') continue
    const [r, g, b] = color.match(/\d+/g).map(Number)
    const id = component(paint, shape, paint === 24 ? { 47: part.width, 48: 1, 49: 1 } : {})
    component(18, id, {
      37: (part.group === 'shadow' ? 0x99000000 : 0xff000000) + r * 65536 + g * 256 + b,
    })
  }
}
const pivots = {
  head: [160, 169],
  body: [160, 290],
  tail: [223, 280],
  torso: [160, 185],
  shadow: [160, 320],
  'arm-left': [94, 194],
  'arm-right': [226, 194],
  'foot-left': [120, 296],
  'foot-right': [200, 296],
  'scarf-front': [205, 184],
  'scarf-back': [197, 186],
  trophy: [232, 201],
  fists: [160, 200],
  paw: [80, 210],
  question: [269, 96],
  zzz: [270, 90],
}
const rigs = layers.map((parts, i) => {
  const root = component(2, rig, { 4: poses[i], 18: i === 0 ? 1 : 0 })
  const bones = {}
  const eyes = []
  for (const part of parts.reverse()) {
    const name = part.group
    const [x, y] = pivots[name]
    bones[name] ??= component(41, root, { 4: name, 90: x, 91: y, 89: 24 })
    if (part.eye) {
      const [cx, cy] = part.ellipse
      const [a, b, c, d, e, f] = part.matrix
      const centerX = a * cx + c * cy + e,
        centerY = b * cx + d * cy + f
      const eye = component(3, bones[name], { 13: centerX - x, 14: centerY - y })
      eyes.push(eye)
      drawPath(eye, part, centerX, centerY)
    } else {
      drawPath(component(3, bones[name], {}), part, x, y)
    }
  }
  return { root, bones, eyes }
})
poses.forEach((name, i) => {
  const { root, bones } = rigs[i]
  record(31, { 55: name, 57: 240, 59: 1 })
  rigs.forEach((other, j) => track(other.root, 18, [[0, Number(i === j)]]))
  const animate = (joint, key, values) => {
    const base = key === 91 ? pivots[joint][1] : 0
    track(
      bones[joint],
      key,
      values.map(([time, val]) => [time, base + val]),
    )
  }
  const turn = (joint, values) => animate(joint, 15, values)
  const lift = (joint, values) => animate(joint, 91, values)
  for (const eye of rigs[i].eyes) {
    track(eye, 17, [
      [0, 1],
      [95, 1],
      [100, 0.12],
      [106, 1],
      [185, 1],
      [190, 0.12],
      [196, 1],
      [240, 1],
    ])
  }
  const breath = [
    [0, 0],
    [30, -2],
    [60, -5],
    [90, -2],
    [120, 0],
    [150, -2],
    [180, -5],
    [210, -2],
    [240, 0],
  ]
  turn('tail', [
    [0, 0.04],
    [52, -0.33],
    [86, -0.1],
    [128, 0.1],
    [170, -0.25],
    [240, 0.04],
  ])
  turn('scarf-front', [
    [0, 0.02],
    [63, -0.09],
    [120, 0.02],
    [183, -0.09],
    [240, 0.02],
  ])
  lift(
    'head',
    name === 'laugh' ? Array.from({ length: 11 }, (_, j) => [j * 10, j % 2 ? 8 : 0]) : breath,
  )
  if (name === 'win' || name === 'happy') {
    track(root, 14, [
      [0, 0],
      [8, 2],
      [18, -6],
      [25, -9],
      [32, -6],
      [42, 1],
      [50, 0],
    ])
  }
  if (name === 'win')
    turn('trophy', [
      [0, 0],
      [20, -0.32],
      [35, 0],
      [48, -0.09],
      [62, 0],
    ])
  if (name === 'cheer')
    lift('fists', [
      [0, 0],
      [12, -20],
      [24, 0],
      [36, -20],
      [48, 0],
      [60, -20],
      [72, 0],
    ])
  if (name === 'confused')
    turn('paw', [
      [0, -0.35],
      [24, 0.06],
      [32, -0.08],
      [40, 0.06],
      [48, -0.08],
      [60, 0],
    ])
  if (name === 'curious')
    turn('head', [
      [0, -0.18],
      [24, 0.05],
      [52, 0],
    ])
  if (name === 'sleep')
    turn('head', [
      [0, 0],
      [95, -0.14],
      [175, -0.09],
      [240, 0],
    ])
  if (name === 'proud')
    lift('body', [
      [0, 0],
      [24, -6],
      [62, 0],
    ])
  if (name === 'shy')
    turn('head', [
      [0, 0],
      [24, -0.1],
      [55, 0],
    ])
  if (name === 'cry')
    turn('head', [
      [0, 0],
      [12, -0.04],
      [24, 0.04],
      [40, 0],
    ])
  if (name === 'surprise')
    track(root, 14, [
      [0, 0],
      [12, -9],
      [28, 0],
    ])
})
machine(poses)
writeFileSync('src/assets/mascots/mera.riv', Buffer.from(bytes))
