async () => {
    const source = await (await fetch('/src/main.tsx')).text()
    const version = source.match(/react.js\?v=([a-z0-9]+)/)[1]
    const dep = name => import('/node_modules/.vite/deps/' + name + '.js?v=' + version)
    const R = (await dep('react')).default,
        h = R.createElement
    const {
        QueryClient,
        QueryClientProvider
    } = await dep('@tanstack_react-query')
    const {
        MemoryRouter
    } = await dep('react-router-dom')
    const {
        ExercisePromptRenderer: C
    } = await import('/src/features/exercise/components/ExercisePromptRenderer.tsx')
    const {
        parseExerciseContent: parse
    } = await import('/src/features/exercise/utils/exerciseHelpers.ts')
    const el = document.body.appendChild(document.createElement('div'))
    const root = (await dep('react-dom_client')).default.createRoot(el)
    document.querySelector('#root').style.display = 'none'
    const client = new QueryClient({
        defaultOptions: {
            queries: {
                enabled: false,
                retry: false
            }
        }
    })
    const ac = new AudioContext()
    window.run = async pairs => {
        for (const [q, key] of pairs) {
            const pc = parse(q),
                t = q.exercise_type,
                answer = []
            if (q.correct_answer || q.explanation || q.acceptable_answers) throw Error('key ' + q.id)
            if (t === 'listening_choice') {
                if (!pc.audioUrl || pc.audioText) throw Error('media ' + q.id)
                const r = await fetch(pc.audioUrl)
                if ((await ac.decodeAudioData(await r.arrayBuffer())).duration < 0.25) throw Error('short ' + q.id)
            }
            const props = {
                exercise: q,
                languageCode: 'en-us',
                parsedContent: pc,
                selectedTokenIndices: [],
                selectedTokens: [],
                selectedOptionValue: '',
                textInput: '',
                submittedResult: null,
                showHint: false,
                isSpeakingAudio: false,
                isRecordingSpeech: false,
                speechRecognitionSupported: false,
                audioPlaybackError: null,
                onAddToken: i => answer.push(pc.tokens[i]),
                onSelectOption: v => answer.push(v),
                onSetTextInput: v => answer.push(v)
            }
            await new Promise(resolve => root.render(h(QueryClientProvider, {
                client
            }, h(MemoryRouter, null, h('div', {
                key: q.id,
                ref: v => {
                    if (v) resolve()
                }
            }, h(C, props))))))
            if (t === 'sentence_builder') {
                const buttons = [...el.querySelectorAll('button[lang]')]
                for (const word of key) {
                    const i = buttons.findIndex(btn => btn?.textContent === word);
                    if (i < 0) throw Error('token ' + q.id);
                    buttons[i].click();
                    buttons[i] = null
                }
            } else if (t === 'speaking_repeat' || t === 'free_typing') {
                const input = el.querySelector('input')
                Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set.call(input, key)
                input.dispatchEvent(new Event('input', {
                    bubbles: true
                }))
            } else {
                el.querySelectorAll('button[aria-pressed]')[pc.choiceOptions.findIndex(x => x.id === key)].click()
            }
            if (JSON.stringify(answer) !== JSON.stringify(Array.isArray(key) ? key : [key])) throw Error('input ' + q.id)
        }
    }
}
