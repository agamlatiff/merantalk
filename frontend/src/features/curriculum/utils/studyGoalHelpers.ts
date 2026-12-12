import type { StudyGoalPurpose } from '@/features/curriculum/types/curriculum'

export interface StudyGoalPurposeOption {
  value: StudyGoalPurpose
  label: string
  description: string
}

/**
 * Returns localized, language-aware study purpose options without leaking unrelated exam brands.
 */
export function getGoalPurposeOptions(languageCode?: string | null): StudyGoalPurposeOption[] {
  const code = (languageCode ?? '').trim().toLowerCase()
  const isJa = code === 'ja' || code.startsWith('ja-')
  const isDe = code === 'de' || code.startsWith('de-')
  const isEn = code.startsWith('en')
  const isZh = code === 'zh' || code.startsWith('zh-')
  const isFr = code === 'fr' || code.startsWith('fr-')

  return [
    {
      value: 'career_abroad',
      label: 'Kerja & Karier Global',
      description: isJa
        ? 'Persiapan magang, SSW (Tokutei Ginou), atau wawancara kerja Jepang.'
        : isDe
          ? 'Persiapan Ausbildung, kerja profesional, atau relokasi ke Jerman.'
          : isEn
            ? 'Komunikasi kantor, meeting internasional, dan kerja jarak jauh.'
            : isZh
              ? 'Komunikasi kerja di ekosistem bisnis Tiongkok, Taiwan, atau perusahaan multinasional.'
              : isFr
                ? 'Komunikasi kerja di perusahaan Prancis, perusahaan multinasional Francophone, atau relokasi profesional.'
                : 'Komunikasi kerja dan relokasi profesional ke negara tujuan.',
    },
    {
      value: 'certification',
      label: 'Lulus Ujian Sertifikasi',
      description: isJa
        ? 'Target skor lulus JLPT N5 sampai N1 dengan progres terukur.'
        : isDe
          ? 'Target kelulusan Goethe-Zertifikat A1 hingga C2.'
          : isEn
            ? 'Target skor tinggi TOEFL iBT / IELTS dan standar CEFR.'
            : isZh
              ? 'Target kelulusan ujian resmi HSK 1 hingga HSK 6 dengan progres terukur.'
              : isFr
                ? 'Target kelulusan ujian resmi DELF A1 hingga DALF C2 (France Éducation international).'
                : 'Persiapan ujian sertifikasi resmi bertaraf internasional.',
    },
    {
      value: 'study_scholarship',
      label: 'Kuliah & Beasiswa',
      description: isJa
        ? 'Persiapan studi kampus, MEXT, atau program pertukaran pelajar.'
        : isDe
          ? 'Persiapan Studienkolleg, kuliah di Jerman, dan beasiswa DAAD.'
          : isEn
            ? 'Persiapan kuliah luar negeri, LPDP, dan komunikasi akademik.'
            : isZh
              ? 'Persiapan kuliah di Tiongkok/Taiwan, beasiswa CSC, atau pertukaran pelajar.'
              : isFr
                ? 'Persiapan kuliah di Prancis (Campus France), beasiswa Eiffel, atau pertukaran pelajar.'
                : 'Persiapan bahasa akademik untuk studi dan beasiswa luar negeri.',
    },
    {
      value: 'daily_fluency',
      label: 'Komunikasi Sehari-hari',
      description: 'Membangun kebiasaan rutin untuk membaca, mendengar, dan berbicara lancar.',
    },
  ]
}

/**
 * Maps a persisted goal_purpose code to a short human-readable Indonesian label.
 */
export function getGoalPurposeShortLabel(purpose?: StudyGoalPurpose | string | null): string {
  switch (purpose) {
    case 'career_abroad':
      return 'Karier & Kerja'
    case 'certification':
      return 'Ujian Sertifikasi'
    case 'study_scholarship':
      return 'Kuliah & Beasiswa'
    case 'daily_fluency':
      return 'Komunikasi Harian'
    default:
      return 'Target Belajar'
  }
}

/**
 * Formats an estimated days countdown cleanly in natural Indonesian.
 */
export function formatEstimatedDaysLabel(days?: number | null): string {
  if (days === null || days === undefined) return 'Belum dihitung'
  if (days <= 0) return 'Siap sekarang'
  if (days === 1) return '1 hari lagi'
  if (days < 14) return `${days} hari`
  const weeks = Math.round(days / 7)
  if (weeks < 8) return `~${weeks} minggu (${days} hari)`
  const months = Math.max(1, Math.round(days / 30))
  return `~${months} bulan (${days} hari)`
}

/**
 * Formats YYYY-MM-DD into a compact Indonesian calendar label (e.g. `15 Mar 2027`).
 */
export function formatGoalTargetDateLabel(isoDate?: string | null): string {
  if (!isoDate) return ''
  const parts = isoDate.trim().split('-').map(Number)
  if (parts.length !== 3 || parts.some((n) => !Number.isFinite(n))) return isoDate
  const [year, month, day] = parts
  const dt = new Date(year, month - 1, day)
  if (Number.isNaN(dt.getTime())) return isoDate
  return dt.toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  })
}

/**
 * Computes a YYYY-MM-DD date string N calendar months ahead of `baseDate`.
 */
export function addMonthsIsoDate(months: number, baseDate = new Date()): string {
  const next = new Date(baseDate.getFullYear(), baseDate.getMonth() + months, baseDate.getDate())
  const yyyy = String(next.getFullYear())
  const mm = String(next.getMonth() + 1).padStart(2, '0')
  const dd = String(next.getDate()).padStart(2, '0')
  return `${yyyy}-${mm}-${dd}`
}

/**
 * Returns today's local YYYY-MM-DD string for HTML date input `min` bounds.
 */
export function getTodayIsoDate(baseDate = new Date()): string {
  const yyyy = String(baseDate.getFullYear())
  const mm = String(baseDate.getMonth() + 1).padStart(2, '0')
  const dd = String(baseDate.getDate()).padStart(2, '0')
  return `${yyyy}-${mm}-${dd}`
}
