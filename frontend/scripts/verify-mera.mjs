import assert from 'node:assert/strict'
import { chromium } from 'playwright-core'
import { createServer } from 'vite'

// Exercise the shipped React component and its real WASM module without a user account.
const server = await createServer({
  server: { host: '127.0.0.1', port: 5198, open: false },
  plugins: [
    {
      name: 'mera-smoke',
      resolveId(id) {
        if (id === '/mera-check.js') return id
      },
      load(id) {
        if (id !== '/mera-check.js') return
        return `
        import {createElement} from 'react'
        import {createRoot} from 'react-dom/client'
        import {Mera} from '/src/shared/components/ui/Mera.tsx'
        import {meraVoice} from '/src/shared/services/meraVoice.ts'
        import {useAudioStore} from '/src/shared/store/audioStore.ts'
        import '/src/index.css'
        const root=createRoot(document.getElementById('root'))
        window.renderPose=pose=>root.render(createElement(Mera,{pose,interactive:true,className:'size-64'}))
        window.voice=meraVoice
        window.preferences=useAudioStore.getState
      `
      },
    },
  ],
})
await server.listen()
const browser = await chromium.launch({
  executablePath: process.env.CHROMIUM_PATH || '/usr/bin/chromium',
})
try {
  const page = await browser.newPage()
  const errors = []
  page.on('pageerror', (e) => errors.push(e.message))
  page.setDefaultTimeout(10000)
  await page.route('**/api/**', (route) => route.fulfill({ json: {} }))
  await page.route('**/mera-check.html', async (route) => {
    const html = await server.transformIndexHtml(
      '/mera-check.html',
      '<html><head></head><body><div id="root"></div><script type="module" src="/mera-check.js"></script></body></html>',
    )
    await route.fulfill({ contentType: 'text/html', body: html })
  })
  await page.goto(server.resolvedUrls.local[0] + 'mera-check.html')
  await page.waitForFunction(() => window.renderPose !== undefined)
  const names = [
    'idle',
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
    'happy',
  ]
  const frames = new Set()
  for (const pose of names) {
    await page.evaluate((p) => window.renderPose(p), pose)
    await page.waitForSelector(`[data-mera="${pose}"] [data-rendered] canvas`)
    await page.waitForTimeout(200)
    const frame = await page.evaluate(() => document.querySelector('canvas').toDataURL())
    assert.ok(frame.length > 4000, pose + ' rendered a blank frame')
    frames.add(frame)
  }
  assert.equal(frames.size, names.length)
  await page.waitForSelector('[data-mera="idle"]')
  await page.getByRole('button', { name: 'Sapa Mera' }).click()
  await page.waitForSelector('[data-mera="shy"]')
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.waitForSelector('[data-rendered]', { state: 'detached' })
  await page.waitForFunction(() => document.querySelector('img').currentSrc.endsWith('-still'))
  const audio = await page.evaluate(async (poses) => {
    const ctx = new AudioContext()
    let clips = 0
    for (const pose of poses) {
      for (let v = 0; v < 3; v++) {
        const response = await fetch('/audio/mera/' + pose + '-' + v + '.mp3')
        const buffer = await ctx.decodeAudioData(await response.arrayBuffer())
        if (buffer.duration < 0.1 || !buffer.getChannelData(0).some((n) => Math.abs(n) > 0.05))
          throw Error('Invalid clip ' + pose)
        clips++
      }
    }
    await ctx.close()
    const settings = window.preferences()
    const preview = () => window.voice.play('happy', undefined, true)
    settings.setMeraEnabled(false)
    if (preview()) throw Error('Mute ignored')
    settings.setMeraEnabled(true)
    settings.setAudioMode('muted')
    if (preview()) throw Error('Global mute ignored')
    settings.setAudioMode('all')
    const release = window.voice.hold()
    if (preview()) throw Error('Learning audio interrupted')
    release()
    const stop = preview()
    if (!stop) throw Error('Voice did not resume')
    stop()
    return clips
  }, names)
  assert.equal(audio, 36)
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  await page.goto(server.resolvedUrls.local[0] + 'dev/mera', { waitUntil: 'domcontentloaded' })
  const press = (name) => page.getByRole('button', { name, exact: true }).click()
  await page.waitForSelector('.lab-view [data-rendered]')
  assert.equal(await page.locator('.lab-poses button').count(), 12)
  for (const label of ['HP', 'Tablet', 'Desktop']) {
    await press(label)
    await page.waitForSelector('.lab-device.framed')
    assert.ok(
      await page.locator('.lab-device').evaluate((el) => {
        const box = el.getBoundingClientRect()
        const stage = el.parentElement.getBoundingClientRect()
        return box.width > 0 && box.left >= stage.left - 1 && box.right <= stage.right + 1
      }),
    )
  }
  for (const speed of ['0.5×', '1.5×', '2×', '1×']) {
    await press(speed)
    await page.getByRole('button', { name: speed, exact: true, pressed: true }).waitFor()
    await page.waitForSelector('.lab-view [data-rendered]')
  }
  await press('SVG')
  await page.waitForSelector('.lab-view [data-rendered]', { state: 'detached' })
  for (const [action, pose] of [
    ['Combo 3×', 'cheer'],
    ['Combo 5×', 'laugh'],
    ['Streak', 'proud'],
    ['Selesai', 'win'],
  ]) {
    await press(action)
    await page.waitForSelector(`.lab-view [data-mera="${pose}"]`)
  }
  for (const width of [320, 390, 768, 1440]) {
    await page.setViewportSize({ width, height: 844 })
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth))
  }
  assert.deepEqual(errors, [])
  console.log(
    'Passed: 12 Rive poses, tap, reduced motion, 36 decoded clips, mute and audio priority',
  )
} finally {
  await browser.close()
  await server.close()
}
