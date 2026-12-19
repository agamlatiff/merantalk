import type {
  CompleteLessonResponse,
  CurriculumBadgeDefinition,
  CurriculumExercise,
  KanaScriptType,
  LessonDetailResponse,
  ProficiencyLevel,
} from '@/features/curriculum/types/curriculum'

export type ExerciseType =
  | 'sentence_builder'
  | 'fill_blank'
  | 'listening_choice'
  | 'speaking_repeat'
  | 'writing_trace'
  | 'free_typing'
  | string

export type SkillPillar = 'reading' | 'listening' | 'speaking' | 'writing' | string

export interface ExerciseFuriganaItem {
  kanji: string
  kana: string
}

export interface ExerciseChoiceOption {
  id: string
  text: string
}

export interface ParsedExerciseContent {
  tokens: string[]
  targetTranslation?: string
  sentenceTemplate?: string
  passage?: string
  translation?: string
  displayText?: string
  audioText?: string
  audioUrl?: string
  romaji?: string
  pinyin?: string
  phoneticBreakdown: string[]
  furigana: ExerciseFuriganaItem[]
  choiceOptions: ExerciseChoiceOption[]
  hint?: string
  targetCharacter?: string
  script?: KanaScriptType
  expectedStrokes?: number
  writingMnemonic?: string
  writingMeaning?: string
}

export interface SubmitExerciseAnswerRequest {
  exercise_id: string
  user_answer: string
  time_spent_seconds: number
  skip_srs_schedule?: boolean
}

export interface SubmitExerciseAnswerResponse {
  translation?: string
  is_correct: boolean
  correct_answer: string
  explanation?: string | null
  diagnostic_feedback?: string | null
  xp_earned: number
  streak_bonus: number
  next_review_due?: string | null
}

export interface UserSRSReview {
  id: string
  user_id: string
  exercise_id: string
  ease_factor: number
  interval_days: number
  repetition_count: number
  next_review_at: string
  last_reviewed_at?: string | null
  exercise?: CurriculumExercise
}

export interface SRSQueueResponse {
  total_due: number
  items: UserSRSReview[]
}

export interface SubmitSRSReviewRequest {
  exercise_id: string
  quality: number
}

export interface ReadinessExamAnswerItem {
  exercise_id: string
  user_answer: string
  time_spent_seconds?: number
}

export type ExamMode = 'certification' | 'mock_retake'

export interface ReadinessExamSession {
  id: string
  user_id: string
  level_id: string
  mode: ExamMode
  question_ids: string[]
  duration_seconds: number
  started_at: string
  expires_at: string
  submitted_at?: string | null
  status: 'active' | 'submitted' | 'expired'
}

export interface StartTimedExamRequest {
  level_id: string
  mode?: ExamMode
}

export interface StartTimedExamResponse {
  session: ReadinessExamSession
  server_now: string
  questions: CurriculumExercise[]
  is_pro: boolean
}

export interface ExamQuestionReview {
  exercise_id: string
  skill_pillar: string
  prompt: string
  user_answer: string
  correct_answer: string
  is_correct: boolean
  explanation?: string
}

export interface ExamHistoryItem {
  id: string
  level_id: string
  mode: ExamMode
  duration_seconds: number
  reading_score: number
  listening_score: number
  writing_score: number
  speaking_score: number
  score_percent: number
  total_score?: number
  max_score?: number
  is_passed: boolean
  attempted_at: string
}

export interface ExamHistoryResponse {
  level_id: string
  level_code?: string
  official_exam_name?: string
  passing_score_percent: number
  best_score_percent: number
  total_attempts: number
  is_pro: boolean
  has_passed: boolean
  attempts: ExamHistoryItem[]
}

export interface ReadinessExamSubmissionRequest {
  level_id: string
  session_id?: string
  answers: ReadinessExamAnswerItem[]
}

export interface ReadinessExamAttempt {
  id: string
  user_id: string
  level_id: string
  reading_score: number
  listening_score: number
  writing_score: number
  speaking_score: number
  overall_score: number
  max_score?: number
  score_percent: number
  is_passed: boolean
  assessed_pillars?: string[]
  analysis_report?: Record<string, unknown>
  attempted_at: string
  mode?: ExamMode
  duration_seconds?: number
  level?: ProficiencyLevel
}

export interface ExamCertificate {
  certificate_id: string
  exam_name: string
  level_code: string
  candidate_name: string
  score: number
  max_score: number
  percentage: number
  issued_at: string
}

export interface ReadinessExamResponse {
  attempt: ReadinessExamAttempt
  certificate?: ExamCertificate
  awarded_badges?: CurriculumBadgeDefinition[]
  question_reviews?: ExamQuestionReview[]
  review_locked_count?: number
  is_pro?: boolean
}

export interface LessonCompletionNavigationState {
  completionResult?: CompleteLessonResponse
  lesson: LessonDetailResponse
  totalExercises: number
  achievement?: 'week' | 'level'
  outcome?: { firstCorrect: number; recovered: number; total: number }
  progressMessage?: string
  correctCount: number
  totalXpEarned: number
  accuracyPercent: number
  isGuestTrial?: boolean
}

export interface MistakePillarCount {
  pillar: string
  count: number
}

export interface MistakeBankItem {
  exercise: CurriculumExercise
  mistake_count: number
  last_wrong_answer?: string
  last_failed_at: string
  lesson_title: string
  unit_title: string
  level_code: string
  skill_pillar: string
}

export interface MistakeBankResponse {
  language_id: string
  total_active: number
  pillar_breakdown: MistakePillarCount[]
  is_pro: boolean
  daily_limit?: number | null
  used_today: number
  remaining_today?: number | null
  items: MistakeBankItem[]
}

export interface SubmitMistakeDrillRequest {
  exercise_id: string
  user_answer: string
  time_spent_seconds: number
}

export interface SubmitMistakeDrillResponse {
  is_correct: boolean
  resolved: boolean
  correct_answer: string
  explanation?: string | null
  diagnostic_feedback?: string | null
  is_pro: boolean
  daily_limit?: number | null
  used_today: number
  remaining_today?: number | null
}

