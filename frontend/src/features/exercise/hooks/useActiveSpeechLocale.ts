import { useMemo } from 'react'
import { useLocation, useParams } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import { useAuthStore } from '@/features/auth/store/authStore'
import { useGuestTrialStore } from '@/features/auth/store/guestTrialStore'
import { languageService } from '@/features/curriculum/services/languageService'
import {
  LANGUAGES_QUERY_KEY,
  getLanguageEnrollmentsQueryKey,
} from '@/shared/constants/queryKeys'
import { resolveSpeechLocale } from '@/features/exercise/utils/exerciseHelpers'
import {
  resolveDefaultGuestLanguage,
  resolveLanguageCodeFromSlug,
} from '@/shared/constants/languageCatalog'

const resolveStudioRouteLanguageCode = (pathname: string): string | null => {
  const path = pathname.trim().toLowerCase()
  if (path === '/pinyin' || path === '/alfabet/zh') return 'zh'
  if (path === '/alfabet/de') return 'de'
  if (path === '/alfabet/en') return 'en-us'
  if (path === '/alfabet/fr') return 'fr'
  if (path === '/kana' || path.startsWith('/kana/')) return 'ja'
  return null
}

/**
 * Resolves the learner's active language ISO code dynamically for both authenticated learners
 * (from studio route, previewed curriculum slug, or active enrollment) and guests.
 */
export const useActiveLanguageCode = (): string => {
  const userId = useAuthStore((state) => state.user?.id ?? 'anonymous')
  const guestPreferredLanguageId = useGuestTrialStore((state) => state.preferredLanguageId)
  const { pathname, search } = useLocation()
  const { languageId: routeLanguageId } = useParams<{ languageId?: string }>()
  const isGuest = userId === 'anonymous'
  const studioLang = resolveStudioRouteLanguageCode(pathname)
  const queryLangParam = useMemo(
    () => new URLSearchParams(search).get('lang')?.trim().toLowerCase() ?? '',
    [search]
  )

  const enrollmentsQuery = useQuery({
    queryKey: getLanguageEnrollmentsQueryKey(userId),
    queryFn: ({ signal }) => languageService.getUserEnrollments({ signal }),
    enabled: !isGuest,
    staleTime: 60_000,
    retry: false,
  })

  const languagesQuery = useQuery({
    queryKey: LANGUAGES_QUERY_KEY,
    queryFn: ({ signal }) => languageService.listLanguages({ signal }),
    enabled: isGuest || Boolean(routeLanguageId),
    staleTime: 1000 * 60 * 10,
    retry: false,
  })

  return useMemo(() => {
    if (studioLang) {
      return studioLang
    }

    if (!isGuest) {
      const enrollments = enrollmentsQuery.data ?? []
      const explicitLang = (routeLanguageId || queryLangParam).trim().toLowerCase()
      if (explicitLang) {
        const matched = enrollments.find(
          (item) =>
            item.language_id?.toLowerCase() === explicitLang ||
            item.language?.code?.trim().toLowerCase() === explicitLang
        )
        if (matched?.language?.code) {
          return matched.language.code.trim().toLowerCase()
        }
        const catalogMatched = (languagesQuery.data ?? []).find(
          (item) =>
            item.id?.toLowerCase() === explicitLang ||
            item.code?.trim().toLowerCase() === explicitLang
        )
        if (catalogMatched?.code) {
          return catalogMatched.code.trim().toLowerCase()
        }
        const slugResolved = resolveLanguageCodeFromSlug(explicitLang)
        if (slugResolved) {
          return slugResolved
        }
      }
      const active = enrollments.find((item) => item.is_active) ?? enrollments[0]
      return active?.language?.code?.trim().toLowerCase() || 'ja'
    }

    const languages = languagesQuery.data ?? []
    const requested = (routeLanguageId || queryLangParam || guestPreferredLanguageId || '').trim().toLowerCase()
    const target = resolveDefaultGuestLanguage(languages, requested)
    return target?.code?.trim().toLowerCase() || 'ja'
  }, [
    enrollmentsQuery.data,
    guestPreferredLanguageId,
    isGuest,
    languagesQuery.data,
    queryLangParam,
    routeLanguageId,
    studioLang,
  ])
}

/**
 * Resolves the learner's active language UUID when available (useful for guest curriculum lookups).
 */
export const useActiveLanguageId = (): string | undefined => {
  const userId = useAuthStore((state) => state.user?.id ?? 'anonymous')
  const guestPreferredLanguageId = useGuestTrialStore((state) => state.preferredLanguageId)
  const { languageId: routeLanguageId } = useParams<{ languageId?: string }>()
  const isGuest = userId === 'anonymous'

  const enrollmentsQuery = useQuery({
    queryKey: getLanguageEnrollmentsQueryKey(userId),
    queryFn: ({ signal }) => languageService.getUserEnrollments({ signal }),
    enabled: !isGuest,
    staleTime: 60_000,
    retry: false,
  })

  const languagesQuery = useQuery({
    queryKey: LANGUAGES_QUERY_KEY,
    queryFn: ({ signal }) => languageService.listLanguages({ signal }),
    enabled: isGuest,
    staleTime: 1000 * 60 * 10,
    retry: false,
  })

  return useMemo(() => {
    if (!isGuest) {
      const enrollments = enrollmentsQuery.data ?? []
      const active = enrollments.find((item) => item.is_active) ?? enrollments[0]
      return active?.language_id
    }

    const languages = languagesQuery.data ?? []
    const requested = (routeLanguageId || guestPreferredLanguageId || '').trim().toLowerCase()
    const target = resolveDefaultGuestLanguage(languages, requested)
    return target?.id
  }, [enrollmentsQuery.data, guestPreferredLanguageId, isGuest, languagesQuery.data, routeLanguageId])
}

/**
 * Resolves the learner's active language into a BCP-47 speech locale.
 */
export const useActiveSpeechLocale = () => {
  const activeLanguageCode = useActiveLanguageCode()
  return useMemo(() => resolveSpeechLocale(activeLanguageCode), [activeLanguageCode])
}
