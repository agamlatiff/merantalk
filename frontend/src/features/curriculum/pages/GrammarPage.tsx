import { useEffect, useState, useMemo } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import { ArrowRight, ArrowsClockwise, BookOpen, CheckCircle } from '@phosphor-icons/react'
import { AppLeftSidebar } from '@/shared/components/layout/left-sidebar/AppLeftSidebar'
import { AppTopBar } from '@/shared/components/layout/top-bar/AppTopBar'
import { FilterToolbar } from '@/shared/components/ui/FilterToolbar'
import { Button3D } from '@/shared/components/ui/Button3D'
import { KodiCharacter } from '@/shared/components/ui/KodiCharacter'
import { Skeleton } from '@/shared/components/ui/Skeleton'
import { useUser } from '@/features/user/hooks/useUser'
import { useActiveLanguageCode } from '@/features/exercise/hooks/useActiveSpeechLocale'
import {
  curriculumService,
  GRAMMAR_POINTS_QUERY_KEY,
} from '@/features/curriculum/services/curriculumService'
import type { GrammarPoint } from '@/features/curriculum/types/curriculum'
import {
  formatCategoryLabel,
  isGrammarPointDueForReview,
} from '@/features/curriculum/constants/grammarStyles'
import {
  formatCompactLevelLabel,
  getDefaultBeginnerLevel,
  getLanguageLevelsForFilter,
  getLanguageTrackConfig,
  supportsKanaBoard,
  supportsMandarinPinyinStudio,
} from '@/shared/constants/languageCatalog'
import { useInfiniteSlice } from '@/shared/hooks/useInfiniteSlice'
import { GrammarEditorialCard } from '@/features/curriculum/components/GrammarEditorialCard'
import { TierUpgradeBanner } from '@/shared/components/ui/TierUpgradeBanner'
import { checkLevelAccess, isUserPro } from '@/shared/utils/levelAccess'

/**
 * Full-width 3D tactile Grammar Guide (/grammar):
 * - Unified AppTopBar + AppBreadcrumb + Clean Tactile Hero + 1-Row FilterToolbar.
 * - Dynamically adapts level tabs between JLPT (N5-N1) and CEFR (A1-C2).
 */
export const GrammarPage = () => {
  const { data: userData } = useUser()
  const isAuthenticated = Boolean(userData.isAuthenticated && userData.user)
  const isPro = isUserPro(userData.user)
  const userIdKey = userData.user?.id ?? 'anonymous'
  const activeLanguageCode = useActiveLanguageCode()
  const isJapaneseTrack = supportsKanaBoard(activeLanguageCode)
  const levelCodes = useMemo(
    () => getLanguageLevelsForFilter(activeLanguageCode),
    [activeLanguageCode]
  )
  const defaultLevel = useMemo(
    () => getDefaultBeginnerLevel(activeLanguageCode),
    [activeLanguageCode]
  )
  const levelOptions = useMemo(
    () => [
      ...levelCodes.map((code) => ({ value: code, label: code })),
      { value: 'ALL', label: 'Semua' },
    ],
    [levelCodes]
  )
  const validLevelSet = useMemo(() => new Set(['ALL', ...levelCodes]), [levelCodes])
  const [searchParams, setSearchParams] = useSearchParams()

  const rawLevelParam = searchParams.get('level')
  const levelFilter = useMemo(() => {
    const upper = (rawLevelParam ?? '').trim().toUpperCase()
    return validLevelSet.has(upper) ? upper : defaultLevel
  }, [defaultLevel, rawLevelParam, validLevelSet])
  const levelAccess = useMemo(
    () => checkLevelAccess(levelFilter, { isAuthenticated, isPro }),
    [levelFilter, isAuthenticated, isPro]
  )
  const categoryFilter = searchParams.get('category')?.trim() || 'ALL'
  const reviewFilter = searchParams.get('review')?.trim().toLowerCase() === 'due' ? 'due' : 'all'
  const [searchQuery, setSearchQuery] = useState('')

  useEffect(() => {
    if (!rawLevelParam || rawLevelParam.trim().toUpperCase() !== levelFilter) {
      const next = new URLSearchParams(searchParams)
      next.set('level', levelFilter)
      setSearchParams(next, { replace: true })
    }
  }, [levelFilter, rawLevelParam, searchParams, setSearchParams])

  const handleSelectLevel = (nextLevel: string) => {
    setSearchParams(
      (prev) => {
        const next = new URLSearchParams(prev)
        next.set('level', nextLevel)
        return next
      },
      { replace: true }
    )
  }

  const handleSelectCategory = (nextCat: string) => {
    setSearchParams(
      (prev) => {
        const next = new URLSearchParams(prev)
        next.set('level', levelFilter)
        if (nextCat === 'ALL') {
          next.delete('category')
        } else {
          next.set('category', nextCat)
        }
        return next
      },
      { replace: true }
    )
  }

  const handleSetReviewFilter = (mode: 'all' | 'due') => {
    setSearchParams(
      (prev) => {
        const next = new URLSearchParams(prev)
        next.set('level', levelFilter)
        if (mode === 'due') {
          next.set('review', 'due')
        } else {
          next.delete('review')
        }
        return next
      },
      { replace: true }
    )
  }

  const handleResetFilters = () => {
    setSearchQuery('')
    setSearchParams(
      (prev) => {
        const next = new URLSearchParams(prev)
        next.set('level', levelFilter)
        next.delete('category')
        next.delete('review')
        return next
      },
      { replace: true }
    )
  }

  const {
    data: grammarPoints = [],
    isLoading,
    isFetching,
    isError,
    refetch,
  } = useQuery({
    queryKey: [...GRAMMAR_POINTS_QUERY_KEY, userIdKey, activeLanguageCode],
    queryFn: ({ signal }) =>
      curriculumService.getGrammarPointsByFilter(activeLanguageCode, undefined, { signal }),
    staleTime: 1000 * 60 * 5,
  })

  const levelCounts = useMemo(() => {
    const counts: Record<string, number> = {
      ALL: 0,
    }
    for (const code of levelCodes) {
      counts[code] = 0
    }
    for (const point of grammarPoints) {
      const code = (point.level_code ?? defaultLevel).toUpperCase()
      counts[code] = (counts[code] ?? 0) + 1
      if (checkLevelAccess(code, { isAuthenticated, isPro }).allowed) {
        counts.ALL += 1
      }
    }
    return counts
  }, [defaultLevel, grammarPoints, isAuthenticated, isPro, levelCodes])

  const levelMasteryStats = useMemo(() => {
    const matching =
      levelFilter === 'ALL'
        ? grammarPoints.filter((p) =>
            checkLevelAccess((p.level_code ?? defaultLevel).toUpperCase(), {
              isAuthenticated,
              isPro,
            }).allowed
          )
        : checkLevelAccess(levelFilter, { isAuthenticated, isPro }).allowed
          ? grammarPoints.filter(
              (p) => (p.level_code ?? defaultLevel).toUpperCase() === levelFilter
            )
          : []
    const understoodCount = matching.filter((p) => p.is_understood).length
    return {
      understoodCount,
      totalInLevel: matching.length,
    }
  }, [defaultLevel, grammarPoints, isAuthenticated, isPro, levelFilter])

  const categoryOptions = useMemo(() => {
    const seen = new Set<string>()
    for (const point of grammarPoints) {
      if (point.category) seen.add(point.category)
    }
    return [
      { value: 'ALL', label: 'Kategori: Semua' },
      ...Array.from(seen).map((cat) => ({
        value: cat,
        label: formatCategoryLabel(cat, activeLanguageCode),
      })),
    ]
  }, [activeLanguageCode, grammarPoints])

  const duePointsInScope = useMemo(
    () =>
      grammarPoints.filter((point) => {
        const levelCode = (point.level_code ?? defaultLevel).toUpperCase()
        if (!checkLevelAccess(levelCode, { isAuthenticated, isPro }).allowed) return false
        if (levelFilter !== 'ALL' && levelCode !== levelFilter) return false
        return isGrammarPointDueForReview(point)
      }),
    [defaultLevel, grammarPoints, isAuthenticated, isPro, levelFilter]
  )

  const filteredPoints = useMemo(() => {
    const query = searchQuery.trim().toLowerCase()
    return grammarPoints.filter((point: GrammarPoint) => {
      const levelCode = (point.level_code ?? defaultLevel).toUpperCase()
      if (levelFilter === 'ALL' && !checkLevelAccess(levelCode, { isAuthenticated, isPro }).allowed) {
        return false
      }
      if (levelFilter !== 'ALL' && levelCode !== levelFilter) return false
      if (categoryFilter !== 'ALL' && point.category !== categoryFilter) return false
      if (reviewFilter === 'due' && !isGrammarPointDueForReview(point)) return false
      if (!query) return true

      const exampleMatch = (point.examples ?? []).some(
        (ex) =>
          ex.jp.toLowerCase().includes(query) ||
          ex.reading.toLowerCase().includes(query) ||
          ex.id.toLowerCase().includes(query)
      )

      return (
        point.title.toLowerCase().includes(query) ||
        point.formula.toLowerCase().includes(query) ||
        (point.formula_reading ?? '').toLowerCase().includes(query) ||
        point.explanation.toLowerCase().includes(query) ||
        exampleMatch
      )
    })
  }, [defaultLevel, grammarPoints, levelFilter, categoryFilter, reviewFilter, searchQuery, isAuthenticated, isPro])

  const trackConfig = getLanguageTrackConfig(activeLanguageCode)
  const isMandarinTrack = supportsMandarinPinyinStudio(activeLanguageCode)
  const examBadgePrefix = trackConfig.examFramework
  const {
    visibleCount: grammarVisibleCount,
    hasMore: hasMoreGrammar,
    attachSentinel: attachGrammarSentinel,
  } = useInfiniteSlice(
    filteredPoints.length,
    8,
    8,
    `${activeLanguageCode}:${levelFilter}:${categoryFilter}:${reviewFilter}:${searchQuery}:${filteredPoints.length}`
  )
  const visibleGrammarPoints = filteredPoints.slice(0, grammarVisibleCount)

  return (
    <div className="min-h-screen bg-[#FAFAF9] text-slate-900 font-sans flex selection:bg-blue-600/20">
      <AppLeftSidebar />

      <main className="flex-1 min-w-0 w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-5 pb-24 md:pb-12 space-y-5">
        <AppTopBar
          breadcrumbs={[
            { label: 'Beranda', to: '/curriculum' },
            { label: 'Panduan Grammar' },
            {
              label:
                levelFilter === 'ALL'
                  ? 'Semua Level'
                  : formatCompactLevelLabel(examBadgePrefix, levelFilter),
            },
          ]}
        />

        {/* Compact Action Header matching Flashcards Studio */}
        <section className="rounded-2xl border border-slate-200/90 bg-white px-4 py-3.5 sm:px-5 sm:py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3.5 shadow-2xs">
          <div className="flex items-center gap-3.5 min-w-0">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-b from-blue-500 to-indigo-600 shadow-2xs text-white flex items-center justify-center shrink-0">
              <BookOpen weight="fill" className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <h1 className="text-base sm:text-lg font-brand font-black text-slate-900 tracking-tight leading-tight">
                Panduan Grammar
              </h1>
              <p className="text-xs sm:text-[13px] text-slate-600 font-medium leading-snug mt-0.5">
                Pola kalimat terstruktur, bedah per kata dengan audio, serta cek pemahaman singkat.
              </p>
            </div>
          </div>

          {levelMasteryStats.totalInLevel > 0 && (
            <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-brand font-black bg-emerald-50 text-emerald-700 border border-emerald-200 shrink-0 self-start sm:self-center">
              <CheckCircle weight="fill" className="w-4 h-4 text-emerald-600" />
              <span>
                {levelMasteryStats.understoodCount}/{levelMasteryStats.totalInLevel} Materi Paham
              </span>
            </div>
          )}
        </section>

        {/* Compact 1-Row Segmented + Category + Search Toolbar */}
        <FilterToolbar
          levelOptions={levelOptions.map((opt) => ({
            value: opt.value,
            label: opt.label,
            count: levelCounts[opt.value] ?? 0,
          }))}
          selectedLevel={levelFilter}
          onSelectLevel={(v) => handleSelectLevel(v)}
          categoryOptions={categoryOptions}
          selectedCategory={categoryFilter}
          onSelectCategory={handleSelectCategory}
          searchValue={searchQuery}
          onSearchChange={setSearchQuery}
          searchPlaceholder={
            isJapaneseTrack
              ? 'Cari pola kalimat, partikel, atau contoh...'
              : isMandarinTrack
                ? 'Cari pola kalimat, partikel (吗/的/了), atau contoh Mandarin...'
                : 'Cari pola kalimat, bentuk kata kerja, atau contoh...'
          }
        />

        {/* Scheduled Smart Grammar Review Banner */}
        {!isLoading && duePointsInScope.length > 0 && (
          <section
            aria-label="Jadwal Ulasan Tata Bahasa"
            className="rounded-2xl border border-amber-300/90 bg-amber-50/75 px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-2xs"
          >
            <div className="flex items-center gap-3 min-w-0">
              <span className="w-8 h-8 rounded-xl bg-amber-100 border border-amber-300 text-amber-700 flex items-center justify-center shrink-0">
                <ArrowsClockwise weight="bold" className="w-4 h-4" />
              </span>
              <div className="min-w-0 space-y-0.5">
                <p className="font-brand font-black text-xs sm:text-sm text-amber-950">
                  {duePointsInScope.length} Materi Tata Bahasa Siap Diulas
                </p>
                <p className="text-[11px] font-medium text-amber-900/80">
                  Uji kembali ingatanmu agar pola kalimat tetap nempel jangka panjang.
                </p>
              </div>
            </div>

            <div className="flex items-center flex-wrap gap-2 shrink-0">
              <button
                type="button"
                onClick={() => handleSetReviewFilter(reviewFilter === 'due' ? 'all' : 'due')}
                className={`px-3 py-1.5 rounded-xl border text-xs font-brand font-bold transition-colors cursor-pointer ${
                  reviewFilter === 'due'
                    ? 'bg-amber-600 border-amber-700 text-white'
                    : 'bg-white border-amber-300 text-amber-900 hover:bg-amber-100/70'
                }`}
              >
                {reviewFilter === 'due'
                  ? 'Tampilkan Semua'
                  : `Filter Perlu Diulas (${duePointsInScope.length})`}
              </button>
              <Link
                to={`/grammar/${encodeURIComponent(duePointsInScope[0].code || duePointsInScope[0].id)}#grammar-mini-quiz`}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-xs font-brand font-black transition-colors shadow-2xs"
              >
                <span>Mulai Ulas</span>
                <ArrowRight weight="bold" className="w-3.5 h-3.5" />
              </Link>
            </div>
          </section>
        )}

        {/* Tier Gate or 2-Column Scannable Grammar Catalog */}
        {!levelAccess.allowed && levelAccess.reason !== 'ok' ? (
          <TierUpgradeBanner
            levelCode={levelFilter}
            reason={levelAccess.reason}
            languageCode={activeLanguageCode}
            featureLabel="Panduan Grammar"
            onSelectFreeLevel={() => handleSelectLevel(defaultLevel)}
          />
        ) : isLoading ? (
          <div
            role="status"
            aria-label="Memuat daftar materi grammar"
            className="grid grid-cols-1 md:grid-cols-2 gap-3.5"
          >
            {Array.from({ length: 6 }).map((_, idx) => (
              <div
                key={idx}
                className="bg-white border border-slate-200/90 rounded-2xl overflow-hidden shadow-2xs flex"
              >
                <Skeleton tone="blue" className="w-1.5 shrink-0 rounded-none" />
                <div className="flex-1 min-w-0 p-4 sm:p-5 flex flex-col justify-between gap-3">
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-1.5">
                        <Skeleton className="h-4.5 w-10 rounded-md" />
                        <Skeleton tone="soft" className="h-4.5 w-28 rounded-md" />
                      </div>
                      <Skeleton className="h-3.5 w-7 rounded-md" />
                    </div>
                    <Skeleton className="h-5 w-4/5 rounded-md" />
                    <div className="rounded-xl bg-[#FAFAF9] border border-slate-200/80 px-3 py-2 space-y-1.5">
                      <Skeleton className="h-3.5 w-5/6 rounded-md" />
                      <Skeleton tone="blue" className="h-3 w-1/2 rounded-md" />
                    </div>
                    <div className="space-y-1.5">
                      <Skeleton tone="soft" className="h-3 w-full rounded-md" />
                      <Skeleton tone="soft" className="h-3 w-3/4 rounded-md" />
                    </div>
                  </div>
                  <div className="pt-2.5 flex items-center justify-between gap-2 border-t border-slate-100">
                    <Skeleton tone="soft" className="h-3 w-28 rounded-md" />
                    <Skeleton tone="blue" className="h-3.5 w-16 rounded-md" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : isError ? (
          <div className="bg-rose-50/70 border border-rose-200 rounded-2xl p-8 text-center space-y-4">
            <p className="font-brand font-black text-sm sm:text-base text-rose-800">
              Gagal memuat daftar materi grammar. Periksa koneksi internet kamu lalu coba lagi.
            </p>
            <Button3D
              variant="rose"
              size="sm"
              loading={isFetching}
              loadingText="Memuat..."
              onClick={() => void refetch()}
              className="mx-auto"
            >
              Coba Lagi
            </Button3D>
          </div>
        ) : filteredPoints.length === 0 ? (
          <div className="bg-white border border-slate-200/90 rounded-2xl p-8 text-center space-y-3 shadow-2xs">
            <div className="flex justify-center">
              <KodiCharacter emotion="curious" size={88} interactive />
            </div>
            <div className="space-y-1">
              <p className="font-brand font-black text-base text-slate-800">
                Tidak ada materi grammar yang cocok
              </p>
              <p className="text-xs sm:text-sm text-slate-500">
                Coba pilih tingkat {examBadgePrefix} lain atau ubah kata kunci pencarianmu.
              </p>
            </div>
            {(searchQuery.trim().length > 0 || categoryFilter !== 'ALL' || reviewFilter === 'due') && (
              <Button3D
                variant="white"
                size="sm"
                onClick={handleResetFilters}
                className="text-xs px-4 py-2 mx-auto"
              >
                Reset Filter
              </Button3D>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            {visibleGrammarPoints.map((point, pointIdx) => (
              <GrammarEditorialCard
                key={point.id}
                point={point}
                index={pointIdx}
                languageCode={activeLanguageCode}
              />
            ))}
            {hasMoreGrammar && (
              <div
                ref={attachGrammarSentinel}
                className="col-span-full py-3 text-center text-xs font-semibold text-slate-400"
              >
                Memuat materi grammar berikutnya ({visibleGrammarPoints.length}/{filteredPoints.length})...
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  )
}
