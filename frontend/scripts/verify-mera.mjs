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
        import {createElement, useState} from 'react'
        import {createRoot} from 'react-dom/client'
        import {MemoryRouter} from 'react-router-dom'
        import {QueryClient, QueryClientProvider} from '@tanstack/react-query'
        import {ExercisePromptRenderer} from '/src/features/exercise/components/ExercisePromptRenderer.tsx'
        import {LessonFeedbackFooter} from '/src/features/exercise/components/LessonFeedbackFooter.tsx'
        import {useExerciseMedia} from '/src/features/exercise/hooks/useExerciseMedia.ts'
        import {Mera} from '/src/shared/components/ui/Mera.tsx'
        import {meraVoice} from '/src/shared/services/meraVoice.ts'
        import {useAudioStore} from '/src/shared/store/audioStore.ts'
        import '/src/index.css'
        const root=createRoot(document.getElementById('root'))
        function Speaking() {
          const media=useExerciseMedia({speechLocale:'en-US',isLocked:false,onTranscript:t=>window.answer=t})
          return createElement('button',{id:'mic',onClick:media.handleToggleRecording},
            media.isRecordingSpeech?'recording':media.audioPlaybackError || 'ready')
        }
        import { MeraWelcome } from '/src/features/curriculum/components/MeraWelcome.tsx'
        import { useAuthStore } from '/src/features/auth/store/authStore.ts'
        window.greet=(id,days)=>{
          useAuthStore.setState({user:{id,last_active_at:new Date(Date.now()-days*86400000).toISOString()}})
          root.render(createElement(MeraWelcome,{key:id,code:'ja'}))
        }
        window.mountMic=()=>root.render(createElement(Speaking))
        window.waitForAnswer=()=>root.render(createElement(Mera,{pose:'idle',canNap:true,className:'size-9'}))
        window.renderPose=pose=>root.render(createElement(Mera,{pose,interactive:true,className:'size-64'}))
        window.voice=meraVoice
        window.preferences=useAudioStore.getState
        const fixtureClient = new QueryClient()
        const noop = () => {}
        function LessonPreview({isCheckpoint, feedback}) {
          const [showHint, setShowHint] = useState(false)
          if (feedback) return createElement(LessonFeedbackFooter, {
            feedback: {pose:'curious', misses:2, combo:0}, retryPending:true,
            submittedResult:{is_correct:false, correct_answer:'at'},
            exerciseType:'fill_blank', speechLocale:'en-US', submitError:null,
            canCheckAnswer:false, isChecking:false, isCompleting:false, isLastExercise:false,
            onCheckAnswer:noop, onContinue:noop,
          })
          return createElement(ExercisePromptRenderer, {
            exercise:{id:'preview', exercise_type:'fill_blank', skill_pillar:'reading', prompt:'I am ___ school.', content:{}},
            parsedContent:{tokens:[], phoneticBreakdown:[], furigana:[], choiceOptions:[{id:'a',text:'at'}]},
            languageCode:'en-us', textInput:'', selectedTokenIndices:[], selectedTokens:[],
            submittedResult:null, showHint, isCheckpoint, offerMeraHint:true,
            fallbackHint:'Coba perhatikan kata yang menunjukkan tempat.',
            isSpeakingAudio:false, isRecordingSpeech:false, speechRecognitionSupported:false, audioPlaybackError:null,
            onAddToken:noop, onRemoveToken:noop, onClearTokens:noop, onSelectOption:noop,
            onSetTextInput:noop, onPlayAudio:noop, onToggleRecording:noop,
            onToggleHint:() => setShowHint(shown => !shown),
          })
        }
        window.lessonPreview = (isCheckpoint, feedback) => {
          useAudioStore.getState().setAudioMode('muted')
          root.render(createElement(QueryClientProvider, {client:fixtureClient},
            createElement(MemoryRouter, null,
              createElement(LessonPreview, {key:String(isCheckpoint)+String(feedback),isCheckpoint,feedback}))))
        }
      `
      },
    },
  ],
})
await server.listen()
const browser = await chromium.launch({
  args: ['--use-fake-device-for-media-stream', '--autoplay-policy=no-user-gesture-required'],
  executablePath: process.env.CHROMIUM_PATH || '/usr/bin/chromium',
})
try {
  const page = await browser.newPage()
  const errors = []
  page.on('pageerror', (e) => errors.push(e.message))
  page.setDefaultTimeout(30000)
  await page.route('**/api/**', (route) => route.fulfill({ json: {} }))
  const serveFixture = async (route) => {
    const html = await server.transformIndexHtml(
      '/mera-check.html',
      '<html><head><meta name="viewport" content="width=device-width, initial-scale=1"></head><body><div id="root"></div><script type="module" src="/mera-check.js"></script></body></html>',
    )
    await route.fulfill({ contentType: 'text/html', body: html })
  }
  await page.route('**/mera-check.html', serveFixture)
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
  const mobile = await browser.newPage({
    viewport: { width: 320, height: 700 },
    reducedMotion: 'reduce',
  })
  mobile.on('pageerror', (error) => errors.push(error.message))
  await mobile.route('**/api/**', (route) => route.fulfill({ json: { data: [] } }))
  await mobile.route('**/mera-check.html', serveFixture)
  const voiceRequests = []
  mobile.on('request', (request) => {
    if (request.url().includes('/audio/mera/')) voiceRequests.push(request.url())
  })
  await mobile.goto(server.resolvedUrls.local[0] + 'mera-check.html')
  await mobile.waitForFunction(() => window.lessonPreview !== undefined)
  await mobile.evaluate(() => window.lessonPreview(false, false))
  const hintButton = mobile.getByRole('button', { name: 'Lihat Petunjuk Mera' })
  const hintText = mobile.getByText('Coba perhatikan kata yang menunjukkan tempat.')
  await hintButton.waitFor()
  assert.equal(await hintButton.getAttribute('aria-expanded'), 'false')
  assert.equal(await hintText.isVisible(), false)
  await hintButton.press('Enter')
  await hintText.waitFor()
  const hideHint = mobile.getByRole('button', { name: 'Sembunyikan Petunjuk' })
  assert.equal(await hideHint.getAttribute('aria-expanded'), 'true')
  assert.equal(await hideHint.getAttribute('aria-controls'), await hintText.locator('..').getAttribute('id'))
  await hideHint.press('Space')
  await hintText.waitFor({ state: 'hidden' })
  await mobile.evaluate(() => window.lessonPreview(true, false))
  await hintButton.waitFor({ state: 'detached' })
  assert.equal(await hintText.count(), 0)
  await mobile.evaluate(() => window.lessonPreview(false, true))
  const feedback = mobile.getByRole('status')
  await feedback.waitFor({ state: 'attached' })
  assert.match(await feedback.textContent(), /Kurang tepat.*soal ini akan muncul lagi/i)
  await mobile.waitForFunction(() => document.querySelector('footer img').currentSrc.endsWith('-still'))
  assert.ok((await mobile.locator('footer img').boundingBox()).width >= 56)
  assert.ok(await mobile.evaluate(() => document.documentElement.scrollWidth <= innerWidth))
  assert.equal(voiceRequests.length, 0)
  await mobile.close()
  console.log('Passed mobile hint disclosure, checkpoint suppression and muted still feedback')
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

  // Simulate a local device voice. No hosted speech API is involved.
  await page.waitForTimeout(1300) // Allow the previous preview cooldown to expire.
  await page.evaluate(() => {
    const synth = window.speechSynthesis
    synth.getVoices = () => [{localService:true,lang:'ja-JP'}]
    window.nativeUtterance = window.SpeechSynthesisUtterance
    window.SpeechSynthesisUtterance = class { constructor(text){ this.text=text } }
    synth.speak = word => { window.spoken = word.text; word.onend() }
    window.preferences().setAutoPlayVoice(true)
    window.greet('returning',4)
  })
  await page.waitForSelector('[data-moment="return"]')
  await page.waitForFunction(() => window.spoken === 'おかえり！')
  await page.getByRole('button', { name: 'Tutup sapaan Mera' }).click()
  await page.evaluate(() => window.greet('another',4))
  await page.waitForSelector('[data-moment="return"]')
  await page.evaluate(() => window.greet('returning',4))
  await page.waitForSelector('[data-moment="return"]', { state:'detached' })
  await page.evaluate(() => {
    delete window.speechSynthesis.speak
    delete window.speechSynthesis.getVoices
    window.SpeechSynthesisUtterance = window.nativeUtterance
  })

  // Verify Chromium capture independently of the network-dependent Web Speech service.
  await page.context().grantPermissions(['microphone'])
  await page.evaluate(async () => {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true })
    const ctx = new AudioContext()
    try {
      const meter = ctx.createAnalyser()
      const source = ctx.createMediaStreamSource(stream)
      source.connect(meter)
      const samples = new Float32Array(meter.fftSize)
      for (let i = 0; i < 80; i++) {
        await new Promise((resolve) => setTimeout(resolve, 30))
        meter.getFloatTimeDomainData(samples)
        if (samples.some((value) => Math.abs(value) > 0.001)) return
      }
      throw Error('No microphone signal')
    } finally {
      stream.getTracks().forEach((track) => track.stop())
      await ctx.close()
    }
  })
  await page.evaluate(() => {
    window.SpeechRecognition = class {
      start() {
        window.capture = this
      }
      stop() {
        this.stopped = true
      }
    }
    window.mountMic()
  })
  const mic = page.locator('#mic')
  await mic.click()
  await page.waitForFunction(() => document.querySelector('#mic').textContent === 'recording')
  await page.evaluate(() => {
    if (window.voice.play('happy', undefined, true)) throw Error('Mera interrupted recording')
    if (window.capture.lang !== 'en-US') throw Error('Incorrect locale')
    window.capture.onresult({ results: [[{ transcript: '  Water  ' }]] })
    window.capture.onend()
  })
  assert.equal(await page.evaluate(() => window.answer), 'Water')
  await page.waitForFunction(() => document.querySelector('#mic').textContent === 'ready')
  await mic.click()
  await page.evaluate(() => window.capture.onerror({ error: 'not-allowed' }))
  await page.getByText(/ketik manual/i).waitFor()
  await mic.click()
  await mic.click()
  assert.ok(await page.evaluate(() => window.capture.stopped && !window.capture.onresult))
  console.log('Passed virtual microphone, simulated transcript, permission error and stop')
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
    ['Cepat', 'surprise'],
    ['Salah', 'confused'],
    ['Salah', 'curious'],
    ['Benar', 'proud'],
    ['Benar', 'happy'],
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
  const situation = page.getByLabel('Situasi Mera')
  await situation.selectOption('ten')
  const bubble = page.locator('[data-moment="ten"]')
  const line = await bubble.innerText()
  await press('Dialog lain')
  assert.notEqual(await bubble.innerText(), line)
  for (const locale of ['ja-JP', 'fr-FR', 'zh-CN', 'de-DE', 'en-US']) {
    await page.getByLabel('Bahasa Mera').selectOption(locale)
    await page.waitForSelector(`[data-moment="ten"] strong[lang="${locale}"]`)
  }
  await situation.selectOption('night')
  await page.waitForSelector('.lab-view [data-mera="sleep"]')
  await page.clock.install()
  await page.goto(server.resolvedUrls.local[0] + 'mera-check.html')
  await page.waitForFunction(() => window.waitForAnswer !== undefined)
  await page.evaluate(() => window.waitForAnswer())
  await page.waitForSelector('[data-mera="idle"] [data-rendered]')
  await page.clock.fastForward(16000)
  await page.waitForSelector('[data-mera="curious"]')
  await page.clock.fastForward(45000)
  await page.waitForSelector('[data-mera="sleep"]')
  await page.keyboard.press('Space')
  await page.waitForSelector('[data-mera="idle"]')
  assert.deepEqual(errors, [])
  console.log(
    'Passed: 12 Rive poses, tap, reduced motion, 36 decoded clips, mute and audio priority',
  )
} finally {
  await browser.close()
  await server.close()
}
