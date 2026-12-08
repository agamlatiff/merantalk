import { api, unwrapApiResponse } from '@/shared/services/api'
import type { RequestOptions } from '@/shared/services/api'
import { EXAM_HISTORY_QUERY_KEY, SRS_DUE_QUERY_KEY } from '@/shared/constants/queryKeys'
import type { ApiResponse } from '@/shared/types/api'
import type { CurriculumExercise } from '@/features/curriculum/types/curriculum'
import type {
  ExamHistoryResponse,
  MistakeBankResponse,
  ReadinessExamResponse,
  ReadinessExamSubmissionRequest,
  SRSQueueResponse,
  StartTimedExamRequest,
  StartTimedExamResponse,
  SubmitExerciseAnswerRequest,
  SubmitExerciseAnswerResponse,
  SubmitMistakeDrillRequest,
  SubmitMistakeDrillResponse,
  SubmitSRSReviewRequest,
  UserSRSReview,
} from '@/features/exercise/types/exercise'

export { EXAM_HISTORY_QUERY_KEY, SRS_DUE_QUERY_KEY }
export const EXAM_QUESTIONS_QUERY_KEY = ['exams', 'questions'] as const
export const EXAM_RESULT_QUERY_KEY = ['exams', 'result'] as const

export const exerciseService = {
  /**
   * Submits a single exercise answer to backend for evaluation, XP credit, and optional scheduled review tracking (skipped when skip_srs_schedule is true).
   */
  submitAnswer: async (
    payload: SubmitExerciseAnswerRequest,
    options?: RequestOptions
  ): Promise<SubmitExerciseAnswerResponse> => {
    const response = await api.post<ApiResponse<SubmitExerciseAnswerResponse>>(
      '/exercises/submit',
      payload,
      { signal: options?.signal }
    )
    return unwrapApiResponse(response, 'Gagal memverifikasi jawaban latihan.')
  },

  /**
   * Retrieves due adaptive review items for the authenticated user.
   */
  getDueReviews: async (
    limit = 20,
    options?: RequestOptions
  ): Promise<SRSQueueResponse> => {
    const response = await api.get<ApiResponse<SRSQueueResponse>>('/srs/due', {
      params: { limit },
      signal: options?.signal,
    })
    return unwrapApiResponse(response, 'Gagal memuat daftar ulasan soal.')
  },

  /**
   * Submits a review recall rating (0-5) for a due review item.
   */
  processReview: async (
    payload: SubmitSRSReviewRequest,
    options?: RequestOptions
  ): Promise<UserSRSReview> => {
    const response = await api.post<ApiResponse<UserSRSReview>>('/srs/review', payload, {
      signal: options?.signal,
    })
    return unwrapApiResponse(response, 'Gagal menyimpan hasil ulasan soal.')
  },

  /**
   * Retrieves randomized mock readiness exam questions for a proficiency level.
   */
  getExamQuestions: async (
    levelId: string,
    options?: RequestOptions
  ): Promise<CurriculumExercise[]> => {
    const encodedId = encodeURIComponent(levelId.trim())
    const response = await api.get<ApiResponse<CurriculumExercise[]>>(
      `/exams/questions/${encodedId}`,
      { signal: options?.signal }
    )
    return unwrapApiResponse(response, 'Gagal memuat soal ujian kesiapan.')
  },

  /**
   * Retrieves the latest passed readiness exam attempt and certificate for a level.
   */
  getExamResult: async (
    levelId: string,
    options?: RequestOptions
  ): Promise<ReadinessExamResponse> => {
    const encodedId = encodeURIComponent(levelId.trim())
    const response = await api.get<ApiResponse<ReadinessExamResponse>>(
      `/exams/result/${encodedId}`,
      { signal: options?.signal }
    )
    return unwrapApiResponse(response, 'Gagal memuat hasil ujian kesiapan.')
  },

  /**
   * Starts or resumes a server-timed readiness exam session (certification or Pro mock retake).
   */
  startTimedExam: async (
    payload: StartTimedExamRequest,
    options?: RequestOptions
  ): Promise<StartTimedExamResponse> => {
    const response = await api.post<ApiResponse<StartTimedExamResponse>>(
      '/exams/start',
      payload,
      { signal: options?.signal }
    )
    return unwrapApiResponse(response, 'Gagal memulai sesi ujian berwaktu.')
  },

  /**
   * Retrieves chronological attempt history and retake eligibility for a proficiency level.
   */
  getExamHistory: async (
    levelId: string,
    options?: RequestOptions
  ): Promise<ExamHistoryResponse> => {
    const encodedId = encodeURIComponent(levelId.trim())
    const response = await api.get<ApiResponse<ExamHistoryResponse>>(
      `/exams/history/${encodedId}`,
      { signal: options?.signal }
    )
    return unwrapApiResponse(response, 'Gagal memuat riwayat skor ujian.')
  },

  /**
   * Submits answers for the 4-pillar mock readiness exam.
   */
  submitExam: async (
    payload: ReadinessExamSubmissionRequest,
    options?: RequestOptions
  ): Promise<ReadinessExamResponse> => {
    const response = await api.post<ApiResponse<ReadinessExamResponse>>(
      '/exams/submit',
      payload,
      { signal: options?.signal }
    )
    return unwrapApiResponse(response, 'Gagal mengirim hasil ujian kesiapan.')
  },

  /**
   * Retrieves active unresolved curriculum exercise mistakes scoped by language and optional skill pillar.
   */
  getMistakeBank: async (
    params?: { languageId?: string; pillar?: string; limit?: number },
    options?: RequestOptions
  ): Promise<MistakeBankResponse> => {
    const queryParams: Record<string, string | number> = {}
    if (params?.languageId) queryParams.language_id = params.languageId.trim()
    if (params?.pillar && params.pillar !== 'all') queryParams.pillar = params.pillar.trim()
    if (params?.limit) queryParams.limit = params.limit

    const response = await api.get<ApiResponse<MistakeBankResponse>>('/exercises/mistakes', {
      params: queryParams,
      signal: options?.signal,
    })
    return unwrapApiResponse(response, 'Gagal memuat Klinik Kesalahan.')
  },

  /**
   * Evaluates a Smart Mistake Bank drill attempt under Free daily quota / Pro unlimited entitlement.
   */
  submitMistakeDrill: async (
    payload: SubmitMistakeDrillRequest,
    options?: RequestOptions
  ): Promise<SubmitMistakeDrillResponse> => {
    const response = await api.post<ApiResponse<SubmitMistakeDrillResponse>>(
      '/exercises/mistakes/submit',
      payload,
      { signal: options?.signal }
    )
    return unwrapApiResponse(response, 'Gagal memeriksa jawaban latihan kesalahan.')
  },
}
