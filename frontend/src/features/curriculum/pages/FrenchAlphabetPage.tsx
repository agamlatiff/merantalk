import { LatinPhonicsStudio } from '@/features/curriculum/components/LatinPhonicsStudio'
import {
  FRENCH_LETTER_SPELLING_MAP,
  FRENCH_PHONICS_ITEMS,
  FRENCH_PHONICS_QUIZ,
  FRENCH_PHONICS_TABS,
  FRENCH_SPELLING_PRESETS,
} from '@/features/curriculum/constants/frenchAlphabetCatalog'

export const FrenchAlphabetPage = () => (
  <LatinPhonicsStudio
    config={{
      languageCode: 'fr',
      locale: 'fr-FR',
      curriculumRoute: '/curriculum/fr',
      unitLinkLabel: 'Mulai Unit 0 Prancis',
      breadcrumbLabel: 'Studio Huruf & Bunyi Prancis',
      badgeText: 'Fondasi Pemula A1 • Prancis Standar DELF',
      heroTitle: 'Studio Alfabet, Aksen & Vokal Nasal Prancis',
      heroDescription: (
        <>
          Kuasai 5 tanda aksen wajib (<strong className="text-slate-900">é, è, ê, ç, œ</strong>), 4
          vokal nasal (<strong className="text-slate-900">on, an, in, un</strong>), huruf akhir
          bisu, aturan <em>liaison</em>, serta latihan mengeja <em>Épeler</em>.
        </>
      ),
      modeWatermarks: {
        alphabet_az: 'A',
        special: 'Ç',
        combinations: 'on',
      },
      quizAriaLabel: 'Mini-Kuis Tebak Bunyi Prancis',
      quizPassMessage:
        'Très bien ! Telingamu sudah peka dengan aksen dan vokal nasal Prancis. Siap lanjut ke Unit 0!',
      quizRetryMessage:
        'Bagus! Coba klik-klik lagi kartu huruf atau pola bunyi bertanda merah lalu ulangi kuisnya.',
      firstLessonRoute: '/learn/fr-a1-u0-alfabet-aksen',
      firstLessonLabel: 'Mulai Pelajaran Bunyi',
      tabs: FRENCH_PHONICS_TABS,
      items: FRENCH_PHONICS_ITEMS,
      quiz: FRENCH_PHONICS_QUIZ,
      spellingAriaLabel: 'Latihan Mengeja Bahasa Prancis (Épeler)',
      spellingBadge: 'Latihan Mengeja • DELF A1 Production Orale',
      spellingTitle: 'Épeler (Eja Nama & Kata Huruf per Huruf)',
      spellingDescription:
        'Ketik namamu sendiri atau pilih kata Prancis di bawah untuk mendengar cara mengejanya dalam pelafalan fr-FR (G = "zye", J = "zyi", W = "double ve").',
      spellingDefaultWord: 'PARIS',
      spellingPlaceholder: 'Ketik namamu atau kata Prancis (mis. FRANÇAIS)...',
      spellingPresets: FRENCH_SPELLING_PRESETS,
      letterSpellingMap: FRENCH_LETTER_SPELLING_MAP,
    }}
  />
)
