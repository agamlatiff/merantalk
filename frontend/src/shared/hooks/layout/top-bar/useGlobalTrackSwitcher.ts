import { useCallback, useRef, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { isAxiosError } from 'axios'
import { toast } from 'sonner'
import { useAuthStore } from '@/features/auth/store/authStore'
import { useGuestTrialStore } from '@/features/auth/store/guestTrialStore'
import {
  CURRICULUM_QUERY_KEY,
  GRAMMAR_POINTS_QUERY_KEY,
} from '@/features/curriculum/services/curriculumService'
import {
  LANGUAGE_ENROLLMENTS_QUERY_KEY,
  languageService,
} from '@/features/curriculum/services/languageService'
import {
  FLASHCARD_DECKS_QUERY_KEY,
  FLASHCARD_DUE_QUERY_KEY,
} from '@/features/flashcard/services/flashcardService'
import { GAMIFICATION_BADGES_QUERY_KEY } from '@/features/gamification/services/gamificationService'
import {
  getLanguageCatalogMeta,
  getLanguageTrackConfig,
} from '@/shared/constants/languageCatalog'
import {
  DAILY_VOCABULARIES_QUERY_KEY,
  getLanguageEnrollmentsQueryKey,
  getProfileQueryKey,
  LANGUAGES_QUERY_KEY,
  LEADERBOARD_QUERY_KEY,
  SRS_DUE_QUERY_KEY,
  SWITCH_LANGUAGE_MUTATION_KEY,
} from '@/shared/constants/queryKeys'
import { extractApiErrorMessage } from '@/shared/services/api'
import { triggerHaptic } from '@/shared/utils/haptics'
import { playSound } from '@/shared/utils/sound'

/**
 * Shared global language-track switcher controller for AppTopBar across non-curriculum pages.
 */
export const useGlobalTrackSwitcher = (
  activeTrackId: string,
  enabled = true
) => {
  const navigate = useNavigate()
  const location = useLocation()
  const queryClient = useQueryClient()
  const userId = useAuthStore((s) => s.user?.id)
  const userIdKey = userId ?? 'anonymous'
  const setGuestPreferredLanguageId = useGuestTrialStore((s) => s.setPreferredLanguageId)
  const [isOpen, setIsOpen] = useState(false)
  const isSwitchingRef = useRef(false)

  const { data: catalogLanguages = [] } = useQuery({
    queryKey: LANGUAGES_QUERY_KEY,
    queryFn: ({ signal }) => languageService.listLanguages({ signal }),
    enabled,
    staleTime: 1000 * 60 * 10,
  })

  const { data: enrollments = [] } = useQuery({
    queryKey: getLanguageEnrollmentsQueryKey(userId),
    queryFn: ({ signal }) => languageService.getUserEnrollments({ signal }),
    enabled: enabled && Boolean(userId),
    staleTime: 1000 * 60 * 5,
  })

  const { mutateAsync: switchLanguageMutation } = useMutation({
    mutationKey: SWITCH_LANGUAGE_MUTATION_KEY,
    mutationFn: async (nextLanguageId: string) => {
      const isEnrolled = enrollments.some((e) => e.language_id === nextLanguageId)
      if (!isEnrolled) {
        try {
          await languageService.enrollLanguage(nextLanguageId)
        } catch (err) {
          const code = isAxiosError(err)
            ? (err.response?.data as { code?: string } | undefined)?.code
            : undefined
          if (code === 'ALREADY_ENROLLED') {
            await languageService.switchActiveLanguage(nextLanguageId)
          } else {
            throw err
          }
        }
      } else {
        await languageService.switchActiveLanguage(nextLanguageId)
      }

      await Promise.all([
        queryClient.invalidateQueries({ queryKey: CURRICULUM_QUERY_KEY }),
        queryClient.invalidateQueries({ queryKey: LANGUAGE_ENROLLMENTS_QUERY_KEY }),
        queryClient.invalidateQueries({ queryKey: GRAMMAR_POINTS_QUERY_KEY }),
        queryClient.invalidateQueries({ queryKey: getProfileQueryKey(userIdKey) }),
        queryClient.invalidateQueries({ queryKey: DAILY_VOCABULARIES_QUERY_KEY }),
        queryClient.invalidateQueries({ queryKey: SRS_DUE_QUERY_KEY }),
        queryClient.invalidateQueries({ queryKey: FLASHCARD_DECKS_QUERY_KEY }),
        queryClient.invalidateQueries({ queryKey: FLASHCARD_DUE_QUERY_KEY }),
        queryClient.invalidateQueries({ queryKey: GAMIFICATION_BADGES_QUERY_KEY }),
        ...(!isEnrolled ? [queryClient.invalidateQueries({ queryKey: LEADERBOARD_QUERY_KEY })] : []),
      ])
    },
  })

  const navigateForTrack = useCallback(
    (nextLangCode: string, isAuthenticatedUser: boolean) => {
      const path = location.pathname.toLowerCase()
      const normalizedCode = nextLangCode.trim().toLowerCase()
      const trackConfig = getLanguageTrackConfig(normalizedCode)

      if (path === '/kana' || path.startsWith('/kana/') || path === '/pinyin' || path.startsWith('/alfabet/')) {
        if (trackConfig.scriptBoardRoute) {
          navigate(trackConfig.scriptBoardRoute, { replace: true })
        } else {
          navigate(
            isAuthenticatedUser ? '/curriculum' : `/curriculum/${encodeURIComponent(normalizedCode)}`,
            { replace: true }
          )
        }
        return
      }

      if (path.startsWith('/flashcards')) {
        navigate(`/flashcards?lang=${encodeURIComponent(normalizedCode)}`, { replace: true })
        return
      }

      if (path.startsWith('/grammar')) {
        navigate(`/grammar?lang=${encodeURIComponent(normalizedCode)}`, { replace: true })
        return
      }

      if (path.startsWith('/curriculum')) {
        navigate(
          isAuthenticatedUser ? '/curriculum' : `/curriculum/${encodeURIComponent(normalizedCode)}`,
          { replace: true }
        )
      }
    },
    [location.pathname, navigate]
  )

  const handleSelectTrack = useCallback(
    async (nextLanguageId: string) => {
      if (!nextLanguageId || isSwitchingRef.current) return true
      const matched = catalogLanguages.find(
        (lang) =>
          lang.id.toLowerCase() === nextLanguageId.toLowerCase() ||
          lang.code.toLowerCase() === nextLanguageId.toLowerCase()
      )
      const nextCode = (matched?.code ?? nextLanguageId).trim().toLowerCase()
      const meta = getLanguageCatalogMeta(nextCode, matched?.name)

      if (!userId) {
        triggerHaptic('success')
        playSound('track_change')
        setGuestPreferredLanguageId(nextLanguageId)
        navigateForTrack(nextCode, false)
        return true
      }

      const activeEnrollment = enrollments.find((e) => e.is_active)
      const isAlreadyActive = activeEnrollment?.language_id === nextLanguageId
      if (isAlreadyActive && nextLanguageId === activeTrackId) {
        return true
      }

      isSwitchingRef.current = true
      try {
        triggerHaptic('success')
        playSound('track_change')
        await switchLanguageMutation(nextLanguageId)
        navigateForTrack(nextCode, true)
        toast.success(`Berpindah ke jalur ${meta.shortName}`, { duration: 2400 })
        return true
      } catch (err: unknown) {
        const msg = extractApiErrorMessage(err, 'Gagal mengganti bahasa aktif.')
        toast.error(msg, { duration: 3200 })
        return false
      } finally {
        isSwitchingRef.current = false
      }
    },
    [
      activeTrackId,
      catalogLanguages,
      enrollments,
      navigateForTrack,
      setGuestPreferredLanguageId,
      switchLanguageMutation,
      userId,
    ]
  )

  return {
    isOpen,
    open: useCallback(() => {
      triggerHaptic('tap')
      playSound('modal_open')
      setIsOpen(true)
    }, []),
    close: useCallback(() => {
      playSound('modal_close')
      setIsOpen(false)
    }, []),
    handleSelectTrack,
  }
}
