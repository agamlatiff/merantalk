import { LatinPhonicsStudio } from '@/features/curriculum/components/LatinPhonicsStudio'
import {
  GERMAN_BUCHSTABIEREN_PRESETS,
  GERMAN_LETTER_SPELLING_MAP,
  GERMAN_PHONICS_ITEMS,
  GERMAN_PHONICS_QUIZ,
  GERMAN_PHONICS_TABS,
} from '@/features/curriculum/constants/germanAlphabetCatalog'

export const GermanAlphabetPage = () => (
  <LatinPhonicsStudio
    config={{
      languageCode: 'de',
      locale: 'de-DE',
      curriculumRoute: '/curriculum/de',
      unitLinkLabel: 'Mulai Unit 0 Jerman',
      breadcrumbLabel: 'Studio Huruf & Bunyi Jerman',
      badgeText: 'Fondasi Pemula A1 • Jerman Standar Goethe',
      heroTitle: 'Studio Huruf, Umlaut & Bunyi Khas Jerman',
      heroDescription: (
        <>
          Kuasai 4 huruf khusus (<strong className="text-slate-900">Ä, Ö, Ü, ß</strong>), bunyi
          unik abjad A–Z, serta 14 gabungan wajib (<strong>ei, ie, sch, ch</strong>) lengkap
          dengan latihan <em>Buchstabieren</em>.
        </>
      ),
      modeWatermarks: {
        alphabet_az: 'A',
        special: 'Ü',
        combinations: 'sch',
      },
      quizAriaLabel: 'Mini-Kuis Tebak Bunyi Jerman',
      quizPassMessage:
        'Mantap! Telingamu sudah peka dengan bunyi khas Jerman. Siap lanjut ke pelajaran pertama!',
      quizRetryMessage:
        'Bagus! Coba klik-klik lagi papan huruf bertanda merah lalu ulangi kuisnya biar makin lancar.',
      firstLessonRoute: '/learn/de-a1-u0-huruf-bunyi',
      firstLessonLabel: 'Mulai Pelajaran Huruf',
      tabs: GERMAN_PHONICS_TABS,
      items: GERMAN_PHONICS_ITEMS,
      quiz: GERMAN_PHONICS_QUIZ,
      spellingAriaLabel: 'Latihan Mengeja Buchstabieren',
      spellingBadge: 'Latihan Mengeja • Goethe A1 Sprechen Teil 1',
      spellingTitle: 'Buchstabieren (Eja Nama & Kata Huruf per Huruf)',
      spellingDescription:
        'Ketik namamu sendiri atau pilih kata Jerman di bawah untuk mendengar cara mengejanya dalam bahasa Jerman.',
      spellingDefaultWord: 'BERLIN',
      spellingPlaceholder: 'Ketik namamu atau kata Jerman (mis. MÜNCHEN)...',
      spellingPresets: GERMAN_BUCHSTABIEREN_PRESETS,
      letterSpellingMap: GERMAN_LETTER_SPELLING_MAP,
    }}
  />
)
