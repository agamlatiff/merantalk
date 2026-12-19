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

## Personality and dialogue

The catalogue in `frontend/src/shared/mera/dialogue.ts` contains ten Indonesian
lines for each of sixteen moments. Greetings and lesson summaries pair a line
with a short expression in the study language. Short answer feedback uses the
Indonesian line and a mascot call so learners can still see the correction.
The optional speech synthesis reads the foreign expression only when the
browser has a local voice and automatic pronunciation is enabled.

The curriculum greets a signed-in learner once per local calendar day after
the guided tour. Three days away takes precedence over time of day. Night
greetings are silent. At lesson completion the seven-day streak takes priority
over a simultaneous level change. Both require a before/after comparison.

The browser stores one rotation index per account (or guest), locale and event,
plus the last greeting date per account. These values do not sync across
devices. Blocking storage limits memory to the running app. The dev playground
uses a separate in-memory rotation. Choose a situation, then use Dialog lain
to check the next response. No generated text or paid AI service is needed.

## Petunjuk dan rangkuman

Pada soal isi rumpang, Mera menawarkan petunjuk yang tersedia setelah dua
jawaban keliru berturut-turut atau saat soal yang keliru muncul kembali.
Pelajar memilih kapan membuka petunjuk. Tombol memakai petunjuk soal yang
sudah ada. Soal checkpoint menyembunyikan petunjuk.

Di akhir pelajaran, Mera menyebut jumlah soal yang berhasil diperbaiki pada
aspek keterampilan dengan perbaikan terbanyak. Satu soal dihitung sekali,
meski dicoba beberapa kali. Rangkuman ini memakai riwayat sesi pelajaran
dan hanya tampil jika ada perbaikan yang bisa disebutkan.

## Panduan karakter

Mera adalah teman belajar yang hangat, ingin tahu, dan menghargai usaha.
Gunakan bahasa Indonesia percakapan yang singkat dan sapaan “kamu”.
Saat memberi semangat, sebutkan tindakan atau kemajuan yang bisa diamati.

| Situasi | Pose | Contoh ucapan |
| --- | --- | --- |
| Menawarkan bantuan | `curious` | “Mau petunjuk? Coba perhatikan kata sebelum bagian kosong.” |
| Soal berhasil diperbaiki | `proud` | “Kamu berhasil memperbaiki 2 soal menyimak setelah mencoba lagi.” |
| Menyelesaikan pelajaran | `win` | “Satu pelajaran selesai. Coba ucapkan lagi satu frasa yang baru kamu pelajari.” |
| Menyapa di landing page atau promosi | `idle` atau `happy` | “Yuk, coba satu pelajaran.” |

Pakai ilustrasi resmi Mera dan pertahankan bentuk wajah, siluet, warna utama,
serta aksesori yang membuatnya mudah dikenali. Aksesori bertema boleh dipakai
untuk konteks seperti kaligrafi atau Pro. Di aplikasi, gunakan pose untuk
mendampingi teks yang menjelaskan hasil atau tindakan. Di landing page dan
materi promosi, gunakan pose statis jika ilustrasinya bersifat dekoratif.
Sediakan teks untuk pesan penting dan gunakan pose diam saat pengguna memilih
mengurangi gerakan. Biarkan ilustrasi dekoratif tanpa suara.
