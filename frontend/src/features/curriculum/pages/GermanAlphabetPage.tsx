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
      locale: 'de-DE',
      breadcrumbLabel: 'Huruf & Bunyi Jerman',
      badgeText: 'Fondasi Pemula A1 • Bahasa Jerman Standar',
      heroTitle: 'Studio Huruf & Bunyi Khas Jerman',
      heroDescription: (
        <>
          Kenali 4 huruf khusus (<strong className="text-slate-900">Ä, Ö, Ü, ß</strong>), huruf
          A–Z yang bunyinya unik, dan gabungan bunyi wajib sebelum masuk ke percakapan. Klik kartu
          mana saja untuk mendengar audio penutur asli.
        </>
      ),
      quizAriaLabel: 'Mini-Kuis Tebak Bunyi Jerman',
      quizPassMessage:
        'Mantap! Telingamu sudah peka dengan bunyi khas Jerman. Siap lanjut ke pelajaran pertama!',
      quizRetryMessage:
        'Bagus! Coba klik-klik lagi papan huruf di bawah lalu ulangi kuisnya biar makin lancar.',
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
