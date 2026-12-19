import { achievement } from '@/shared/mera/dialogue'
import { lessonOutcome, recoveryMessage } from '../utils/lessonOutcome'
import { initialFeedback, reactToAnswer } from '@/features/exercise/utils/meraFeedback'
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { isAxiosError } from 'axios'
import { z } from 'zod'
import { useAuthStore } from '@/features/auth/store/authStore'
import {
  useGuestTrialStore,
  type GuestTrialAttempt,
} from '@/features/auth/store/guestTrialStore'
import {
  LESSON_DETAIL_QUERY_KEY,
  curriculumService,
} from '@/features/curriculum/services/curriculumService'
import { useActiveLanguageCode } from '@/features/exercise/hooks/useActiveSpeechLocale'
import { resolveLanguageCodeFromSlug } from '@/shared/constants/languageCatalog'
import { useExerciseMedia } from '@/features/exercise/hooks/useExerciseMedia'
import { useExerciseQuestionInputs } from '@/features/exercise/hooks/useExerciseQuestionInputs'
import { exerciseService } from '@/features/exercise/services/exerciseService'
import { invalidateLearningSessionCaches } from '@/features/exercise/utils/sessionCache'
import {
  computeElapsedSeconds,
  resolveExerciseSpokenText,
  resolveSpeechLocale,
} from '@/features/exercise/utils/exerciseHelpers'
import { isCheckpointLesson } from '@/features/exercise/constants/lessonIntroUtils'
import { ensureIntroDecksLoaded } from '@/features/exercise/constants/lessonIntroLoader'
import type {
  LessonCompletionNavigationState,
  SubmitExerciseAnswerResponse,
} from '@/features/exercise/types/exercise'
import { extractApiErrorMessage } from '@/shared/services/api'
import type { ApiResponse } from '@/shared/types/api'
import { audioService } from '@/shared/services/audioService'
import { useAudioStore } from '@/shared/store/audioStore'
import { audioEngine } from '@/shared/utils/audio'
import { triggerHaptic } from '@/shared/utils/haptics'

const MAX_RETRIES_PER_EXERCISE = 2

const lessonDraftAttemptSchema = z.object({
  exerciseId: z.string().min(1),
  userAnswer: z.string().min(1).max(2000),
  timeSpentSeconds: z.number().int().min(0).max(86400),
})

const lessonDraftSchema = z.object({
  currentIndex: z.number().int().min(0),
  correctExerciseIds: z.array(z.string()),
  requeuedExerciseIds: z.array(z.string()).optional().default([]),
  dismissedStudyBatches: z.array(z.number().int().min(0)).optional().default([]),
  attempts: z.array(lessonDraftAttemptSchema).optional().default([]),
})

const getLessonDraftKey = (userId: string, lessonId?: string) =>
  lessonId ? `merantalk_lesson_draft:${userId}:${lessonId}` : null

const getLegacyLessonDraftKey = (userId: string, lessonId?: string) =>
  lessonId ? `codeabroad_lesson_draft:${userId}:${lessonId}` : null

const loadLessonDraft = (userId: string, lessonId?: string) => {
  const key = getLessonDraftKey(userId, lessonId)
  const legacyKey = getLegacyLessonDraftKey(userId, lessonId)
  const emptyDraft = {
    currentIndex: 0,
    correctExerciseIds: [] as string[],
    requeuedExerciseIds: [] as string[],
    dismissedStudyBatches: [] as number[],
    attempts: [] as GuestTrialAttempt[],
  }
  if (!key) return emptyDraft
  try {
    let raw = sessionStorage.getItem(key)
    let migratedFromLegacy = false
    if (!raw && legacyKey) {
      raw = sessionStorage.getItem(legacyKey)
      migratedFromLegacy = Boolean(raw)
    }
    if (!raw) return emptyDraft
    const parsed = lessonDraftSchema.safeParse(JSON.parse(raw))
    if (!parsed.success) {
      sessionStorage.removeItem(key)
      if (legacyKey) sessionStorage.removeItem(legacyKey)
      return emptyDraft
    }
    if (migratedFromLegacy && legacyKey) {
      sessionStorage.setItem(key, raw)
      sessionStorage.removeItem(legacyKey)
    }
    return parsed.data
  } catch {
    return emptyDraft
  }
}

export const useLearnWorkspace = (id?: string) => {
  const navigate = useNavigate()
  const queryClient = useQueryClient()
  const updateUser = useAuthStore((state) => state.updateUser)
  const isAuthenticated = useAuthStore((state) =>
    Boolean(state.isAuthenticated && (state.refreshToken || state.accessToken) && state.user)
  )
  const userId = useAuthStore((state) => state.user?.id ?? 'anonymous')
  const isGuest = !isAuthenticated

  const initialDraft = useMemo(() => loadLessonDraft(userId, id), [userId, id])
  const [currentIndex, setCurrentIndex] = useState(initialDraft.currentIndex)
  const [feedback, setFeedback] = useState(initialFeedback)
  const [submittedResult, setSubmittedResult] =
    useState<SubmitExerciseAnswerResponse | null>(null)
  const [submitError, setSubmitError] = useState<string | null>(null)
  const [isScoreTooLowError, setIsScoreTooLowError] = useState(false)
  const [isGrammarDrawerOpen, setIsGrammarDrawerOpen] = useState(false)
  const [isStudyDrawerOpen, setIsStudyDrawerOpen] = useState(false)
  const [correctExerciseIds, setCorrectExerciseIds] = useState<string[]>(
    initialDraft.correctExerciseIds
  )
  const [requeuedExerciseIds, setRequeuedExerciseIds] = useState<string[]>(
    initialDraft.requeuedExerciseIds
  )
  const [dismissedStudyBatches, setDismissedStudyBatches] = useState<number[]>(
    initialDraft.dismissedStudyBatches
  )
  const [recordedAttempts, setRecordedAttempts] = useState<GuestTrialAttempt[]>(
    initialDraft.attempts
  )

  const questionStartedAtRef = useRef<number>(0)
  const submitLockRef = useRef(false)
  const sessionEpochRef = useRef(0)
  const recordedAttemptsRef = useRef<GuestTrialAttempt[]>(initialDraft.attempts)

  const lessonQuery = useQuery({
    queryKey: [...LESSON_DETAIL_QUERY_KEY, userId, id],
    queryFn: async ({ signal }) => {
      const detail = await curriculumService.getLessonDetail(id!, { signal })
      await ensureIntroDecksLoaded(detail.slug)
      return detail
    },
    enabled: Boolean(id),
    retry: false,
  })

  const lesson = lessonQuery.data ?? null
  const isCheckpoint = isCheckpointLesson(lesson?.slug)
  const baseExercises = useMemo(() => lesson?.exercises ?? [], [lesson])
  const exercises = useMemo(() => {
    if (requeuedExerciseIds.length === 0) return baseExercises
    const byId = new Map(baseExercises.map((ex) => [ex.id, ex]))
    const retries = requeuedExerciseIds
      .map((exId) => byId.get(exId))
      .filter((ex): ex is (typeof baseExercises)[number] => Boolean(ex))
    return [...baseExercises, ...retries]
  }, [baseExercises, requeuedExerciseIds])
  const safeIndex = exercises.length > 0 ? Math.min(currentIndex, exercises.length - 1) : 0
  const isRetryRound = baseExercises.length > 0 && safeIndex >= baseExercises.length
  const currentExercise = exercises[safeIndex] ?? null
  const currentExerciseType = currentExercise?.exercise_type ?? ''

  const activeLanguageCode = useActiveLanguageCode()
  const slugLang = resolveLanguageCodeFromSlug(lesson?.slug || id)
  const lessonLanguageCode =
    slugLang ||
    (currentExercise?.language_code ? currentExercise.language_code.trim().toLowerCase() : '') ||
    activeLanguageCode
  const speechLocale = resolveSpeechLocale(lessonLanguageCode)
  const [isFinishingSession, setIsFinishingSession] = useState(false)

  const {
    mutateAsync: submitAnswerAsync,
    isPending: isSubmittingAnswer,
  } = useMutation({
    mutationFn: (payload: {
      exercise_id: string
      user_answer: string
      time_spent_seconds: number
    }) => exerciseService.submitAnswer(payload),
  })

  const {
    mutateAsync: completeLessonAsync,
    isPending: isCompletingLesson,
  } = useMutation({
    mutationFn: (payload: { lessonId: string; score: number }) =>
      curriculumService.completeLesson(payload.lessonId, {
        lesson_id: payload.lessonId,
        score: payload.score,
      }),
  })

  const isSessionBusy = isSubmittingAnswer || isCompletingLesson || isFinishingSession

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
    isSubmitting: isSessionBusy,
    speechLocale,
  })

  useEffect(() => {
    const key = getLessonDraftKey(userId, id)
    if (!key || !lesson || exercises.length === 0) return
    try {
      sessionStorage.setItem(
        key,
        JSON.stringify({
          currentIndex: safeIndex,
          correctExerciseIds,
          requeuedExerciseIds,
          dismissedStudyBatches,
          attempts: recordedAttempts,
        })
      )
    } catch {
      // Ignore storage quota errors
    }
  }, [
    correctExerciseIds,
    dismissedStudyBatches,
    exercises.length,
    id,
    lesson,
    recordedAttempts,
    requeuedExerciseIds,
    safeIndex,
    userId,
  ])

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
    isLocked: submittedResult !== null || isSessionBusy,
    onTranscript: handleSetTextInput,
  })

  useEffect(() => {
    questionStartedAtRef.current = Date.now()
  }, [id, currentIndex])

  useEffect(() => {
    stopMediaSession()
  }, [id, stopMediaSession])

  // Ambient soundscape while inside lesson player
  useEffect(() => {
    audioService.playBgm(useAudioStore.getState().soundscapeTrack)
    return () => {
      audioService.stopBgm()
    }
  }, [])

  const resetQuestionInputs = useCallback(() => {
    stopMediaSession()
    resetInputs()
    setSubmittedResult(null)
    setSubmitError(null)
    setIsScoreTooLowError(false)
    setIsFinishingSession(false)
    questionStartedAtRef.current = Date.now()
  }, [resetInputs, stopMediaSession])

  const handleDismissStudyBatch = useCallback((exerciseIndex: number) => {
    setDismissedStudyBatches((prev) =>
      prev.includes(exerciseIndex) ? prev : [...prev, exerciseIndex]
    )
    questionStartedAtRef.current = Date.now()
  }, [])

  const handleRetryLesson = useCallback(() => {
    sessionEpochRef.current += 1
    submitLockRef.current = false
    recordedAttemptsRef.current = []
    setRecordedAttempts([])
    stopMediaSession()
    triggerHaptic('tap')
    audioEngine.playPop()
    resetInputs()
    setFeedback(initialFeedback)
    setCurrentIndex(0)
    setCorrectExerciseIds([])
    setRequeuedExerciseIds([])
    setDismissedStudyBatches([])
    setIsStudyDrawerOpen(false)
    setSubmittedResult(null)
    setSubmitError(null)
    setIsScoreTooLowError(false)
    questionStartedAtRef.current = Date.now()
    const key = getLessonDraftKey(userId, id)
    if (key) sessionStorage.removeItem(key)
  }, [id, resetInputs, stopMediaSession, userId])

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

  const handleCheckAnswer = useCallback(async () => {
    if (
      !currentExercise ||
      !canCheckAnswer ||
      isSubmittingAnswer ||
      submitLockRef.current
    ) {
      return
    }

    submitLockRef.current = true
    const epoch = sessionEpochRef.current
    stopMediaSession()
    setSubmitError(null)
    const elapsedSeconds = computeElapsedSeconds(questionStartedAtRef.current)

    try {
      const res = await submitAnswerAsync({
        exercise_id: currentExercise.id,
        user_answer: currentUserAnswer,
        time_spent_seconds: elapsedSeconds,
      })

      if (epoch !== sessionEpochRef.current) return
      const nextAttempts: GuestTrialAttempt[] = [
        ...recordedAttemptsRef.current.filter((a) => a.exerciseId !== currentExercise.id),
        {
          exerciseId: currentExercise.id,
          userAnswer: currentUserAnswer,
          timeSpentSeconds: elapsedSeconds,
        },
      ]
      recordedAttemptsRef.current = nextAttempts
      setRecordedAttempts(nextAttempts)
      setFeedback((previous) => reactToAnswer(previous, res.is_correct, elapsedSeconds))
      setSubmittedResult(res)
      if (res.is_correct) {
        triggerHaptic('success')
        audioEngine.playSuccess()
        setCorrectExerciseIds((prev) =>
          prev.includes(currentExercise.id) ? prev : [...prev, currentExercise.id]
        )
      } else {
        triggerHaptic('error')
        audioEngine.playError()
        if (!isCheckpoint) {
          setRequeuedExerciseIds((prev) => {
            const count = prev.filter((exId) => exId === currentExercise.id).length
            return count < MAX_RETRIES_PER_EXERCISE ? [...prev, currentExercise.id] : prev
          })
        }
      }
    } catch (err) {
      if (epoch !== sessionEpochRef.current) return
      setSubmitError(
        extractApiErrorMessage(err, 'Gagal mengirim jawaban. Coba lagi.')
      )
      triggerHaptic('error')
      audioEngine.playError()
    } finally {
      if (epoch === sessionEpochRef.current) {
        submitLockRef.current = false
      }
    }
  }, [
    canCheckAnswer,
    currentExercise,
    currentUserAnswer,
    isCheckpoint,
    isSubmittingAnswer,
    stopMediaSession,
    submitAnswerAsync,
  ])

  const handleCompleteLesson = useCallback(async () => {
    if (!lesson || isCompletingLesson || submitLockRef.current) return

    submitLockRef.current = true
    const epoch = sessionEpochRef.current
    setSubmitError(null)
    setIsScoreTooLowError(false)
    const total = Math.max(1, baseExercises.length)
    const outcome = lessonOutcome(correctExerciseIds, requeuedExerciseIds, total)
    const progressMessage = recoveryMessage(baseExercises, correctExerciseIds, requeuedExerciseIds)
    const accuracyPercent = Math.min(100, Math.floor((correctExerciseIds.length / total) * 100))

    if (!isAuthenticated) {
      if (accuracyPercent < 60) {
        submitLockRef.current = false
        setIsScoreTooLowError(true)
        setSubmitError(
          `Skor akhir kamu ${accuracyPercent}% (minimal 60% untuk lulus). Ulangi latihan untuk melanjutkan.`
        )
        triggerHaptic('error')
        audioEngine.playError()
        return
      }

      try {
        useGuestTrialStore.getState().recordCompletedLesson({
          lessonId: lesson.id,
          lessonSlug: lesson.slug,
          lessonTitle: lesson.title,
          xpReward: lesson.xp_reward,
          accuracyPercent,
          completedAt: new Date().toISOString(),
          attempts: recordedAttemptsRef.current,
        })

        const keyById = getLessonDraftKey(userId, lesson.id)
        if (keyById) sessionStorage.removeItem(keyById)
        const keyByParam = getLessonDraftKey(userId, id)
        if (keyByParam && keyByParam !== keyById) sessionStorage.removeItem(keyByParam)

        triggerHaptic('success')
        const navState: LessonCompletionNavigationState = {
          lesson,
          outcome,
          progressMessage,
          totalExercises: baseExercises.length,
          correctCount: correctExerciseIds.length,
          totalXpEarned: lesson.xp_reward,
          accuracyPercent,
          isGuestTrial: true,
        }
        navigate(`/learn/${lesson.slug || lesson.id}/complete`, {
          replace: true,
          state: navState,
        })
      } finally {
        if (epoch === sessionEpochRef.current) {
          submitLockRef.current = false
        }
      }
      return
    }

    try {
      setIsFinishingSession(true)
      const previousUser = useAuthStore.getState().user
      const completionResult = await completeLessonAsync({
        lessonId: lesson.id,
        score: accuracyPercent,
      })

      if (epoch !== sessionEpochRef.current) return

      const keyById = getLessonDraftKey(userId, lesson.id)
      if (keyById) sessionStorage.removeItem(keyById)
      const keyByParam = getLessonDraftKey(userId, id)
      if (keyByParam && keyByParam !== keyById) sessionStorage.removeItem(keyByParam)

      if (completionResult.gamification) {
        updateUser({
          xp: completionResult.gamification.xp,
          current_level: completionResult.gamification.current_level,
          streak: completionResult.gamification.streak,
          gems: completionResult.gamification.gems,
          last_active_at: completionResult.gamification.last_active_at,
        })
      }

      const actualXpEarned =
        completionResult.xp_earned ??
        completionResult.session_xp_earned ??
        (completionResult.gamification && previousUser
          ? Math.max(0, completionResult.gamification.xp - previousUser.xp)
          : lesson.xp_reward)

      void invalidateLearningSessionCaches(queryClient, {
        includeCurriculum: true,
        includeSrs: true,
        includeVocab: true,
      })

      triggerHaptic('success')

      const navState: LessonCompletionNavigationState = {
        completionResult,
        achievement: achievement(previousUser, completionResult.gamification),
        lesson,
        outcome,
        progressMessage,
        totalExercises: baseExercises.length,
        correctCount: correctExerciseIds.length,
        totalXpEarned: actualXpEarned,
        accuracyPercent: completionResult.session_score ?? accuracyPercent,
      }

      navigate(`/learn/${lesson.slug || lesson.id}/complete`, {
        replace: true,
        state: navState,
      })
    } catch (err) {
      if (epoch !== sessionEpochRef.current) return
      setIsFinishingSession(false)
      const errorCode = isAxiosError<ApiResponse<unknown>>(err)
        ? err.response?.data?.code
        : undefined
      if (errorCode === 'LESSON_SCORE_TOO_LOW') {
        setIsScoreTooLowError(true)
        setSubmitError(
          `Skor akhir kamu ${accuracyPercent}% (minimal 60% untuk lulus). Ulangi latihan untuk melanjutkan.`
        )
      } else {
        setIsScoreTooLowError(false)
        setSubmitError(
          extractApiErrorMessage(
            err,
            'Gagal menyelesaikan pelajaran. Pastikan semua soal telah terjawab.'
          )
        )
      }
      triggerHaptic('error')
      audioEngine.playError()
    } finally {
      if (epoch === sessionEpochRef.current) {
        submitLockRef.current = false
      }
    }
  }, [
    baseExercises,
    completeLessonAsync,
    correctExerciseIds,
    requeuedExerciseIds,
    id,
    isAuthenticated,
    isCompletingLesson,
    lesson,
    navigate,
    queryClient,
    updateUser,
    userId,
  ])

  const handleContinue = useCallback(() => {
    if (submittedResult === null && exercises.length > 0) return

    if (safeIndex >= exercises.length - 1 || exercises.length === 0) {
      void handleCompleteLesson()
      return
    }

    audioEngine.playPop()
    triggerHaptic('tap')
    setCurrentIndex((prev) => Math.min(exercises.length - 1, prev + 1))
    resetQuestionInputs()
  }, [
    exercises.length,
    handleCompleteLesson,
    resetQuestionInputs,
    safeIndex,
    submittedResult,
  ])

  const handleExitToCurriculum = useCallback(() => {
    stopMediaSession()
    audioEngine.playPop()
    navigate('/curriculum')
  }, [navigate, stopMediaSession])

  const handleEnterShortcut = useCallback(() => {
    if (isSubmittingAnswer || isCompletingLesson || submitLockRef.current || isScoreTooLowError) {
      return
    }
    if (submittedResult === null) {
      if (canCheckAnswer) {
        void handleCheckAnswer()
      }
      return
    }
    handleContinue()
  }, [
    canCheckAnswer,
    handleCheckAnswer,
    handleContinue,
    isCompletingLesson,
    isScoreTooLowError,
    isSubmittingAnswer,
    submittedResult,
  ])

  const progressPercent = useMemo(() => {
    if (exercises.length === 0) return 0
    const completedSteps = safeIndex + (submittedResult !== null ? 1 : 0)
    return Math.min(100, Math.round((completedSteps / exercises.length) * 100))
  }, [exercises.length, safeIndex, submittedResult])

  const lessonErrorMessage = lessonQuery.isError
    ? extractApiErrorMessage(
        lessonQuery.error,
        'Gagal memuat pelajaran. Cek koneksi internetmu lalu coba lagi.'
      )
    : null

  return {
    lessonId: id,
    lesson,
    languageCode: lessonLanguageCode,
    speechLocale,
    exercises,
    baseExercisesCount: baseExercises.length,
    currentExercise,
    currentExerciseType,
    parsedContent,
    currentIndex: safeIndex,
    isCheckpoint,
    isRetryRound,
    retryPending: exercises.slice(safeIndex + 1).some(item => item.id === currentExercise?.id),
    requeueCount: requeuedExerciseIds.length,
    dismissedStudyBatches,
    progressPercent,
    resolvedCorrectAnswer,
    selectedTokenIndices,
    selectedTokens,
    selectedOptionValue,
    textInput,
    feedback,
    submittedResult,
    submitError,
    isScoreTooLowError,
    showHint,
    isGrammarDrawerOpen,
    setIsGrammarDrawerOpen,
    isStudyDrawerOpen,
    setIsStudyDrawerOpen,
    handleDismissStudyBatch,
    isSpeakingAudio,
    isRecordingSpeech,
    speechRecognitionSupported,
    audioPlaybackError,
    correctCount: correctExerciseIds.length,
    canCheckAnswer,
    isLastExercise: exercises.length > 0 && safeIndex >= exercises.length - 1,
    isLoading: lessonQuery.isLoading,
    isError: lessonQuery.isError,
    isRetryingLesson: lessonQuery.isError && lessonQuery.isFetching,
    isGuest,
    lessonErrorCode:
      lessonQuery.isError && isAxiosError<ApiResponse<unknown>>(lessonQuery.error)
        ? (lessonQuery.error.response?.data?.code ?? null)
        : null,
    isLessonLockedError: Boolean(
      lessonQuery.isError &&
        isAxiosError<ApiResponse<unknown>>(lessonQuery.error) &&
        (lessonQuery.error.response?.status === 403 ||
          lessonQuery.error.response?.data?.code === 'LESSON_LOCKED' ||
          lessonQuery.error.response?.data?.code === 'EXERCISE_LESSON_LOCKED')
    ),
    lessonErrorMessage,
    isChecking: isSubmittingAnswer,
    isCompleting: isCompletingLesson || isFinishingSession,
    refetchLesson: lessonQuery.refetch,
    handleAddToken,
    handleRemoveToken,
    handleClearTokens,
    handleSelectOption,
    handleSetTextInput,
    handlePlayAudio,
    handleToggleRecording,
    handleCheckAnswer,
    handleContinue,
    handleRetryLesson,
    handleToggleHint,
    handleExitToCurriculum,
    handleEnterShortcut,
  }
}
