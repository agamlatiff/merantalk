import { MeraBubble } from '@/shared/mera/MeraBubble'
import { answerMoment } from '@/shared/mera/dialogue'
import type { MeraFeedback } from '@/features/exercise/utils/meraFeedback'
import { Mera } from '@/shared/components/ui/Mera'
import type { SubmitExerciseAnswerResponse } from '@/features/exercise/types/exercise'
import type { LessonIntroItem } from '@/features/exercise/constants/lessonIntroUtils'
import { useActiveSpeechLocale } from '@/features/exercise/hooks/useActiveSpeechLocale'
import { Button3D } from '@/shared/components/ui/Button3D'
import { audioService } from '@/shared/services/audioService'
import { triggerHaptic } from '@/shared/utils/haptics'
import {
  ArrowCounterClockwise,
  Lightbulb,
  SpeakerHigh,
  Sparkle,
} from '@phosphor-icons/react'

const JAPANESE_CHAR_REGEX = /[\u3040-\u30ff\u4e00-\u9faf]/
const HANZI_CHAR_REGEX = /[\u4e00-\u9fff]/

interface LessonFeedbackFooterProps {
  feedback: MeraFeedback
  submittedResult: SubmitExerciseAnswerResponse | null
  resolvedCorrectAnswer?: string
  retryPending?: boolean
  exerciseType?: string
  answerStudyItem?: LessonIntroItem | null
  speechLocale?: string
  submitError: string | null
  canCheckAnswer: boolean
  isChecking: boolean
  isCompleting: boolean
  isLastExercise: boolean
  completeLabel?: string
  canRetryLesson?: boolean
  onCheckAnswer: () => void
  onContinue: () => void
  onRetryLesson?: () => void
}

/**
 * Merantalk tactile sticky bottom verification & diagnostic feedback footer.
 */
export const LessonFeedbackFooter = ({
  feedback,
  submittedResult,
  resolvedCorrectAnswer,
  exerciseType,
  retryPending,
  answerStudyItem,
  speechLocale: speechLocaleProp,
  submitError,
  canCheckAnswer,
  isChecking,
  isCompleting,
  isLastExercise,
  completeLabel = 'Selesaikan Pelajaran',
  canRetryLesson = false,
  onCheckAnswer,
  onContinue,
  onRetryLesson,
}: LessonFeedbackFooterProps) => {
  const activeSpeechLocale = useActiveSpeechLocale()
  const speechLocale = speechLocaleProp || activeSpeechLocale
  const isCorrect = submittedResult?.is_correct === true
  const { combo } = feedback
  const moment = answerMoment(combo,feedback.misses,combo===1 && feedback.pose==='proud')
  const reaction = canRetryLesson ? 'cry' : moment==='encourage' ? 'curious' : feedback.pose
  const isIncorrect = submittedResult?.is_correct === false
  const htmlLang = speechLocale.startsWith('ja')
    ? 'ja'
    : speechLocale.startsWith('zh')
      ? 'zh-Hans'
      : speechLocale.startsWith('de')
        ? 'de'
        : 'en'
  const displayedCorrectAnswer =
    resolvedCorrectAnswer || submittedResult?.correct_answer || ''
  const isAnswerSpeakableInLocale = speechLocale.startsWith('ja')
    ? JAPANESE_CHAR_REGEX.test(displayedCorrectAnswer)
    : speechLocale.startsWith('zh')
      ? HANZI_CHAR_REGEX.test(displayedCorrectAnswer)
      : exerciseType !== 'listening_choice' &&
        exerciseType !== 'select_meaning' &&
        /[A-Za-z]/.test(displayedCorrectAnswer)
  const speakCandidate =
    answerStudyItem?.speakText ||
    (isAnswerSpeakableInLocale ? displayedCorrectAnswer : '')

  const handlePlayAnswerAudio = (rate?: number) => {
    if (!speakCandidate) return
    triggerHaptic('tap')
    audioService.stopSpeech()
    audioService.speakLanguage(speakCandidate, speechLocale, undefined, undefined, rate)
  }

  const containerStyle = isCorrect
    ? 'bg-emerald-50 border-emerald-200'
    : isIncorrect
      ? 'bg-rose-50 border-rose-200'
      : 'bg-white border-slate-200'

  return (
    <footer className={`shrink-0 border-t-2 px-4 sm:px-6 py-4 transition-colors ${containerStyle}`}>
      <p className="sr-only" role="status" aria-atomic="true">
        {isCorrect && 'Jawaban tepat.'}
        {isIncorrect && (retryPending ? 'Kurang tepat. Soal ini akan muncul lagi di akhir.' : 'Kurang tepat.')}
      </p>
      <div className="max-w-3xl mx-auto flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex-1 min-w-0">
          {submitError && (
            <p className="text-sm font-bold text-rose-600">{submitError}</p>
          )}

          {submittedResult && (
            <div className="flex items-start gap-3">
              <Mera
                voice
                key={reaction}
                pose={reaction}
                className={`mera-enter size-[4.5rem] rounded-2xl border p-1 sm:size-20 ${isCorrect
                  ? 'border-emerald-200 bg-white/90'
                  : 'border-rose-200 bg-white/90'}`}
              />

              <div className="space-y-1 min-w-0 [overflow-wrap:anywhere]">
                <div className="flex flex-wrap items-center gap-2">
                  <p
                    className={`text-base font-brand font-extrabold ${
                      isCorrect ? 'text-emerald-900' : 'text-rose-900'
                    }`}
                  >
                    {isCorrect ? 'Jawaban Tepat' : 'Kurang Tepat'}
                  </p>

                  {(reaction === 'laugh' || reaction === 'cheer' || reaction === 'win') && (
                    <span className="rounded-full bg-amber-100 px-2 py-1 text-xs font-bold text-amber-900">
                      {combo}× beruntun
                    </span>
                  )}

                  {!isCorrect && retryPending && (
                    <p className="text-xs font-semibold text-rose-800">Soal ini akan muncul lagi di akhir.</p>
                  )}
                  {isCorrect && submittedResult.xp_earned > 0 && (
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-200/70 text-emerald-900 text-xs font-black">
                      <Sparkle weight="fill" className="w-3.5 h-3.5" />+
                      {submittedResult.xp_earned + submittedResult.streak_bonus} XP
                    </span>
                  )}
                </div>

                {!canRetryLesson && <MeraBubble compact moment={moment} locale={speechLocale} announce={false} />}
                {isIncorrect && displayedCorrectAnswer && (
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="text-sm font-bold text-rose-800">
                      Jawaban benar:{' '}
                      <span lang={isAnswerSpeakableInLocale ? htmlLang : undefined} className="underline">
                        {displayedCorrectAnswer}
                      </span>
                    </p>
                    {speakCandidate && (
                      <div className="inline-flex items-center gap-1">
                        <button
                          type="button"
                          onClick={() => handlePlayAnswerAudio()}
                          aria-label="Dengarkan pelafalan jawaban benar"
                          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white hover:bg-rose-100 border border-rose-200 text-xs font-brand font-black text-rose-700 transition-colors cursor-pointer"
                        >
                          <SpeakerHigh weight="fill" className="w-3.5 h-3.5" />
                          Dengarkan
                        </button>
                        <button
                          type="button"
                          onClick={() => handlePlayAnswerAudio(0.58)}
                          aria-label="Putar pelafalan jawaban benar pelan"
                          className="px-2 py-1 rounded-lg bg-white hover:bg-rose-100 border border-rose-200 text-[11px] font-brand font-black text-rose-600 transition-colors cursor-pointer"
                        >
                          0.6x
                        </button>
                      </div>
                    )}
                  </div>
                )}

                {isIncorrect && answerStudyItem && (
                  <div className="mt-1 rounded-xl bg-white/90 border border-rose-200/90 px-3 py-2 flex items-start gap-2 text-xs text-rose-900">
                    <Lightbulb
                      weight="fill"
                      className="w-3.5 h-3.5 text-amber-500 shrink-0 mt-0.5"
                    />
                    <p className="leading-relaxed font-medium">
                      <span lang={htmlLang} className="font-black text-slate-900">
                        {answerStudyItem.symbol}
                      </span>{' '}
                      <span className="font-mono font-bold text-blue-700">
                        ({answerStudyItem.reading})
                      </span>
                      {' — '}
                      {answerStudyItem.mnemonic}
                    </p>
                  </div>
                )}

                {submittedResult.diagnostic_feedback && (
                  <p className="text-sm font-semibold text-rose-800">
                    {submittedResult.diagnostic_feedback}
                  </p>
                )}

                {submittedResult.explanation && (
                  <p
                    className={`text-xs sm:text-sm leading-relaxed ${
                      isCorrect ? 'text-emerald-800' : 'text-rose-700'
                    }`}
                  >
                    {submittedResult.explanation}
                  </p>
                )}
              </div>
            </div>
          )}

          {!submittedResult && !submitError && (
            <div className="flex items-center gap-2">
              <Mera pose={isChecking ? 'curious' : 'idle'} canNap={!isChecking} className="size-9 sm:size-12" />
              <p
                className={`text-xs sm:text-sm font-semibold ${
                  isChecking ? 'text-[#2563EB] font-bold' : 'text-slate-500'
                }`}
              >
                {isChecking
                  ? 'Memeriksa jawabanmu...'
                  : exerciseType === 'speaking_repeat'
                    ? 'Rekam suaramu atau ketik kalimatnya, lalu tekan Periksa.'
                    : exerciseType === 'free_typing'
                      ? 'Ketik jawabanmu lalu tekan Periksa.'
                      : exerciseType === 'writing_trace'
                        ? 'Ikuti pola tulisan lalu tekan Periksa.'
                        : 'Pilih atau susun jawabanmu lalu tekan Periksa.'}
              </p>
            </div>
          )}
        </div>

        <div className="shrink-0 w-full sm:w-auto sm:min-w-[216px]">
          {canRetryLesson && onRetryLesson ? (
            <Button3D
              type="button"
              variant="blue"
              size="md"
              fullWidth
              onClick={onRetryLesson}
              icon={<ArrowCounterClockwise weight="bold" className="w-4 h-4" />}
            >
              Ulangi Pelajaran
            </Button3D>
          ) : submittedResult === null ? (
            <Button3D
              type="button"
              variant="blue"
              size="md"
              fullWidth
              disabled={!canCheckAnswer}
              loading={isChecking}
              loadingText="Memeriksa..."
              onClick={onCheckAnswer}
            >
              Periksa Jawaban
            </Button3D>
          ) : (
            <Button3D
              type="button"
              variant={isCorrect ? 'emerald' : 'rose'}
              size="md"
              fullWidth
              loading={isCompleting}
              loadingText="Menyimpan..."
              onClick={onContinue}
            >
              {isLastExercise ? completeLabel : 'Lanjutkan'}
            </Button3D>
          )}
        </div>
      </div>
    </footer>
  )
}

