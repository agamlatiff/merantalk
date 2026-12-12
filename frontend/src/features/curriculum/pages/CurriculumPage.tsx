import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  BookOpen,
  CheckCircle,
  Crown,
  LockSimple,
  Play,
  Sparkle,
  Translate,
  UserPlus,
  WarningCircle,
  X,
} from '@phosphor-icons/react'
import { StickerIcon } from '@/shared/components/ui/StickerArt'
import { AppLeftSidebar } from "@/shared/components/layout/left-sidebar/AppLeftSidebar"
import { AppTopBar } from "@/shared/components/layout/top-bar/AppTopBar"
import { AppRightSidebar } from "@/shared/components/layout/right-sidebar/AppRightSidebar"
import { TrackSwitcherModal } from "@/shared/components/layout/top-bar/TrackSwitcherModal"
import { GuestLoginPromptModal } from "@/features/auth/components/GuestLoginPromptModal"
import { Button3D } from "@/shared/components/ui/Button3D"
import { Skeleton } from "@/shared/components/ui/Skeleton"
import { TierUpgradeBanner } from "@/shared/components/ui/TierUpgradeBanner"
import { checkLevelAccess } from "@/shared/utils/levelAccess"
import { BUTTON_3D_TOKENS } from "@/shared/tokens/elevationTokens"
import {
  SpotlightTourOverlay,
  type SpotlightTourStep,
} from "@/shared/components/ui/SpotlightTourOverlay"
import { CurriculumCommandPalette } from "@/features/curriculum/components/CurriculumCommandPalette"
import { CurriculumMapView } from "@/features/curriculum/components/map-view/CurriculumMapView"
import { MistakeClinicCard } from "@/features/curriculum/components/MistakeClinicCard"
import { StudyGoalBanner } from "@/features/curriculum/components/StudyGoalBanner"
import { useCurriculumPage } from "@/features/curriculum/hooks/useCurriculumPage"
import {
  formatLevelDisplayLabel,
  getDefaultBeginnerLevel,
  supportsEnglishAlphabetStudio,
  supportsGermanAlphabetStudio,
  supportsKanaBoard,
  supportsMandarinPinyinStudio,
} from "@/shared/constants/languageCatalog"

const buildCurriculumTourSteps = (langCode: string): SpotlightTourStep[] => {
  const isJa = supportsKanaBoard(langCode)
  const isDe = supportsGermanAlphabetStudio(langCode)
  const isEn = supportsEnglishAlphabetStudio(langCode)
  const isZh = supportsMandarinPinyinStudio(langCode)

  return [
    {
      id: 'active-node',
      targetSelector: '[data-tour="active-lesson-node"]',
      badge: 'Peta Belajar',
      title: 'Mulai dari Pelajaran yang Aktif',
      description:
        'Setiap lingkaran di peta ini adalah satu pelajaran singkat. Klik lingkaran yang menyala untuk membaca materi pengantar sebelum mulai latihan.',
      mascotEmotion: 'studying',
      placement: 'bottom',
      padding: 12,
    },
    ...(isJa || isDe || isEn || isZh
      ? [
          {
            id: 'nav-kana',
            targetSelector: '[data-tour="nav-kana"]',
            badge: 'Langkah 1',
            title: isDe
              ? 'Kenali Alfabet & Bunyi Jerman'
              : isEn
                ? 'Kenali Bunyi & Ejaan Inggris'
                : isZh
                  ? 'Kenali Aksara Hanzi'
                  : 'Kenali Aksara Dasar',
            description: isDe
              ? 'Baru mulai dari nol? Kenali 26 huruf A–Z, huruf khusus (Ä, Ö, Ü, ß), dan cara mengeja dengan audio penutur asli di menu Huruf.'
              : isEn
                ? 'Baru mulai dari nol? Latih vokal pendek vs panjang, bunyi th/sh/ch, dan cara mengeja huruf A–Z Amerika di menu Huruf.'
                : isZh
                  ? 'Kenali Hanzi dasar, radikal pembentuk makna, dan 4 nada lengkap dengan audio & latihan tulis di menu Aksara.'
                  : 'Baru mulai dari nol? Kenali huruf Hiragana, Katakana & Kanji lengkap dengan audio penutur asli dan latihan cepat di menu Aksara.',
            mascotEmotion: 'explaining' as const,
            placement: 'right' as const,
            padding: 8,
          },
        ]
      : []),
  {
    id: 'nav-flashcards',
    targetSelector: '[data-tour="nav-flashcards"]',
    badge: 'Langkah 2',
    title: 'Hafalan Cerdas dengan Flashcard',
    description:
      'Ulangi huruf dan kosakata harian memakai dek Flashcard pintar. Sistem pengingat otomatis menjadwalkan kartu sebelum kamu sempat lupa.',
    mascotEmotion: 'idea',
    placement: 'right',
    padding: 8,
  },
  {
    id: 'nav-grammar',
    targetSelector: '[data-tour="nav-grammar"]',
    badge: 'Langkah 3',
    title: 'Pahami Rumus Pola Kalimat',
    description:
      'Bingung cara menyusun kalimat? Buka menu Grammar untuk melihat rumus warna-warni, arti kata per bagian, dan kuis pemahaman singkat.',
    mascotEmotion: 'reading',
    placement: 'right',
    padding: 8,
  },
  {
    id: 'right-streak-quests',
    targetSelector: '[data-tour="right-streak-quests"]',
    badge: 'Target Harian',
    title: 'Jaga Api Streak & Misi Harian',
    description:
      'Belajar 5–15 menit setiap hari untuk menjaga streak harian dan menuntaskan Misi Harian agar bonus XP serta Gems cepat terkumpul.',
    mascotEmotion: 'onFire',
    placement: 'left',
    padding: 10,
  },
  {
    id: 'right-daily-card',
    targetSelector: '[data-tour="right-daily-card"]',
    badge: 'Kosakata Harian',
    title: 'Kartu Bahasa Harian',
    description:
      'Temukan satu kosakata praktis baru setiap hari di sini agar kosakata kerja dan sehari-hari makin menempel.',
    mascotEmotion: 'celebrate',
    placement: 'left',
    padding: 10,
  },
  ]
}

const LEVEL_TRACK_SUBLABELS: Record<string, string> = {
  N5: 'Pemula',
  N4: 'Dasar Kerja',
  N3: 'Menengah',
  N2: 'Karier · Pro',
  N1: 'Mahir · Pro',
  A1: 'Pemula',
  A2: 'Dasar',
  B1: 'Menengah',
  B2: 'Menengah Atas · Pro',
  C1: 'Akademik · Pro',
  C2: 'Mastery · Pro',
  HSK1: 'Pemula',
  HSK2: 'Dasar',
  HSK3: 'Menengah',
  HSK4: 'Menengah Atas · Pro',
  HSK5: 'Karier · Pro',
  HSK6: 'Mahir · Pro',
}

const ZERO_BEGINNER_DISMISSED_STORAGE_KEY = 'merantalk_zero_beginner_card_dismissed_v1'

function loadDismissedZeroBeginnerLevels(): Record<string, boolean> {
  try {
    const raw = window.localStorage.getItem(ZERO_BEGINNER_DISMISSED_STORAGE_KEY)
    if (!raw) return {}
    const parsed: unknown = JSON.parse(raw)
    if (typeof parsed !== 'object' || parsed === null || Array.isArray(parsed)) {
      return {}
    }
    const result: Record<string, boolean> = {}
    for (const [key, value] of Object.entries(parsed)) {
      if (value === true) {
        result[key] = true
      }
    }
    return result
  } catch {
    return {}
  }
}

/**
 * CurriculumPage (SSOT Master Language Learning Screen)
 * Declarative learning hub hosting the Interactive Peta Belajar Map View,
 * Grammar Reference modal, and enrolled Language Switcher powered by backend Curriculum APIs.
 */
export const CurriculumPage = () => {
  const { curriculum, status, modals, actions } = useCurriculumPage()
  const activeLanguage = curriculum.data?.language
  const [dismissedZeroBeginnerLevels, setDismissedZeroBeginnerLevels] = useState<
    Record<string, boolean>
  >(loadDismissedZeroBeginnerLevels)
  const [isCommandPaletteOpen, setIsCommandPaletteOpen] = useState(false)

  const selectedLevelCode = curriculum.selectedLevelCode
  const isLevelAllowed = curriculum.levelAccess.allowed
  const accessibleCurriculumData = isLevelAllowed ? curriculum.data : null
  const activeEnrollment =
    curriculum.enrollments.find((e) => e.language_id === curriculum.currentLanguageId) ??
    curriculum.enrollments.find((e) => e.is_active) ??
    null
  const isZeroBeginnerLevel =
    selectedLevelCode === 'N5' || selectedLevelCode === 'A1' || selectedLevelCode === 'HSK1'
  const showZeroBeginnerCard =
    !status.isLoading &&
    curriculum.levelAccess.allowed &&
    isZeroBeginnerLevel &&
    curriculum.metrics.completedLessonsCount === 0 &&
    !dismissedZeroBeginnerLevels[selectedLevelCode]

  const activeLangCode = (activeLanguage?.code ?? '').trim().toLowerCase()
  const firstLessonNode = curriculum.data?.units?.[0]?.lessons?.[0]
  const firstLessonRoute = firstLessonNode
    ? `/learn/${encodeURIComponent(firstLessonNode.slug || firstLessonNode.id)}`
    : activeLangCode === 'de'
      ? '/learn/de-a1-u0-alfabet-az'
      : activeLangCode.startsWith('en')
        ? '/learn/en-a1-u0-alfabet-az'
        : activeLangCode === 'zh'
          ? '/learn/zh-hsk1-u0-empat-nada'
          : supportsKanaBoard(activeLangCode)
            ? '/learn/n5-vokal-utama-hiragana'
            : '/curriculum'

  const handleDismissZeroBeginnerCard = () => {
    setDismissedZeroBeginnerLevels((prev) => {
      const next = { ...prev, [selectedLevelCode]: true }
      try {
        window.localStorage.setItem(ZERO_BEGINNER_DISMISSED_STORAGE_KEY, JSON.stringify(next))
      } catch {
        // Ignore storage quota/privacy mode errors
      }
      return next
    })
  }

  return (
    <div className="min-h-screen w-full overflow-x-clip bg-[#FAFAF9] text-slate-900 font-sans flex selection:bg-blue-600/20">
      {/* ── 1. LEFT COMPACT NAV RAIL (SSOT) ── */}
      <AppLeftSidebar />

      {/* ── 2. MAIN APP CANVAS (CENTER STAGE + RIGHT SIDEBAR) ── */}
      <div className="flex-1 min-w-0 flex flex-col xl:flex-row pb-20 md:pb-8 xl:pb-0">
        {/* ══════ CENTER CONTENT STAGE ══════ */}
        <main className="flex-1 min-w-0 px-3.5 sm:px-8 py-4 sm:py-5 pb-12 space-y-4 sm:space-y-5">
          {/* ── CONTEXTUAL TOP BAR ── */}
          <AppTopBar
            activeTrack={curriculum.currentLanguageId}
            activeLevelCode={curriculum.selectedLevelCode}
            onOpenCourseSwitcher={actions.openSwitcher}
            onOpenMobileSidebar={() => actions.setIsMobileDrawerOpen(true)}
            completedCount={curriculum.metrics.completedLessonsCount}
            totalCount={curriculum.metrics.totalLessonsCount}
            progressPercent={curriculum.metrics.overallProgress}
            unitLabel="Pelajaran"
            breadcrumbs={[
              { label: 'Beranda', to: '/curriculum' },
              { label: 'Kurikulum' },
              ...(curriculum.data?.level?.code
                ? [{ label: formatLevelDisplayLabel(curriculum.data.level) }]
                : []),
            ]}
          />

          {/* ── CELEBRATORY TRIAL SYNC BANNER (AFTER LOGIN/REGISTER) ── */}
          {status.syncedSummary && (
            <div className="bg-emerald-50 border-2 border-emerald-300 rounded-2xl p-4 flex items-center justify-between gap-3 shadow-xs animate-pop">
              <div className="flex items-start gap-2.5 min-w-0">
                <CheckCircle weight="fill" className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <div className="min-w-0">
                  <p className="font-brand font-black text-xs sm:text-sm text-emerald-950">
                    Progres Mode Coba Berhasil Disimpan ke Akunmu!
                  </p>
                  <p className="text-xs text-emerald-800 font-medium">
                    {status.syncedSummary.lessonsCount} pelajaran Unit 1 dan +{status.syncedSummary.xpEarned} XP sudah resmi tercatat di profilmu.
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={actions.dismissSyncedSummary}
                aria-label="Tutup pemberitahuan sinkronisasi"
                className="w-8 h-8 rounded-xl bg-emerald-100 hover:bg-emerald-200 text-emerald-700 flex items-center justify-center shrink-0 cursor-pointer"
              >
                <X weight="bold" className="w-4 h-4" />
              </button>
            </div>
          )}

          {/* ── GUEST PREVIEW MODE WELCOME BANNER ── */}
          {status.isGuest && !status.isGuestBannerDismissed && (() => {
            const firstUnitNum =
              curriculum.data?.units?.some((u) => u.order_index === 0) ? 0 : 1
            return (
              <div className="bg-gradient-to-r from-blue-50 via-sky-50/75 to-white border-2 border-blue-200 rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-2xs">
                <div className="flex items-start gap-2.5 min-w-0">
                  <Sparkle weight="fill" className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
                  <div className="min-w-0">
                    <p className="font-brand font-black text-xs sm:text-sm text-slate-900">
                      Mode Coba Tanpa Login Aktif — Unit {firstUnitNum} Terbuka Penuh!
                    </p>
                    <p className="text-xs text-slate-600 font-medium">
                      Klik pelajaran Unit {firstUnitNum} di bawah untuk langsung belajar. Daftar akun gratis kapan saja untuk menyimpan XP &amp; membuka seluruh unit lanjutan.
                    </p>
                  </div>
                </div>
              <div className="flex items-center gap-2 shrink-0">
                <Link
                  to="/register?from=guest"
                  className={`${BUTTON_3D_TOKENS.base} ${BUTTON_3D_TOKENS.variants.blue} ${BUTTON_3D_TOKENS.sizes.sm} text-xs`}
                >
                  <UserPlus weight="bold" className="w-4 h-4 shrink-0" />
                  <span>Daftar Gratis</span>
                </Link>
                <button
                  type="button"
                  onClick={actions.dismissGuestBanner}
                  aria-label="Tutup banner mode coba"
                  className="w-8 h-8 rounded-xl bg-white hover:bg-slate-100 border border-slate-200 text-slate-500 flex items-center justify-center cursor-pointer"
                >
                  <X weight="bold" className="w-4 h-4" />
                </button>
              </div>
            </div>
            )
          })()}

          {/* ── INACTIVE LANGUAGE ACTIVATION BANNER ── */}
          {curriculum.isViewingInactiveTrack && activeLanguage && (
            <div className="bg-amber-50 border-2 border-amber-300 rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-xs">
              <div className="flex items-start gap-2.5 min-w-0">
                <Sparkle weight="fill" className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                <div className="min-w-0">
                  <p className="font-brand font-black text-xs sm:text-sm text-amber-950">
                    Sedang Melihat Kurikulum {activeLanguage.name}
                  </p>
                  <p className="text-xs text-amber-800 font-medium">
                    Aktifkan bahasa ini untuk membuka akses latihan dan menyimpan progres harianmu.
                  </p>
                </div>
              </div>
              <Button3D
                variant="amber"
                size="sm"
                onClick={actions.handleActivateCurrentTrack}
                loading={status.isSwitchingLanguage}
                loadingText="Mengaktifkan..."
                className="shrink-0 text-xs"
              >
                Aktifkan Bahasa Ini
              </Button3D>
            </div>
          )}

          {/* ── NETWORK ERROR BANNER ── */}
          {status.error && (
            <div className="bg-rose-50 border-2 border-rose-300 rounded-3xl p-5 text-rose-800 flex items-center justify-between gap-4 shadow-xs">
              <div className="flex items-center gap-2.5 min-w-0">
                <WarningCircle weight="fill" className="w-5 h-5 text-rose-600 shrink-0" />
                <span className="text-xs font-semibold">{status.error}</span>
              </div>
              <Button3D
                variant="rose"
                size="sm"
                loading={status.isFetching}
                loadingText="Memuat..."
                onClick={actions.refetch}
                className="shrink-0 text-xs"
              >
                Coba Lagi
              </Button3D>
            </div>
          )}

          {/* ── INITIAL LOADING SKELETON FOR COMPACT COMMAND BAR ── */}
          {status.isLoading && !curriculum.data && (
            <div className="bg-white border-2 border-slate-200/90 border-b-[4px] border-b-slate-300 rounded-2xl p-2 sm:p-2.5 flex flex-col lg:flex-row lg:items-center justify-between gap-2.5">
              <div className="flex items-center gap-1 bg-slate-100/85 p-1 rounded-xl w-full lg:w-fit">
                {[0, 1, 2, 3, 4].map((idx) => (
                  <Skeleton
                    key={idx}
                    tone={idx === 0 ? 'blue' : 'soft'}
                    className="flex-1 lg:w-12 h-8 rounded-lg"
                  />
                ))}
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <Skeleton tone="emerald" className="h-9 w-32 rounded-xl" />
                <Skeleton tone="amber" className="h-9 w-28 rounded-xl" />
                <Skeleton tone="blue" className="h-9 w-34 rounded-xl" />
              </div>
            </div>
          )}

          {/* ── UNIFIED STICKER COMMAND BAR (LEVELS + STUDIO + EXAM + GOAL) ── */}
          {(() => {
            const hasLevelSwitcher = curriculum.availableLevelCodes.length > 1
            const hasReadinessShortcut = Boolean(
              !status.isGuest &&
                activeLanguage?.code &&
                curriculum.selectedLevelCode &&
                curriculum.levelAccess.allowed
            )
            const studioShortcutRoute =
              supportsKanaBoard(activeLangCode)
                ? '/kana/hiragana'
                : activeLangCode === 'de'
                  ? '/alfabet/de'
                  : supportsEnglishAlphabetStudio(activeLangCode)
                    ? '/alfabet/en'
                    : supportsMandarinPinyinStudio(activeLangCode)
                      ? '/alfabet/zh'
                      : null
            const hasStudioShortcut = Boolean(!showZeroBeginnerCard && studioShortcutRoute)
            const hasGoalControl = Boolean(
              curriculum.currentLanguageId &&
                activeLanguage &&
                !status.isGuest &&
                !curriculum.isViewingInactiveTrack
            )
            const usesScriptBrushSticker =
              supportsKanaBoard(activeLangCode) || supportsMandarinPinyinStudio(activeLangCode)

            if (!hasLevelSwitcher && !hasReadinessShortcut && !hasStudioShortcut && !hasGoalControl) {
              return null
            }

            const hasRightActions = Boolean(
              hasStudioShortcut || hasReadinessShortcut || hasGoalControl
            )

            return (
              <section
                aria-label="Kontrol level dan target kurikulum"
                className={`bg-white border-2 border-slate-200/90 border-b-[4px] border-b-slate-300 rounded-2xl p-2 sm:p-2.5 flex flex-col lg:flex-row lg:items-center justify-between gap-2.5 shadow-2xs ${
                  hasRightActions ? 'w-full' : 'w-full lg:w-fit'
                }`}
              >
                {hasLevelSwitcher && (
                  <div
                    role="group"
                    aria-label="Level kurikulum"
                    className="w-full lg:w-fit flex items-center flex-wrap sm:flex-nowrap gap-1 bg-slate-100/85 p-1 rounded-xl border border-slate-200/60"
                  >
                    {curriculum.availableLevelCodes.map((code) => {
                      const isActive = curriculum.selectedLevelCode === code
                      const access = checkLevelAccess(code, {
                        isAuthenticated: !status.isGuest,
                        isPro: status.isPro,
                      })
                      const isProTier = access.requiredTier === 'pro'
                      const subLabel = LEVEL_TRACK_SUBLABELS[code] ?? 'Level'

                      return (
                        <button
                          key={code}
                          type="button"
                          disabled={status.isSwitchingLanguage}
                          aria-pressed={isActive}
                          title={`${code} · ${subLabel}`}
                          onClick={() => actions.handleSelectLevel(code)}
                          className={`flex-1 lg:flex-initial min-w-[46px] inline-flex items-center justify-center gap-1 px-2.5 sm:px-3 py-1.5 rounded-lg text-xs font-brand font-black transition-all cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${
                            isActive
                              ? 'bg-[#2563EB] text-white shadow-[0_2px_0_0_#1D4ED8]'
                              : !access.allowed
                                ? 'text-slate-500 hover:text-slate-800 hover:bg-white/70'
                                : 'text-slate-700 hover:text-slate-900 hover:bg-white'
                          }`}
                        >
                          <span className="leading-none tracking-tight">{code}</span>
                          {isActive && status.isFetching && !status.isLoading ? (
                            <span
                              aria-hidden="true"
                              className="w-3 h-3 rounded-full border-2 border-blue-200 border-t-white animate-spin shrink-0"
                            />
                          ) : isProTier ? (
                            <Crown
                              weight="fill"
                              className={`w-3 h-3 shrink-0 ${
                                isActive ? 'text-amber-200' : 'text-amber-500'
                              }`}
                              aria-label="Khusus Pro"
                            />
                          ) : !access.allowed ? (
                            <LockSimple
                              weight="bold"
                              className={`w-3 h-3 shrink-0 ${
                                isActive ? 'text-blue-100' : 'text-slate-400'
                              }`}
                              aria-label="Perlu masuk"
                            />
                          ) : null}
                        </button>
                      )
                    })}
                  </div>
                )}

                {(hasStudioShortcut || hasReadinessShortcut || hasGoalControl) && (
                  <div className="flex flex-wrap items-center gap-2 lg:justify-end">
                    {hasStudioShortcut && studioShortcutRoute && (
                      <Link
                        to={studioShortcutRoute}
                        className="group inline-flex items-center justify-center gap-2 px-3 py-1.5 rounded-xl bg-gradient-to-b from-emerald-50 to-teal-50/80 hover:from-emerald-100/80 hover:to-teal-50 border-2 border-emerald-200/90 border-b-[3px] border-b-emerald-300 active:translate-y-0.5 active:border-b-2 text-xs font-brand font-black text-emerald-950 transition-all shrink-0"
                      >
                        <StickerIcon
                          kind={usesScriptBrushSticker ? 'brush' : 'headphones'}
                          size={22}
                          shadow={false}
                          className="group-hover:scale-110 transition-transform"
                        />
                        <span>
                          {usesScriptBrushSticker ? 'Papan Aksara' : 'Studio Huruf'}
                        </span>
                      </Link>
                    )}

                    {hasReadinessShortcut && activeLanguage?.code && curriculum.selectedLevelCode && (
                      <Link
                        to={`/exam/${encodeURIComponent(activeLanguage.code.trim().toLowerCase())}/${encodeURIComponent(curriculum.selectedLevelCode.trim().toLowerCase())}`}
                        title={`Ikuti Ujian Kesiapan ${curriculum.selectedLevelCode} untuk lompat level`}
                        className="group inline-flex items-center justify-center gap-2 px-3 py-1.5 rounded-xl bg-gradient-to-b from-amber-50 to-yellow-50/80 hover:from-amber-100/80 hover:to-yellow-50 border-2 border-amber-200/90 border-b-[3px] border-b-amber-300 active:translate-y-0.5 active:border-b-2 text-xs font-brand font-black text-amber-950 transition-all shrink-0"
                      >
                        <StickerIcon
                          kind="certificate"
                          size={22}
                          shadow={false}
                          className="group-hover:scale-110 transition-transform"
                        />
                        <span>Ujian {curriculum.selectedLevelCode}</span>
                      </Link>
                    )}

                    {hasGoalControl && curriculum.currentLanguageId && activeLanguage && (
                      <StudyGoalBanner
                        languageId={curriculum.currentLanguageId}
                        languageCode={activeLanguage.code}
                        languageName={activeLanguage.name}
                        availableLevelCodes={curriculum.availableLevelCodes}
                        availableLevels={curriculum.data?.available_levels}
                        isGuest={status.isGuest}
                        isViewingInactiveTrack={curriculum.isViewingInactiveTrack}
                        variant="compact"
                      />
                    )}
                  </div>
                )}
              </section>
            )
          })()}

          {/* ── MISTAKE CLINIC RIBBON (WHEN ACTIVE) ── */}
          {curriculum.currentLanguageId && activeLanguage && (
            <MistakeClinicCard
              languageId={curriculum.currentLanguageId}
              languageName={activeLanguage.name}
              isGuest={status.isGuest}
              isViewingInactiveTrack={curriculum.isViewingInactiveTrack}
            />
          )}

          {/* ── ZERO-BEGINNER WELCOME CARD ("BARU MULAI DARI 0?") ── */}
          {showZeroBeginnerCard && (
            <section
              aria-label="Panduan baru mulai dari nol"
              className="bg-gradient-to-r from-emerald-50/95 via-white to-sky-50/75 border-2 border-emerald-200/90 rounded-2xl p-4 sm:p-5 flex flex-col gap-3 shadow-[0_3px_0_0_#A7F3D0]"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-start gap-2.5 min-w-0">
                  <div className="w-9 h-9 rounded-xl bg-emerald-100 border border-emerald-300/80 text-emerald-700 flex items-center justify-center shrink-0 mt-0.5">
                    <Sparkle weight="fill" className="w-5 h-5" />
                  </div>
                  <div className="min-w-0 space-y-1">
                    <p className="font-brand font-black text-sm sm:text-base text-slate-900 leading-tight">
                      Baru Mulai dari 0?
                    </p>
                    <p className="text-xs sm:text-sm font-medium text-slate-600 leading-relaxed">
                      {selectedLevelCode === 'N5'
                        ? 'Kenali dulu bentuk dan bunyi huruf Hiragana serta latihan menulis goresan dasar sebelum masuk ke pelajaran pertama.'
                        : activeLangCode === 'de'
                          ? 'Kenali dulu 4 huruf khusus Jerman (Ä, Ö, Ü, ß) dan bunyi khasnya (ei, ie, sch, z, w) sebelum mulai pelajaran pertama.'
                          : supportsEnglishAlphabetStudio(activeLangCode)
                            ? 'Kenali dulu vokal pendek vs panjang, bunyi th/sh/ch, dan ejaan huruf A–Z Amerika sebelum mulai pelajaran pertama.'
                            : supportsMandarinPinyinStudio(activeLangCode)
                              ? 'Kenali dulu 4 nada Pinyin (mā má mǎ mà), konsonan khas (zh/ch/sh, j/q/x), dan Hanzi dasar sebelum mulai pelajaran pertama.'
                              : 'Mulai santai dari sapaan sehari-hari atau intip dulu panduan pola kalimat dasar biar makin percaya diri.'}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleDismissZeroBeginnerCard}
                  aria-label="Tutup kartu panduan mulai dari nol"
                  className="w-8 h-8 rounded-xl bg-white hover:bg-slate-100 border border-slate-200 text-slate-500 flex items-center justify-center shrink-0 cursor-pointer"
                >
                  <X weight="bold" className="w-4 h-4" />
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-2 sm:pl-11">
                {selectedLevelCode === 'N5' ? (
                  <Link
                    to="/kana"
                    className={`${BUTTON_3D_TOKENS.base} ${BUTTON_3D_TOKENS.variants.emerald} ${BUTTON_3D_TOKENS.sizes.sm} text-xs`}
                  >
                    <Translate weight="bold" className="w-4 h-4 shrink-0" />
                    <span>Buka Papan Huruf &amp; Latihan Menulis</span>
                  </Link>
                ) : activeLangCode === 'de' ? (
                  <>
                    <Link
                      to="/alfabet/de"
                      className={`${BUTTON_3D_TOKENS.base} ${BUTTON_3D_TOKENS.variants.emerald} ${BUTTON_3D_TOKENS.sizes.sm} text-xs`}
                    >
                      <Translate weight="bold" className="w-4 h-4 shrink-0" />
                      <span>Kenali Huruf &amp; Bunyi Jerman (Ä, Ö, Ü, ß)</span>
                    </Link>
                    <Button3D
                      variant="blue"
                      size="sm"
                      onClick={() => actions.handleStartLesson(firstLessonRoute)}
                      className="text-xs"
                    >
                      <Play weight="fill" className="w-4 h-4 shrink-0" />
                      <span>Mulai Pelajaran Pertama</span>
                    </Button3D>
                  </>
                ) : supportsEnglishAlphabetStudio(activeLangCode) ? (
                  <>
                    <Link
                      to="/alfabet/en"
                      className={`${BUTTON_3D_TOKENS.base} ${BUTTON_3D_TOKENS.variants.emerald} ${BUTTON_3D_TOKENS.sizes.sm} text-xs`}
                    >
                      <Translate weight="bold" className="w-4 h-4 shrink-0" />
                      <span>Kenali Bunyi &amp; Ejaan Inggris (th, sh, A–Z)</span>
                    </Link>
                    <Button3D
                      variant="blue"
                      size="sm"
                      onClick={() => actions.handleStartLesson(firstLessonRoute)}
                      className="text-xs"
                    >
                      <Play weight="fill" className="w-4 h-4 shrink-0" />
                      <span>Mulai Pelajaran Pertama</span>
                    </Button3D>
                  </>
                ) : supportsMandarinPinyinStudio(activeLangCode) ? (
                  <>
                    <Link
                      to="/alfabet/zh"
                      className={`${BUTTON_3D_TOKENS.base} ${BUTTON_3D_TOKENS.variants.emerald} ${BUTTON_3D_TOKENS.sizes.sm} text-xs`}
                    >
                      <Translate weight="bold" className="w-4 h-4 shrink-0" />
                      <span>Buka Papan Aksara Hanzi &amp; Pinyin</span>
                    </Link>
                    <Button3D
                      variant="blue"
                      size="sm"
                      onClick={() => actions.handleStartLesson(firstLessonRoute)}
                      className="text-xs"
                    >
                      <Play weight="fill" className="w-4 h-4 shrink-0" />
                      <span>Mulai Pelajaran Pertama</span>
                    </Button3D>
                  </>
                ) : (
                  <>
                    <Button3D
                      variant="emerald"
                      size="sm"
                      onClick={() => actions.handleStartLesson(firstLessonRoute)}
                      className="text-xs"
                    >
                      <Play weight="fill" className="w-4 h-4 shrink-0" />
                      <span>Mulai Pelajaran Pertama</span>
                    </Button3D>
                    <Link
                      to="/grammar"
                      className={`${BUTTON_3D_TOKENS.base} ${BUTTON_3D_TOKENS.variants.blue} ${BUTTON_3D_TOKENS.sizes.sm} text-xs`}
                    >
                      <BookOpen weight="bold" className="w-4 h-4 shrink-0" />
                      <span>Lihat Panduan Dasar</span>
                    </Link>
                  </>
                )}
              </div>
            </section>
          )}

          {/* ── PETA BELAJAR OR TIER GATE ── */}
          {!curriculum.levelAccess.allowed && curriculum.levelAccess.reason !== 'ok' ? (
            <TierUpgradeBanner
              levelCode={curriculum.selectedLevelCode}
              reason={curriculum.levelAccess.reason}
              languageCode={activeLangCode}
              featureLabel="Kurikulum"
              onSelectFreeLevel={() =>
                actions.handleSelectLevel(
                  curriculum.availableLevelCodes[0] ?? getDefaultBeginnerLevel(activeLangCode)
                )
              }
            />
          ) : (
            <CurriculumMapView
              curriculum={curriculum.data}
              isLoading={status.isLoading}
              isFetching={status.isFetching}
              hasError={Boolean(status.error)}
              isGuest={status.isGuest}
              isViewingInactiveTrack={curriculum.isViewingInactiveTrack}
              isActivatingTrack={status.isSwitchingLanguage}
              onActivateTrack={actions.handleActivateCurrentTrack}
              onStartLesson={actions.handleStartLesson}
              onOpenGuestUnlock={actions.openGuestPrompt}
              onOpenCommandPalette={() => setIsCommandPaletteOpen(true)}
            />
          )}
        </main>

        {/* ══════ RIGHT SIDEBAR RAIL (SSOT) ══════ */}
        <AppRightSidebar
          activeTrack={curriculum.currentLanguageId}
          isMobileDrawerOpen={modals.isMobileDrawerOpen}
          onCloseMobileDrawer={() => actions.setIsMobileDrawerOpen(false)}
        />
      </div>

      {/* ── LANGUAGE SWITCHER MODAL ── */}
      <TrackSwitcherModal
        isOpen={modals.isSwitcherOpen}
        onClose={actions.closeSwitcher}
        currentTrack={curriculum.currentLanguageId}
        onSelectTrack={actions.handleSelectLanguage}
        trackProgressMap={curriculum.metrics.trackProgressMap}
      />

      {/* ── GUEST CONVERSION PROMPT MODAL ── */}
      {status.isGuest && (
        <GuestLoginPromptModal
          isOpen={modals.guestPromptReason !== null}
          onClose={actions.closeGuestPrompt}
          reason={modals.guestPromptReason ?? 'locked_unit'}
          pendingXp={curriculum.guestPendingXp}
        />
      )}

      {/* ── QUICK COMMAND PALETTE (CTRL+K / CMD+K) ── */}
      <CurriculumCommandPalette
        isOpen={isCommandPaletteOpen}
        onOpenChange={setIsCommandPaletteOpen}
        curriculum={accessibleCurriculumData}
        activeLanguageCode={activeLangCode || (activeEnrollment?.language?.code ?? '').trim().toLowerCase()}
        selectedLevelCode={selectedLevelCode}
        isGuest={status.isGuest}
        isLevelLocked={!isLevelAllowed}
        onStartLesson={actions.handleStartLesson}
        onOpenGuestUnlock={actions.openGuestPrompt}
      />

      {/* ── SPOTLIGHT PRODUCT TOUR ── */}
      <SpotlightTourOverlay
        isOpen={modals.isTourOpen}
        steps={buildCurriculumTourSteps(activeLangCode || 'ja')}
        onComplete={actions.completeTour}
        onSkip={actions.skipTour}
      />
    </div>
  )
}

