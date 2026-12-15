import { useEffect, useState } from 'react'
import { Crown, FirstAidKit, WarningCircle } from '@phosphor-icons/react'
import { useMistakeClinicPage, type MistakePillarFilter } from '@/features/exercise/hooks/useMistakeClinicPage'
import { ExercisePromptRenderer } from '@/features/exercise/components/ExercisePromptRenderer'
import { ExerciseSessionHeader } from '@/features/exercise/components/ExerciseSessionHeader'
import { ExerciseSessionStatusView } from '@/features/exercise/components/ExerciseSessionStatusView'
import { LessonFeedbackFooter } from '@/features/exercise/components/LessonFeedbackFooter'
import { AccessibleModal } from '@/shared/components/ui/AccessibleModal'
import { Button3D } from '@/shared/components/ui/Button3D'
import { KodiCharacter } from '@/shared/components/ui/KodiCharacter'
import { useAudioStore } from '@/shared/store/audioStore'

const PILLAR_OPTIONS: Array<{ key: MistakePillarFilter; label: string }> = [
  { key: 'all', label: 'Semua' },
  { key: 'reading', label: 'Membaca' },
  { key: 'listening', label: 'Menyimak' },
  { key: 'writing', label: 'Menulis' },
  { key: 'speaking', label: 'Berbicara' },
]

/**
 * Interactive Smart Mistake Bank drill player (/mistakes).
 */
export const MistakeClinicPage = () => {
  const [isExitConfirmOpen, setIsExitConfirmOpen] = useState(false)
  const {
    selectedPillar,
    items,
    totalActive,
    pillarBreakdown,
    currentIndex,
    currentMistakeItem,
    currentExercise,
    languageCode,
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
    quota,
    isQuotaExhausted,
    isSpeakingAudio,
    isRecordingSpeech,
    speechRecognitionSupported,
    audioPlaybackError,
    canCheckAnswer,
    isLastExercise,
    isLoading,
    isError,
    isFetching,
    isChecking,
    loadErrorMessage,
    refetchBank,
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
    navigateToPricing,
  } = useMistakeClinicPage()

  const hasAutoPlayableQuestionAudio = Boolean(
    parsedContent?.audioUrl || parsedContent?.audioText || parsedContent?.displayText
  )

  useEffect(() => {
    if (
      isCompleted ||
      isQuotaExhausted ||
      !currentExercise ||
      !hasAutoPlayableQuestionAudio ||
      submittedResult !== null
    ) {
      return
    }
    const timer = window.setTimeout(() => {
      const { autoPlayVoice, audioMode } = useAudioStore.getState()
      if (!autoPlayVoice || audioMode === 'muted') return
      handlePlayAudio(undefined, { isAutoPlay: true })
    }, 220)

    return () => {
      window.clearTimeout(timer)
    }
  }, [
    currentExercise,
    handlePlayAudio,
    hasAutoPlayableQuestionAudio,
    isCompleted,
    isQuotaExhausted,
    submittedResult,
  ])

  if (isLoading) {
    return (
      <ExerciseSessionStatusView
        mode="loading"
        message="Mengumpulkan soal kurikulum yang perlu diperbaiki..."
        onExit={handleExitToCurriculum}
      />
    )
  }

  if (isError) {
    return (
      <ExerciseSessionStatusView
        mode="status"
        emotion="worried"
        title="Gagal Memuat Klinik Kesalahan"
        message={loadErrorMessage ?? 'Terjadi gangguan saat memuat daftar soal salah.'}
        primaryLabel="Kembali ke Peta Belajar"
        onPrimary={handleExitToCurriculum}
        secondaryLabel="Coba Lagi"
        isSecondaryLoading={isFetching}
        onSecondary={() => void refetchBank()}
      />
    )
  }

  if (isQuotaExhausted) {
    return (
      <div className="min-h-screen bg-[#FAFAF9] flex flex-col items-center justify-center px-4 py-10">
        <div className="w-full max-w-lg rounded-3xl border-2 border-amber-300 bg-white p-6 sm:p-8 text-center space-y-5 shadow-[0_6px_0_0_#FDE68A]">
          <div className="flex justify-center">
            <KodiCharacter emotion="idea" size={96} />
          </div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-100 text-amber-800 border border-amber-300 text-xs font-brand font-black">
            <Crown weight="fill" className="w-4 h-4" />
            <span>Batas Harian Akun Gratis Tercapai</span>
          </div>
          <div className="space-y-2">
            <h1 className="font-brand font-black text-xl text-slate-900">
              Latih Semua Kelemahanmu Tanpa Batas!
            </h1>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Kamu sudah memakai seluruh kuota <strong>3 latihan harian</strong> di Klinik Kesalahan hari ini
              {totalActive > 0 ? ` (masih ada ${totalActive} soal yang perlu diperbaiki)` : ''}. Upgrade ke Merantalk Pro untuk berlatih tanpa batas setiap hari.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-2.5 pt-2">
            <Button3D
              type="button"
              variant="amber"
              size="md"
              fullWidth
              onClick={navigateToPricing}
              icon={<Crown weight="fill" className="w-4 h-4" />}
            >
              Upgrade ke Pro
            </Button3D>
            <Button3D
              type="button"
              variant="white"
              size="md"
              fullWidth
              onClick={handleExitToCurriculum}
            >
              Kembali ke Peta Belajar
            </Button3D>
          </div>
        </div>
      </div>
    )
  }

  if (isCompleted) {
    return (
      <ExerciseSessionStatusView
        mode="status"
        emotion="celebrate"
        title="Sesi Klinik Kesalahan Selesai!"
        message={`Kamu baru berlatih ${attemptedInSession} soal dan menuntaskan ${resolvedInSession} kesalahan sehingga tidak lagi menumpuk di daftar kelemahan.`}
        primaryLabel="Kembali ke Peta Belajar"
        primaryVariant="emerald"
        onPrimary={handleExitToCurriculum}
        secondaryLabel="Cek Sisa Soal"
        onSecondary={handleRestartAfterBatch}
      />
    )
  }

  if (items.length === 0 || !currentExercise || !parsedContent || !currentMistakeItem) {
    return (
      <ExerciseSessionStatusView
        mode="status"
        emotion="celebrate"
        title={selectedPillar === 'all' ? 'Tidak Ada Kesalahan Aktif!' : 'Pilar Ini Sudah Bersih!'}
        message={
          selectedPillar === 'all'
            ? 'Semua soal kurikulum pada bahasa ini terjawab tuntas. Lanjutkan pelajaran berikutnya atau pilih filter lain.'
            : 'Tidak ada soal salah tersisa pada pilar ini. Pilih pilar lain atau kembali ke Peta Belajar.'
        }
        primaryLabel="Kembali ke Peta Belajar"
        primaryVariant="blue"
        onPrimary={handleExitToCurriculum}
        secondaryLabel={selectedPillar !== 'all' ? 'Lihat Semua Pilar' : undefined}
        onSecondary={selectedPillar !== 'all' ? () => handleSelectPillar('all') : undefined}
      />
    )
  }

  const countByPillar: Record<string, number> = { all: totalActive }
  for (const row of pillarBreakdown) {
    countByPillar[row.pillar] = row.count
  }

  return (
    <div className="min-h-screen h-screen flex flex-col bg-[#FAFAF9] text-slate-900 font-sans overflow-hidden">
      <ExerciseSessionHeader
        onExit={() => (attemptedInSession > 0 ? setIsExitConfirmOpen(true) : handleExitToCurriculum())}
        exitAriaLabel="Keluar ke Peta Belajar"
        exitDisabled={isChecking}
        progressPercent={progressPercent}
        progressFillClass="bg-rose-500"
        counterLabel={`${Math.min(currentIndex + 1, items.length)}/${items.length}`}
        rightSlot={
          <div className="flex items-center gap-2 shrink-0">
            {quota.isPro ? (
              <span className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-amber-100 border border-amber-300 text-[11px] font-brand font-black text-amber-800">
                <Crown weight="fill" className="w-3.5 h-3.5" />
                <span>Pro · Tanpa Batas</span>
              </span>
            ) : (
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-rose-50 border border-rose-200 text-[11px] font-brand font-black text-rose-700 tabular-nums">
                <FirstAidKit weight="fill" className="w-3.5 h-3.5 text-rose-600" />
                <span>
                  Sisa {quota.remainingToday ?? 0}/{quota.dailyLimit ?? 3} hari ini
                </span>
              </span>
            )}
          </div>
        }
      />

      <main className="flex-1 overflow-y-auto px-4 sm:px-6 py-6 sm:py-8">
        <div className="max-w-2xl mx-auto space-y-4">
          {/* Skill Pillar Filter Bar */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
            {PILLAR_OPTIONS.map((opt) => {
              const count = countByPillar[opt.key] ?? 0
              if (opt.key !== 'all' && count === 0) return null
              const isActive = selectedPillar === opt.key
              return (
                <button
                  key={opt.key}
                  type="button"
                  onClick={() => handleSelectPillar(opt.key)}
                  className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-xl border text-xs font-brand font-extrabold whitespace-nowrap transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-rose-600 text-white border-rose-600'
                      : 'bg-white hover:bg-slate-50 text-slate-600 border-slate-200'
                  }`}
                >
                  <span>{opt.label}</span>
                  <span className={`text-[10px] font-black tabular-nums ${isActive ? 'opacity-90' : 'text-slate-400'}`}>
                    {count}
                  </span>
                </button>
              )
            })}
          </div>

          {/* Context Meta Strip */}
          <div className="rounded-2xl border border-rose-200/80 bg-rose-50/50 px-3.5 py-2 flex flex-wrap items-center justify-between gap-2 text-xs">
            <span className="font-semibold text-slate-700">
              <strong className="font-brand font-black text-slate-900">
                {currentMistakeItem.level_code}
              </strong>{' '}
              · {currentMistakeItem.unit_title} · {currentMistakeItem.lesson_title}
            </span>
            <span className="inline-flex items-center gap-1 font-brand font-black text-rose-700 bg-white border border-rose-200 px-2 py-0.5 rounded-lg text-[11px]">
              <WarningCircle weight="fill" className="w-3.5 h-3.5" />
              <span>Pernah salah {currentMistakeItem.mistake_count}×</span>
            </span>
          </div>

          <ExercisePromptRenderer
            exercise={currentExercise}
            parsedContent={parsedContent}
            selectedTokenIndices={selectedTokenIndices}
            selectedTokens={selectedTokens}
            selectedOptionValue={selectedOptionValue}
            textInput={textInput}
            submittedResult={submittedResult}
            isSubmitting={isChecking}
            showHint={showHint}
            isCheckpoint={false}
            languageCode={languageCode}
            isSpeakingAudio={isSpeakingAudio}
            isRecordingSpeech={isRecordingSpeech}
            speechRecognitionSupported={speechRecognitionSupported}
            audioPlaybackError={audioPlaybackError}
            onAddToken={handleAddToken}
            onRemoveToken={handleRemoveToken}
            onClearTokens={handleClearTokens}
            onSelectOption={handleSelectOption}
            onSetTextInput={handleSetTextInput}
            onPlayAudio={handlePlayAudio}
            onToggleRecording={handleToggleRecording}
            onToggleHint={handleToggleHint}
            onEnterKey={handleEnterShortcut}
          />
        </div>
      </main>

      <LessonFeedbackFooter
        feedback={feedback}
        submittedResult={submittedResult}
        resolvedCorrectAnswer={resolvedCorrectAnswer}
        exerciseType={currentExercise.exercise_type}
        speechLocale={speechLocale}
        submitError={submitError}
        canCheckAnswer={canCheckAnswer}
        isChecking={isChecking}
        isCompleting={false}
        isLastExercise={isLastExercise}
        completeLabel="Selesaikan Latihan"
        onCheckAnswer={() => void handleCheckAnswer()}
        onContinue={handleContinue}
      />

      <AccessibleModal
        isOpen={isExitConfirmOpen}
        onClose={() => setIsExitConfirmOpen(false)}
        ariaLabel="Konfirmasi Keluar dari Klinik Kesalahan"
      >
        <div className="bg-white border-2 border-slate-200 rounded-3xl p-6 max-w-md w-full space-y-4 shadow-xl">
          <div className="space-y-1.5">
            <h2 className="font-brand font-black text-lg text-slate-900">
              Keluar dari Klinik Kesalahan?
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Sebanyak {resolvedInSession} soal yang dijawab benar sudah tuntas dari daftar. Sisa soal lainnya tetap tersimpan untuk latihan berikutnya.
            </p>
          </div>
          <div className="flex flex-col-reverse sm:flex-row gap-2.5 pt-1">
            <Button3D
              type="button"
              variant="white"
              size="md"
              fullWidth
              onClick={() => {
                setIsExitConfirmOpen(false)
                handleExitToCurriculum()
              }}
            >
              Kembali ke Peta
            </Button3D>
            <Button3D
              type="button"
              variant="blue"
              size="md"
              fullWidth
              onClick={() => setIsExitConfirmOpen(false)}
            >
              Lanjut Berlatih
            </Button3D>
          </div>
        </div>
      </AccessibleModal>
    </div>
  )
}

export default MistakeClinicPage
