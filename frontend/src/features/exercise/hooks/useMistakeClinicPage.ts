import { initialFeedback, reactToAnswer } from '@/features/exercise/utils/meraFeedback'
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { isAxiosError } from 'axios'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { useAuthStore } from '@/features/auth/store/authStore'
import {
  useActiveLanguageCode,
  useActiveSpeechLocale,
} from '@/features/exercise/hooks/useActiveSpeechLocale'
import { resolveSpeechLocale } from '@/shared/utils/speechLocale'
import { useExerciseMedia } from '@/features/exercise/hooks/useExerciseMedia'
import { useExerciseQuestionInputs } from '@/features/exercise/hooks/useExerciseQuestionInputs'
import { exerciseService } from '@/features/exercise/services/exerciseService'
import { invalidateLearningSessionCaches } from '@/features/exercise/utils/sessionCache'
import {
  computeElapsedSeconds,
  resolveExerciseSpokenText,
} from '@/features/exercise/utils/exerciseHelpers'
import type {
  SubmitExerciseAnswerResponse,
  SubmitMistakeDrillResponse,
} from '@/features/exercise/types/exercise'
import {
  MISTAKE_BANK_QUERY_KEY,
  getLanguageEnrollmentsQueryKey,
  getMistakeBankQueryKey,
} from '@/shared/constants/queryKeys'
import { languageService } from '@/features/curriculum/services/languageService'
import { extractApiErrorMessage } from '@/shared/services/api'
import { audioService } from '@/shared/services/audioService'
import { audioEngine } from '@/shared/utils/audio'
import { triggerHaptic } from '@/shared/utils/haptics'
import { playSound } from '@/shared/utils/sound'

export type MistakePillarFilter = 'all' | 'reading' | 'listening' | 'writing' | 'speaking'

/**
 * Headless controller hook for the Smart Mistake Bank (/mistakes) interactive drill session.
 */
export const useMistakeClinicPage = () => {
  const navigate = useNavigate()
  const queryClient = useQueryClient()
  const userId = useAuthStore((s) => s.user?.id ?? 'anonymous')
  const activeLanguageCode = useActiveLanguageCode()
  const activeSpeechLocale = useActiveSpeechLocale()

  const { data: enrollments = [] } = useQuery({
    queryKey: getLanguageEnrollmentsQueryKey(userId),
    queryFn: ({ signal }) => languageService.getUserEnrollments({ signal }),
    enabled: userId !== 'anonymous',
    staleTime: 1000 * 60 * 5,
  })
  const activeEnrollment = useMemo(
    () => enrollments.find((e) => e.is_active) ?? enrollments[0] ?? null,
    [enrollments]
  )
  const activeLanguageId = activeEnrollment?.language_id ?? ''

  const [selectedPillar, setSelectedPillar] = useState<MistakePillarFilter>('all')
  const [currentIndex, setCurrentIndex] = useState(0)
  const [feedback, setFeedback] = useState(initialFeedback)
  const [submittedResult, setSubmittedResult] =
    useState<SubmitExerciseAnswerResponse | null>(null)
  const [submitError, setSubmitError] = useState<string | null>(null)
  const [resolvedInSession, setResolvedInSession] = useState(0)
  const [attemptedInSession, setAttemptedInSession] = useState(0)
  const [isCompleted, setIsCompleted] = useState(false)
  const [quotaReachedOverride, setQuotaReachedOverride] = useState(false)
  const [liveQuota, setLiveQuota] = useState<{
    isPro: boolean
    dailyLimit?: number | null
    usedToday: number
    remainingToday?: number | null
  } | null>(null)

  const questionStartedAtRef = useRef<number>(0)
  const submitLockRef = useRef(false)

  const bankQuery = useQuery({
    queryKey: getMistakeBankQueryKey(userId, activeLanguageId || activeLanguageCode, selectedPillar),
    queryFn: ({ signal }) =>
      exerciseService.getMistakeBank(
        {
          languageId: activeLanguageId || undefined,
          pillar: selectedPillar,
          limit: 20,
        },
        { signal }
      ),
    enabled: userId !== 'anonymous',
    staleTime: 1000 * 30,
    refetchOnWindowFocus: false,
    retry: false,
  })

  const items = useMemo(() => bankQuery.data?.items ?? [], [bankQuery.data?.items])
  const safeIndex = items.length > 0 ? Math.min(currentIndex, items.length - 1) : 0
  const currentMistakeItem = items[safeIndex] ?? null
  const currentExercise = currentMistakeItem?.exercise ?? null
  const effectiveLanguageCode =
    currentExercise?.language_code?.trim().toLowerCase() || activeLanguageCode
  const speechLocale = currentExercise?.language_code
    ? resolveSpeechLocale(currentExercise.language_code)
    : activeSpeechLocale

  const effectiveQuota = liveQuota ?? {
    isPro: bankQuery.data?.is_pro ?? false,
    dailyLimit: bankQuery.data?.daily_limit ?? null,
    usedToday: bankQuery.data?.used_today ?? 0,
    remainingToday: bankQuery.data?.remaining_today ?? null,
  }

  const isQuotaExhausted =
    quotaReachedOverride ||
    (!effectiveQuota.isPro &&
      effectiveQuota.remainingToday !== null &&
      effectiveQuota.remainingToday !== undefined &&
      effectiveQuota.remainingToday <= 0 &&
      submittedResult === null)

  const {
    parsedContent,
    selectedTokenIndices,
    selectedTokens,
    selectedOptionValue,
    textInput,
    showHint,
    currentUserAnswer,
    canCheckAnswer,
    resolvedCorrectAnswer,
    resetInputs,
    handleAddToken,
    handleRemoveToken,
    handleClearTokens,
    handleSelectOption,
    handleSetTextInput,
    handleToggleHint,
  } = useExerciseQuestionInputs({
    currentExercise,
    submittedResult,
    speechLocale,
  })

  const {
    isSpeakingAudio,
    isRecordingSpeech,
    speechRecognitionSupported,
    audioPlaybackError,
    stopMediaSession,
    handlePlayAudio: playExerciseAudio,
    handleToggleRecording,
  } = useExerciseMedia({
    speechLocale,
    isLocked: submittedResult !== null,
    onTranscript: handleSetTextInput,
  })

  useEffect(() => {
    questionStartedAtRef.current = Date.now()
  }, [safeIndex, currentExercise?.id])

  const { mutateAsync: submitDrillAsync, isPending: isChecking } = useMutation({
    mutationFn: (payload: {
      exercise_id: string
      user_answer: string
      time_spent_seconds: number
    }): Promise<SubmitMistakeDrillResponse> => exerciseService.submitMistakeDrill(payload),
  })

  const handlePlayAudio = useCallback(
    (rate?: number, options?: { isAutoPlay?: boolean }) => {
      if (!parsedContent) return
      playExerciseAudio(
        parsedContent.audioUrl,
        resolveExerciseSpokenText(parsedContent, currentExercise?.prompt),
        rate,
        options
      )
    },
    [currentExercise?.prompt, parsedContent, playExerciseAudio]
  )

  const handleSelectPillar = useCallback(
    (nextPillar: MistakePillarFilter) => {
      if (nextPillar === selectedPillar) return
      triggerHaptic('tap')
      stopMediaSession()
      resetInputs()
      setSubmittedResult(null)
      setSubmitError(null)
      setIsCompleted(false)
      setFeedback(initialFeedback)
      setCurrentIndex(0)
      setSelectedPillar(nextPillar)
    },
    [resetInputs, selectedPillar, stopMediaSession]
  )

  const handleCheckAnswer = useCallback(async () => {
    if (!currentExercise || !canCheckAnswer || isChecking || submitLockRef.current) {
      return
    }
    submitLockRef.current = true
    stopMediaSession()
    setSubmitError(null)
    const elapsedSeconds = computeElapsedSeconds(questionStartedAtRef.current)

    try {
      const res = await submitDrillAsync({
        exercise_id: currentExercise.id,
        user_answer: currentUserAnswer,
        time_spent_seconds: elapsedSeconds,
      })

      setLiveQuota({
        isPro: res.is_pro,
        dailyLimit: res.daily_limit,
        usedToday: res.used_today,
        remainingToday: res.remaining_today,
      })

      setAttemptedInSession((prev) => prev + 1)
      if (res.is_correct) {
        if (res.resolved) {
          setResolvedInSession((prev) => prev + 1)
        }
        triggerHaptic('success')
        audioEngine.playSuccess()
      } else {
        triggerHaptic('error')
        audioEngine.playError()
      }

      setFeedback((previous) => reactToAnswer(previous, res.is_correct, elapsedSeconds))
      setSubmittedResult({
        is_correct: res.is_correct,
        correct_answer: res.correct_answer,
        explanation: res.explanation,
        diagnostic_feedback: res.diagnostic_feedback,
        xp_earned: 0,
        streak_bonus: 0,
      })
    } catch (err) {
      if (isAxiosError(err)) {
        const apiCode = (err.response?.data as { code?: string } | undefined)?.code
        if (apiCode === 'MISTAKE_DRILL_LIMIT_REACHED') {
          setQuotaReachedOverride(true)
          setLiveQuota((prev) => ({
            isPro: false,
            dailyLimit: prev?.dailyLimit ?? 3,
            usedToday: prev?.dailyLimit ?? 3,
            remainingToday: 0,
          }))
          triggerHaptic('error')
          return
        }
      }
      setSubmitError(extractApiErrorMessage(err, 'Gagal memeriksa jawaban. Coba lagi.'))
      triggerHaptic('error')
      audioEngine.playError()
    } finally {
      submitLockRef.current = false
    }
  }, [
    canCheckAnswer,
    currentExercise,
    currentUserAnswer,
    isChecking,
    stopMediaSession,
    submitDrillAsync,
  ])

  const handleContinue = useCallback(() => {
    if (isChecking || submitLockRef.current) return
    if (submittedResult === null && items.length > 0) return

    if (
      !effectiveQuota.isPro &&
      effectiveQuota.remainingToday !== null &&
      effectiveQuota.remainingToday !== undefined &&
      effectiveQuota.remainingToday <= 0
    ) {
      stopMediaSession()
      resetInputs()
      setSubmittedResult(null)
      setQuotaReachedOverride(true)
      void queryClient.invalidateQueries({ queryKey: MISTAKE_BANK_QUERY_KEY })
      return
    }

    if (safeIndex >= items.length - 1 || items.length === 0) {
      stopMediaSession()
      playSound('quest_complete')
      triggerHaptic('success')
      setIsCompleted(true)
      void invalidateLearningSessionCaches(queryClient)
      return
    }

    audioEngine.playPop()
    triggerHaptic('tap')
    stopMediaSession()
    resetInputs()
    setSubmittedResult(null)
    setSubmitError(null)
    setCurrentIndex((prev) => prev + 1)
  }, [
    effectiveQuota.isPro,
    effectiveQuota.remainingToday,
    isChecking,
    items.length,
    queryClient,
    resetInputs,
    safeIndex,
    stopMediaSession,
    submittedResult,
  ])

  const handleRestartAfterBatch = useCallback(() => {
    triggerHaptic('tap')
    stopMediaSession()
    resetInputs()
    setSubmittedResult(null)
    setSubmitError(null)
    setFeedback(initialFeedback)
    setCurrentIndex(0)
    setIsCompleted(false)
    setLiveQuota(null)
    setQuotaReachedOverride(false)
    void bankQuery.refetch()
  }, [bankQuery, resetInputs, stopMediaSession])

  const handleExitToCurriculum = useCallback(() => {
    stopMediaSession()
    audioService.stopSpeech()
    audioEngine.playPop()
    if (attemptedInSession > 0) {
      void invalidateLearningSessionCaches(queryClient)
    }
    navigate('/curriculum')
  }, [attemptedInSession, navigate, queryClient, stopMediaSession])

  const handleEnterShortcut = useCallback(() => {
    if (submittedResult !== null) {
      handleContinue()
    } else if (canCheckAnswer) {
      void handleCheckAnswer()
    }
  }, [canCheckAnswer, handleCheckAnswer, handleContinue, submittedResult])

  const progressPercent =
    items.length > 0 ? Math.round(((safeIndex + (submittedResult ? 1 : 0)) / items.length) * 100) : 0

  return {
    selectedPillar,
    items,
    totalActive: bankQuery.data?.total_active ?? 0,
    pillarBreakdown: bankQuery.data?.pillar_breakdown ?? [],
    currentIndex: safeIndex,
    currentMistakeItem,
    currentExercise,
    languageCode: effectiveLanguageCode,
    speechLocale,
    parsedContent,
    progressPercent,
    resolvedCorrectAnswer,
    selectedTokenIndices,
    selectedTokens,
    selectedOptionValue,
    textInput,
    feedback,
    submittedResult,
    submitError,
    showHint,
    isCompleted,
    resolvedInSession,
    attemptedInSession,
    quota: effectiveQuota,
    isQuotaExhausted,
    isSpeakingAudio,
    isRecordingSpeech,
    speechRecognitionSupported,
    audioPlaybackError,
    canCheckAnswer,
    isLastExercise: safeIndex >= items.length - 1,
    isLoading: bankQuery.isLoading,
    isError: bankQuery.isError,
    isFetching: bankQuery.isFetching,
    isChecking,
    loadErrorMessage: bankQuery.isError
      ? extractApiErrorMessage(bankQuery.error, 'Gagal memuat daftar soal Klinik Kesalahan.')
      : null,
    refetchBank: () => {
      setLiveQuota(null)
      setQuotaReachedOverride(false)
      return bankQuery.refetch()
    },
    handleSelectPillar,
    handleAddToken,
    handleRemoveToken,
    handleClearTokens,
    handleSelectOption,
    handleSetTextInput,
    handlePlayAudio,
    handleToggleRecording,
    handleCheckAnswer,
    handleContinue,
    handleToggleHint,
    handleRestartAfterBatch,
    handleExitToCurriculum,
    handleEnterShortcut,
    navigateToPricing: () => navigate('/pricing'),
  }
}
