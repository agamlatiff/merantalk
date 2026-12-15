# Mera Explorer

Run commands in `frontend/` after `npm ci`. The app serves the checked-in Rive and MP3 assets. Normal builds need neither Chromium nor FFmpeg.

## Artwork and animation

Edit `src/assets/mascots/mera-tenang.svg` and `scripts/build-mera.mjs` together. Run `npm run mera:rig` to write `src/assets/mascots/mera.riv`. The compiler reads the SVG pose fragments with Chromium, converts filled and stroked paths and ellipses to Rive vertices, then adds rigid bone transforms, timelines and a numeric state machine. It supports this specific artwork. Filters, gradients, embedded images and arbitrary SVG imports are outside the supported subset. The .riv file is a runtime export. Regenerate from source rather than editing the binary.

The artboard and state machine are named `Mera`. Input `pose` is the index of the animation named by the React prop. The Canvas runtime uses local WASM. Keep the lockfile and run the smoke test before updating Rive because its numeric input API is deprecated. The React host controls the jump, confetti, inactivity timer and tap response. Reduced motion selects a still SVG and skips WASM. Legacy Kodi props map to the same component.

## Audio

Run `npm run mera:voice` with Python 3 and FFmpeg with MP3 encoding. Each pose has three synthetic, nonverbal calls. Enable the voice prop for events, not decorative illustrations. Calls rotate variants with a shared cooldown. Lesson completion adds a phrase if automatic pronunciation is enabled and a suitable device voice exists. Locales are Japanese, English, French, German and Mandarin. The voice control is independent of pronunciation. It respects master volume and requires BGM & SFX mode.

For new audio or recognition flows outside AudioService, acquire a hold with `const release = meraVoice.hold()` and call `release()` on completion, cancellation and unmount.

## Verification

Set CHROMIUM_PATH if Chromium is outside /usr/bin/chromium. Run `npm run test:mera` to exercise the React component with real Rive rendering, reduced motion, audio decoding and playback arbitration. Run `npm test`, `npm run lint` and `npm run build` for frontend checks.

## Playground

Run `npm run dev` and visit `/dev/mera`. This route is excluded from production builds.
Choose a pose, then use Variasi 1–3 to audition each clip without restarting the rig.
The speaker button mutes the preview locally. Global sound settings still apply.
Select a device a second time to return to the large stage. The frames scale the mascot
stage only. Check actual page layouts separately in browser device emulation.
Changing speed affects motion only. Non-default Rive speeds depend on the record
format in build-mera.mjs, so run the browser test after changing the generator.

## Lesson reactions

Lessons, spaced review and mistake practice share reactToAnswer. Each accepted
answer updates the session combo, recent misses and previous expression. Fast
correct answers (up to two reported seconds) can trigger surprise. Recovery after
two consecutive mistakes triggers pride. Milestones and the lesson retry prompt
take priority. No reaction state is persisted or used for scoring.

The waiting mascot stays silent, looks curious after 15 seconds of inactivity
and sleeps after 60. Try Cepat, Salah twice and Benar in the playground.
