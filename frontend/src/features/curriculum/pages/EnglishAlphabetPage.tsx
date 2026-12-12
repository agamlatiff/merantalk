import { LatinPhonicsStudio } from '@/features/curriculum/components/LatinPhonicsStudio'
import {
  ENGLISH_LETTER_SPELLING_MAP,
  ENGLISH_PHONICS_ITEMS,
  ENGLISH_PHONICS_QUIZ,
  ENGLISH_PHONICS_TABS,
  ENGLISH_SPELLING_PRESETS,
} from '@/features/curriculum/constants/englishAlphabetCatalog'

export const EnglishAlphabetPage = () => (
  <LatinPhonicsStudio
    config={{
      languageCode: 'en-us',
      locale: 'en-US',
      curriculumRoute: '/curriculum/en-us',
      unitLinkLabel: 'Mulai Unit 0 Inggris',
      breadcrumbLabel: 'Studio Bunyi & Ejaan Inggris US',
      badgeText: 'Fondasi Pemula A1 • American English',
      heroTitle: 'Studio Pelafalan & Ejaan Inggris Amerika',
      heroDescription: (
        <>
          Kuasai kontras vokal (<strong className="text-slate-900">ship vs sheep</strong>), digraf
          khas (<strong className="text-slate-900">th, sh, ch</strong>), huruf bisu (
          <strong className="text-slate-900">know, write</strong>), serta latihan mengeja gaya
          American English.
        </>
      ),
      modeWatermarks: {
        alphabet_az: 'A',
        special: 'ə',
        combinations: 'th',
      },
      quizAriaLabel: 'Mini-Kuis Tebak Bunyi Inggris',
      quizPassMessage:
        'Mantap! Telingamu sudah peka dengan bunyi khas Inggris Amerika. Siap lanjut ke pelajaran pertama!',
      quizRetryMessage:
        'Bagus! Coba klik-klik lagi papan bunyi bertanda merah lalu ulangi kuisnya biar makin lancar.',
      firstLessonRoute: '/learn/en-a1-u0-alfabet-az',
      firstLessonLabel: 'Mulai Pelajaran Bunyi',
      tabs: ENGLISH_PHONICS_TABS,
      items: ENGLISH_PHONICS_ITEMS,
      quiz: ENGLISH_PHONICS_QUIZ,
      spellingAriaLabel: 'Latihan Mengeja Bahasa Inggris',
      spellingBadge: 'Latihan Mengeja • Spell Your Name in English',
      spellingTitle: 'Eja Nama & Kata Huruf per Huruf (A–Z)',
      spellingDescription:
        'Ketik namamu sendiri atau pilih kata di bawah untuk mendengar ejaan huruf gaya American English (Z = "zi").',
      spellingDefaultWord: 'AMERICA',
      spellingPlaceholder: 'Ketik namamu atau kata Inggris (mis. SCHOOL)...',
      spellingPresets: ENGLISH_SPELLING_PRESETS,
      letterSpellingMap: ENGLISH_LETTER_SPELLING_MAP,
    }}
  />
)
