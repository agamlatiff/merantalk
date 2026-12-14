export type BillingCycle = 'monthly' | 'semiannual' | 'annual'

export interface ProBillingOption {
  id: BillingCycle
  label: string
  badge: string
  priceDisplay: string
  originalPrice: string
  perMonthNote: string
  shortPeriodLabel: string
  durationDays: number
  summary: string
}

/**
 * Single Source of Truth for Merantalk Pro pricing, tier badges, comparison table,
 * and pricing/landing FAQs. Keep pricing synced with backend payment.PlanCatalog.
 */
export const PRO_BILLING_OPTIONS: readonly ProBillingOption[] = [
  {
    id: 'monthly',
    label: 'Bulanan',
    badge: 'Hemat 42%',
    priceDisplay: 'Rp 49.000',
    originalPrice: 'Rp 85.000',
    perMonthNote: 'Rp 49.000 / bulan • akses 30 hari',
    shortPeriodLabel: '/ bln',
    durationDays: 30,
    summary: 'Akses penuh seluruh level & fitur Pro selama 30 hari.',
  },
  {
    id: 'semiannual',
    label: '6 Bulan',
    badge: 'Paling Populer',
    priceDisplay: 'Rp 239.000',
    originalPrice: 'Rp 510.000',
    perMonthNote: '~Rp 39.800 / bln • akses 180 hari',
    shortPeriodLabel: '/ 6 bln',
    durationDays: 180,
    summary: 'Ideal untuk satu siklus penuh persiapan ujian sertifikasi.',
  },
  {
    id: 'annual',
    label: 'Tahunan',
    badge: 'Terhemat',
    priceDisplay: 'Rp 399.000',
    originalPrice: 'Rp 1.020.000',
    perMonthNote: '~Rp 33.250 / bln • akses 365 hari',
    shortPeriodLabel: '/ thn',
    durationDays: 365,
    summary: 'Paling hemat untuk menguasai lintas bahasa setahun penuh.',
  },
] as const

export const TIER_LEVEL_BADGES = {
  guest: 'N5 · A1 · HSK 1',
  free: 'N5–N3 · A1–B1 · HSK 1–3',
  pro: 'N5–N1 · A1–C2 · HSK 1–6',
} as const

export const GUEST_TIER_FEATURES = [
  'Kurikulum pemula: Jepang N5, Inggris/Jerman/Prancis A1 & HSK 1',
  'Panduan Grammar & audio penutur asli',
  'Studio Aksara, Phonik & Pinyin dasar',
] as const

export const FREE_TIER_FEATURES = [
  'Buka level N5–N3, A1–B1 & HSK 1–3 dalam satu akun',
  'Simpan progres, XP & streak lintas perangkat',
  'Flashcard cerdas & kuis Grammar interaktif',
] as const

export const PRO_TIER_FEATURES = [
  'Semua level terbuka (N5–N1, A1–C2 & HSK 1–6)',
  'Bebas lompat ke unit atau materi mana pun',
  'Klinik Kesalahan & simulasi ujian tanpa batas',
] as const

export const PRICING_COMPARISON_ROWS: ReadonlyArray<{
  feature: string
  guest: string
  free: string
  pro: string
}> = [
  {
    feature: 'Kurikulum Interaktif (4 Pilar)',
    guest: 'Jepang N5, Inggris US / Jerman / Prancis A1, Mandarin HSK 1',
    free: 'Jepang N5–N3, Inggris US / Jerman / Prancis A1–B1, Mandarin HSK 1–3',
    pro: 'Semua Level Aktif: N5–N1, A1–C2 & Mandarin HSK 1–6 (bebas lompat unit)',
  },
  {
    feature: 'Target Belajar & Estimasi Siap',
    guest: 'Belum tersedia',
    free: 'Target harian & estimasi tanggal siap',
    pro: 'Target adaptif + pelacak kecepatan mingguan',
  },
  {
    feature: 'Klinik Kesalahan Kurikulum',
    guest: 'Per sesi latihan',
    free: 'Maks. 3 latihan ulang per hari',
    pro: 'Latihan ulang tanpa batas + filter 4 pilar',
  },
  {
    feature: 'Simulasi Ujian Berwaktu & Bahasan',
    guest: 'Soal percobaan N5, A1 & HSK 1',
    free: 'Ujian sertifikasi + 2 pratinjau bahasan',
    pro: 'Simulasi ulang berwaktu tanpa batas + pembahasan & riwayat skor penuh',
  },
  {
    feature: 'Panduan Grammar & Latihan Kalimat',
    guest: 'Level N5, A1 & HSK 1',
    free: 'Level N5–N3, A1–B1 & HSK 1–3',
    pro: 'Semua Level N5–N1, A1–C2 & HSK 1–6',
  },
  {
    feature: 'Kartu Kosakata & Pengingat Ulang',
    guest: 'Deck dasar N5, A1 & HSK 1',
    free: 'Deck N5–N3, A1–B1 & HSK 1–3',
    pro: 'Semua Deck N5–N1, A1–C2 & HSK 1–6',
  },
  {
    feature: 'Studio Huruf, Phonik & Audio Penutur Asli',
    guest: 'Penuh',
    free: 'Penuh',
    pro: 'Penuh',
  },
  {
    feature: 'Simpan Progres, Streak & Misi Harian',
    guest: 'Lokal di perangkat',
    free: 'Progres tersimpan di semua perangkat',
    pro: 'Progres tersimpan di semua perangkat',
  },
  {
    feature: 'Materi Bisnis, Akademik & Ujian Lanjutan',
    guest: 'Terkunci',
    free: 'Terkunci',
    pro: 'Terbuka penuh (N2–N1, B2–C2 & HSK 4–6)',
  },
] as const

export interface FaqItem {
  q: string
  a: string
  category: 'Akses & Kurikulum' | 'Pembayaran & Pro' | 'Metode & Teknis'
}

export const LANDING_FAQ_ITEMS: readonly FaqItem[] = [
  {
    category: 'Akses & Kurikulum',
    q: 'Apakah saya benar-benar bisa belajar dari nol secara gratis?',
    a: 'Ya. Kamu bisa langsung mencoba materi pemula N5 (Jepang), A1 (Inggris US, Jerman & Prancis), dan HSK 1 (Mandarin) tanpa membuat akun. Jika kamu mendaftar akun gratis, seluruh level menengah awal (N4–N3, A2–B1, dan HSK 2–3) juga terbuka penuh lengkap dengan progres streak, Flashcard, dan kuis Grammar.',
  },
  {
    category: 'Akses & Kurikulum',
    q: 'Jika berlangganan Merantalk Pro, apakah semua 5 bahasa langsung terbuka?',
    a: 'Betul. Satu langganan Merantalk Pro otomatis membuka seluruh level lanjutan di semua jalur bahasa aktif — Jepang (N5–N1), Inggris US (A1–C2 / TOEFL iBT), Jerman (A1–C2 / Goethe-Zertifikat), Prancis (A1–C2 / DELF–DALF), dan Mandarin (HSK 1–6) — tanpa biaya tambahan per bahasa.',
  },
  {
    category: 'Pembayaran & Pro',
    q: 'Apa bedanya paket Bulanan, 6 Bulan, dan Tahunan, dan apakah ada auto-debit?',
    a: 'Semua periode membuka fitur Pro yang sama persis: Bulanan Rp 49.000 (30 hari), 6 Bulan Rp 239.000 (~Rp 39.800/bln untuk 180 hari), dan Tahunan Rp 399.000 (~Rp 33.250/bln untuk 365 hari). Pembayaran bersifat per periode tanpa potongan otomatis tersembunyi — kamu bisa memperpanjang kapan saja saat masa aktif berakhir.',
  },
  {
    category: 'Pembayaran & Pro',
    q: 'Metode pembayaran apa saja yang didukung di Midtrans?',
    a: 'Merantalk terhubung dengan Midtrans Snap resmi sehingga mendukung QRIS, Virtual Account bank (BCA, Mandiri, BRI, BNI), serta e-wallet lokal populer (GoPay, OVO, DANA, ShopeePay). Status Pro aktif otomatis begitu transaksi terkonfirmasi.',
  },
  {
    category: 'Metode & Teknis',
    q: 'Bagaimana Merantalk melatih membaca, mendengar, menulis, dan berbicara sekaligus?',
    a: 'Setiap pelajaran dirancang melalui 4 pilar inti: mengenal kosakata & tata bahasa dengan konteks nyata bahasa Indonesia, menyimak pelafalan audio kecepatan normal/pelan (0.6x), menulis/menelusuri goresan Hiragana–Katakana–Hanzi langsung di layar, serta latihan pengucapan terarah sebelum ujian kesiapan.',
  },
  {
    category: 'Akses & Kurikulum',
    q: 'Saya sudah paham dasar bahasa — bisakah langsung lompat ke level menengah/atas?',
    a: 'Pengguna Gratis mengikuti alur unit terstruktur secara bertahap agar fondasi tetap kuat, sementara pengguna Merantalk Pro bebas melompat ke unit, level, atau topik mana pun (termasuk N2–N1, B2–C2, dan HSK 4–6) kapan saja.',
  },
] as const

export const PAYMENT_STATUS_BADGE_MAP: Record<string, { label: string; className: string }> = {
  paid: { label: 'Berhasil', className: 'bg-emerald-100 text-emerald-800 border-emerald-200' },
  pending: { label: 'Menunggu', className: 'bg-amber-100 text-amber-800 border-amber-200' },
  failed: { label: 'Gagal', className: 'bg-rose-100 text-rose-800 border-rose-200' },
  expired: { label: 'Kedaluwarsa', className: 'bg-slate-100 text-slate-600 border-slate-200' },
  cancelled: { label: 'Dibatalkan', className: 'bg-slate-100 text-slate-600 border-slate-200' },
  refunded: { label: 'Dikembalikan', className: 'bg-indigo-100 text-indigo-800 border-indigo-200' },
}

export function formatProExpiryDate(isoDate?: string | null): string | null {
  if (!isoDate) return null
  const parsed = new Date(isoDate)
  if (Number.isNaN(parsed.getTime())) return null
  return parsed.toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  })
}
