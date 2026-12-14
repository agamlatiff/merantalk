import { useRef, useState, type FC, type PointerEvent } from 'react'
import {
  ArrowCounterClockwise,
  ArrowRight,
  Check,
  CheckCircle,
  Eraser,
  Eye,
  EyeSlash,
  PencilSimple,
  Sparkle,
  Warning,
} from '@phosphor-icons/react'
import type { KanaScriptType } from '@/features/curriculum/types/curriculum'
import {
  getKanaStrokeGuide,
  getStrokeArrowGlyph,
} from '@/features/curriculum/constants/kanaStrokeGuides'
import {
  DEFAULT_CANVAS_SIZE,
  MIN_CAPTURED_STROKE_PX,
  computeTraceScore,
  evaluateInkAgainstGlyphMask,
  getTracePraiseLabel,
  measureStrokeLength,
  validateKanaTrace,
  validateSingleStrokeAgainstGuide,
  type TraceStroke,
} from '@/features/curriculum/utils/kanaTraceValidator'
import { MERA_MASCOT_IMAGES } from '@/shared/assets/meraMascots'
import { triggerHaptic } from '@/shared/utils/haptics'
import { playSound } from '@/shared/utils/sound'
import { Button3D } from '@/shared/components/ui/Button3D'

export interface KanaTracingPadProps {
  character: string
  script?: KanaScriptType
  expectedStrokesOverride?: number
  isMastered?: boolean
  isSaving?: boolean
  disabled?: boolean
  actionLabel?: string
  requireStrokeToConfirm?: boolean
  nextCharacterLabel?: string
  onNextCharacter?: () => void
  onMarkPracticed?: () => void
  onClearCanvas?: () => void
}

const STROKE_STYLE = {
  color: '#1E40AF',
  width: 10,
}

function redrawStrokesOnCanvas(canvas: HTMLCanvasElement, strokes: TraceStroke[]) {
  const ctx = canvas.getContext('2d')
  if (!ctx) return
  ctx.clearRect(0, 0, canvas.width, canvas.height)
  ctx.strokeStyle = STROKE_STYLE.color
  ctx.lineWidth = STROKE_STYLE.width
  ctx.lineCap = 'round'
  ctx.lineJoin = 'round'

  for (const stroke of strokes) {
    if (stroke.length === 0) continue
    ctx.beginPath()
    ctx.moveTo(stroke[0].x, stroke[0].y)
    if (stroke.length === 1) {
      ctx.lineTo(stroke[0].x + 0.01, stroke[0].y + 0.01)
    } else {
      for (let i = 1; i < stroke.length; i += 1) {
        ctx.lineTo(stroke[i].x, stroke[i].y)
      }
    }
    ctx.stroke()
    ctx.closePath()
  }
}

/**
 * Interactive HTML5 pointer/touch tracing canvas validating Kana stroke count,
 * starting positions, directions, and glyph-mask coverage against target characters.
 * Parent keys this component by `character` so drawing resets cleanly on character switch.
 */
export const KanaTracingPad: FC<KanaTracingPadProps> = ({
  character,
  script,
  expectedStrokesOverride,
  isMastered = false,
  isSaving = false,
  disabled = false,
  actionLabel,
  requireStrokeToConfirm = false,
  nextCharacterLabel,
  onNextCharacter,
  onMarkPracticed,
  onClearCanvas,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  const watermarkRef = useRef<HTMLSpanElement | null>(null)
  const isDrawingRef = useRef(false)
  const activeStrokeRef = useRef<TraceStroke>([])
  const [strokes, setStrokes] = useState<TraceStroke[]>([])
  const [traceError, setTraceError] = useState<string | null>(null)
  const [showGuide, setShowGuide] = useState(true)
  const [showWatermark, setShowWatermark] = useState(true)
  const [completionResult, setCompletionResult] = useState<{
    score: number
    hadStrokes: boolean
  } | null>(null)

  const isHanzi = script === 'hanzi'
  const strokeGuide = getKanaStrokeGuide(character, script, expectedStrokesOverride)
  const isYoonPair = Array.from(character.trim()).length >= 2
  const hasDrawn = strokes.length > 0
  const expectedStrokes = strokeGuide.strokes

  const getCanvasPoint = (e: PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current
    if (!canvas) return null
    const rect = canvas.getBoundingClientRect()
    if (rect.width <= 0 || rect.height <= 0) return null
    const scaleX = canvas.width / rect.width
    const scaleY = canvas.height / rect.height
    return {
      x: (e.clientX - rect.left) * scaleX,
      y: (e.clientY - rect.top) * scaleY,
    }
  }

  const computeMaskEvaluation = () => {
    const userCanvas = canvasRef.current
    const userCtx = userCanvas?.getContext('2d')
    if (!userCanvas || !userCtx) return null

    const maskCanvas = document.createElement('canvas')
    maskCanvas.width = DEFAULT_CANVAS_SIZE
    maskCanvas.height = DEFAULT_CANVAS_SIZE
    const maskCtx = maskCanvas.getContext('2d')
    if (!maskCtx) return null

    const computed = watermarkRef.current
      ? window.getComputedStyle(watermarkRef.current)
      : null
    const fontFamily = isHanzi
      ? "'Noto Sans SC', 'PingFang SC', 'Microsoft YaHei', sans-serif"
      : computed?.fontFamily || 'sans-serif'
    const fontWeight = computed?.fontWeight || '700'
    const fontSize = isYoonPair ? '88px' : '132px'

    maskCtx.clearRect(0, 0, DEFAULT_CANVAS_SIZE, DEFAULT_CANVAS_SIZE)
    maskCtx.fillStyle = '#000000'
    maskCtx.font = `${fontWeight} ${fontSize} ${fontFamily}`
    maskCtx.textAlign = 'center'
    maskCtx.textBaseline = 'middle'
    maskCtx.fillText(character, DEFAULT_CANVAS_SIZE / 2, DEFAULT_CANVAS_SIZE / 2)

    const userRgba = userCtx.getImageData(0, 0, DEFAULT_CANVAS_SIZE, DEFAULT_CANVAS_SIZE).data
    const glyphRgba = maskCtx.getImageData(0, 0, DEFAULT_CANVAS_SIZE, DEFAULT_CANVAS_SIZE).data
    return evaluateInkAgainstGlyphMask(userRgba, glyphRgba, DEFAULT_CANVAS_SIZE)
  }

  const handlePointerDown = (e: PointerEvent<HTMLCanvasElement>) => {
    if (disabled) return
    const canvas = canvasRef.current
    const ctx = canvas?.getContext('2d')
    const pt = getCanvasPoint(e)
    if (!canvas || !ctx || !pt) return

    canvas.setPointerCapture(e.pointerId)
    isDrawingRef.current = true
    activeStrokeRef.current = [pt]
    setTraceError(null)
    setCompletionResult(null)

    ctx.strokeStyle = STROKE_STYLE.color
    ctx.lineWidth = STROKE_STYLE.width
    ctx.lineCap = 'round'
    ctx.lineJoin = 'round'
    ctx.beginPath()
    ctx.moveTo(pt.x, pt.y)
    ctx.lineTo(pt.x + 0.01, pt.y + 0.01)
    ctx.stroke()
  }

  const handlePointerMove = (e: PointerEvent<HTMLCanvasElement>) => {
    if (disabled || !isDrawingRef.current) return
    const ctx = canvasRef.current?.getContext('2d')
    const pt = getCanvasPoint(e)
    if (!ctx || !pt) return

    activeStrokeRef.current.push(pt)
    ctx.lineTo(pt.x, pt.y)
    ctx.stroke()
  }

  const finishStroke = () => {
    if (!isDrawingRef.current) return
    isDrawingRef.current = false
    const canvas = canvasRef.current
    canvas?.getContext('2d')?.closePath()

    const finished = activeStrokeRef.current
    activeStrokeRef.current = []

    if (finished.length === 0) return

    // Discard accidental pointer taps so stray clicks do not inflate the stroke count
    if (measureStrokeLength(finished) < MIN_CAPTURED_STROKE_PX) {
      if (canvas) redrawStrokesOnCanvas(canvas, strokes)
      return
    }

    const nextStrokes = [...strokes, finished]
    setStrokes(nextStrokes)

    if (isMastered) {
      onClearCanvas?.()
    }

    const strokeIdx = nextStrokes.length - 1
    if (nextStrokes.length > expectedStrokes) {
      setTraceError(
        `Goresan berlebih (${nextStrokes.length} dari ${expectedStrokes}). Klik Urungkan untuk menghapus tarikan terakhir.`
      )
      return
    }

    if (
      strokeGuide.points.length === expectedStrokes &&
      strokeIdx < strokeGuide.points.length
    ) {
      const immediate = validateSingleStrokeAgainstGuide(
        finished,
        strokeGuide.points[strokeIdx],
        strokeIdx,
        DEFAULT_CANVAS_SIZE
      )
      if (!immediate.isValid) {
        setTraceError(`${immediate.message} Klik Urungkan untuk memperbaiki goresan ini.`)
        return
      }
    }

    setTraceError(null)
  }

  const handleUndo = () => {
    if (disabled || strokes.length === 0) return
    const nextStrokes = strokes.slice(0, -1)
    setStrokes(nextStrokes)
    setTraceError(null)
    setCompletionResult(null)
    if (canvasRef.current) {
      redrawStrokesOnCanvas(canvasRef.current, nextStrokes)
    }
    onClearCanvas?.()
  }

  const handleClear = () => {
    if (disabled) return
    const canvas = canvasRef.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx) return
    ctx.clearRect(0, 0, canvas.width, canvas.height)
    setStrokes([])
    setTraceError(null)
    setCompletionResult(null)
    onClearCanvas?.()
  }

  const handleConfirmPractice = () => {
    if (!onMarkPracticed) return

    // In reference practice mode (/kana), users may check off offline notebook writing if canvas is blank
    if (!requireStrokeToConfirm && strokes.length === 0) {
      setTraceError(null)
      playSound('quest_complete')
      triggerHaptic('success')
      setCompletionResult({ score: 100, hadStrokes: false })
      onMarkPracticed()
      return
    }

    const maskEval = computeMaskEvaluation()
    const validation = validateKanaTrace({
      strokes,
      expectedStrokeCount: expectedStrokes,
      guidePoints: strokeGuide.points,
      canvasSize: DEFAULT_CANVAS_SIZE,
      maskEval,
    })

    if (!validation.isValid) {
      setTraceError(validation.message)
      return
    }

    const score = computeTraceScore(maskEval ?? undefined)
    setTraceError(null)
    playSound('quest_complete')
    triggerHaptic('success')
    setCompletionResult({ score, hadStrokes: true })
    onMarkPracticed()
  }

  const isCountExact = strokes.length === expectedStrokes
  const isCountOver = strokes.length > expectedStrokes
  const countBadgeClass = isCountOver || traceError
    ? 'bg-rose-50 border-rose-200 text-rose-700'
    : isCountExact
      ? 'bg-emerald-50 border-emerald-200 text-emerald-700'
      : 'bg-blue-50 border-blue-200 text-blue-700'
  const completionPraise = completionResult ? getTracePraiseLabel(completionResult.score) : null

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1.5 text-[11px] font-brand font-black uppercase tracking-wider text-slate-500">
            <PencilSimple weight="bold" className="w-3.5 h-3.5 text-blue-600" />
            Kanvas Coba Tulis
          </span>
          <span
            className={`px-2 py-0.5 rounded-full border text-[10px] font-brand font-black tabular-nums transition-colors ${countBadgeClass}`}
          >
            {strokes.length}/{expectedStrokes} Goresan
          </span>
        </div>

        <button
          type="button"
          onClick={() => {
            triggerHaptic('tap')
            setShowWatermark((prev) => !prev)
          }}
          aria-pressed={!showWatermark}
          className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full border text-[10px] font-brand font-black transition-colors cursor-pointer ${
            !showWatermark
              ? 'bg-violet-50 border-violet-300 text-violet-700'
              : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100'
          }`}
        >
          <Sparkle weight="fill" className="w-3 h-3 shrink-0" />
          <span>{showWatermark ? 'Mode Hafalan' : 'Hafalan Aktif'}</span>
        </button>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-1.5">
        <button
          type="button"
          onClick={() => setShowGuide((prev) => !prev)}
          className="inline-flex items-center gap-1 text-[11px] font-bold text-blue-600 hover:text-blue-800 px-2 py-1 rounded-lg hover:bg-blue-50 transition-colors cursor-pointer"
        >
          {showGuide ? (
            <EyeSlash weight="bold" className="w-3.5 h-3.5" />
          ) : (
            <Eye weight="bold" className="w-3.5 h-3.5" />
          )}
          {strokeGuide.points.length > 0
            ? showGuide
              ? 'Sembunyi Urutan'
              : 'Panduan Urutan'
            : showGuide
              ? 'Sembunyi Aturan'
              : 'Aturan Goresan'}
        </button>

        <div className="flex items-center gap-1">
          <button
            type="button"
            disabled={disabled || strokes.length === 0}
            onClick={handleUndo}
            className="inline-flex items-center gap-1 text-[11px] font-bold text-slate-500 hover:text-slate-900 px-2 py-1 rounded-lg hover:bg-slate-100 transition-colors cursor-pointer disabled:opacity-40 disabled:cursor-default"
          >
            <ArrowCounterClockwise weight="bold" className="w-3.5 h-3.5" />
            Urungkan
          </button>
          <button
            type="button"
            disabled={disabled}
            onClick={handleClear}
            className="inline-flex items-center gap-1 text-[11px] font-bold text-slate-500 hover:text-slate-900 px-2 py-1 rounded-lg hover:bg-slate-100 transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-default"
          >
            <Eraser weight="bold" className="w-3.5 h-3.5" />
            Hapus
          </button>
        </div>
      </div>

      <div
        className={`relative mx-auto w-[210px] h-[210px] rounded-2xl border-2 border-dashed overflow-hidden shadow-inner transition-all ${
          traceError
            ? 'border-rose-300 bg-[#FAFAF9]'
            : completionResult || (isCountExact && !traceError)
              ? 'border-emerald-400 ring-4 ring-emerald-100/75 bg-emerald-50/20'
              : 'border-slate-300 bg-[#FAFAF9]'
        }`}
      >
        {/* Crosshair center guide lines */}
        <div
          className="absolute inset-y-0 left-1/2 -translate-x-1/2 w-px border-l border-dashed border-slate-200 pointer-events-none"
          aria-hidden="true"
        />
        <div
          className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-px border-t border-dashed border-slate-200 pointer-events-none"
          aria-hidden="true"
        />

        {/* Faint watermark guide character (hidden visually in Mode Hafalan, kept mounted for mask alignment) */}
        <span
          ref={watermarkRef}
          lang={isHanzi ? 'zh-Hans' : 'ja'}
          className={`absolute inset-0 flex items-center justify-center transition-opacity ${
            isHanzi ? 'font-zh' : 'font-sans'
          } font-bold select-none pointer-events-none leading-none ${
            showWatermark ? 'text-slate-200/80 opacity-100' : 'text-slate-200/80 opacity-0'
          } ${isYoonPair ? 'text-[88px] tracking-tighter' : 'text-[132px]'}`}
          aria-hidden="true"
        >
          {character}
        </span>

        {/* Stroke-order numbered starting points */}
        {showGuide && strokeGuide.points.length > 0 && (
          <div className="absolute inset-0 pointer-events-none select-none" aria-hidden="true">
            {strokeGuide.points.map((pt, idx) => {
              const isCompleted = idx < strokes.length
              const isCurrent = idx === strokes.length
              return (
                <span
                  key={`${character}-pt-${idx}`}
                  style={{ left: `${pt.x}%`, top: `${pt.y}%` }}
                  className={`absolute -translate-x-1/2 -translate-y-1/2 inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded-full text-[9px] font-brand font-black shadow-2xs leading-none transition-all ${
                    isCompleted
                      ? 'bg-emerald-500/80 text-white opacity-70'
                      : isCurrent
                        ? 'bg-blue-600 text-white ring-2 ring-blue-200 scale-110'
                        : 'bg-blue-500/65 text-white'
                  }`}
                >
                  <span>{idx + 1}</span>
                  <span>{getStrokeArrowGlyph(pt.dir)}</span>
                </span>
              )
            })}
          </div>
        )}

        <canvas
          ref={canvasRef}
          width={DEFAULT_CANVAS_SIZE}
          height={DEFAULT_CANVAS_SIZE}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={finishStroke}
          onPointerCancel={finishStroke}
          onPointerLeave={finishStroke}
          className="relative z-10 w-full h-full touch-none cursor-crosshair"
        />
      </div>

      {showGuide && (
        <p className="text-[11px] font-medium text-slate-600 bg-slate-50 border border-slate-200/80 rounded-xl px-3 py-2 leading-relaxed">
          <span className="font-brand font-extrabold text-blue-700">Urutan Goresan: </span>
          {strokeGuide.tips}
        </p>
      )}

      {traceError && (
        <div
          role="alert"
          className="rounded-xl bg-rose-50 border border-rose-200 px-3.5 py-2.5 flex items-start gap-2 text-rose-800"
        >
          <Warning weight="fill" className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
          <p className="text-xs font-bold leading-relaxed">{traceError}</p>
        </div>
      )}

      {completionResult && completionPraise ? (
        <div
          role="status"
          className="rounded-2xl bg-gradient-to-br from-emerald-50 via-white to-blue-50/70 border-2 border-emerald-200 p-3.5 shadow-[0_3px_0_0_#A7F3D0] space-y-3"
        >
          <div className="flex items-center gap-3">
            <img
              src={MERA_MASCOT_IMAGES.calligraphy}
              alt="Mera merayakan hasil tulisan tanganmu"
              width={56}
              height={56}
              className="w-14 h-14 object-contain shrink-0"
            />
            <div className="min-w-0 flex-1 space-y-1">
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-500 text-white text-[10px] font-brand font-black">
                  <CheckCircle weight="fill" className="w-3 h-3 shrink-0" />
                  <span>{completionPraise.badge}</span>
                </span>
                {completionResult.hadStrokes && (
                  <span className="px-2 py-0.5 rounded-full bg-blue-100 text-blue-800 text-[10px] font-brand font-black tabular-nums">
                    {completionResult.score}% Akurasi
                  </span>
                )}
              </div>
              <p className="text-xs font-semibold text-slate-700 leading-snug">
                {completionResult.hadStrokes
                  ? completionPraise.note
                  : 'Karakter ditandai sudah dilatih & tersimpan ke progresmu.'}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {onNextCharacter && nextCharacterLabel && (
              <Button3D
                variant="emerald"
                size="sm"
                fullWidth
                disabled={disabled || isSaving}
                icon={<ArrowRight weight="bold" className="w-4 h-4" />}
                onClick={() => {
                  triggerHaptic('tap')
                  onNextCharacter()
                }}
                className="flex-1 min-w-[170px] text-xs"
              >
                Lanjut: {nextCharacterLabel}
              </Button3D>
            )}
            <button
              type="button"
              disabled={disabled || isSaving}
              onClick={handleClear}
              className="px-3 py-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-xs font-brand font-bold text-slate-600 transition-colors cursor-pointer disabled:opacity-50"
            >
              Tulis Ulang
            </button>
          </div>
        </div>
      ) : (
        onMarkPracticed && (
          <Button3D
            variant={isMastered ? 'emerald' : 'blue'}
            size="sm"
            fullWidth
            disabled={
              disabled ||
              isSaving ||
              (requireStrokeToConfirm && strokes.length < expectedStrokes)
            }
            icon={<Check weight="bold" className="w-4 h-4" />}
            onClick={handleConfirmPractice}
            className="text-xs"
          >
            {isSaving
              ? 'Menyimpan...'
              : actionLabel
                ? strokes.length === 0
                  ? 'Tulis huruf di kanvas dulu...'
                  : strokes.length < expectedStrokes
                    ? `Lengkapi goresan (${strokes.length}/${expectedStrokes})...`
                    : actionLabel
                : hasDrawn
                  ? 'Simpan Latihan Tulis'
                  : 'Tandai Sudah Dilatih'}
          </Button3D>
        )
      )}
    </div>
  )
}
