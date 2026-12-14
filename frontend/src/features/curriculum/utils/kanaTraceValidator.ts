import type { KanaStrokeDir, KanaStrokePoint } from '@/features/curriculum/constants/kanaStrokeGuides'

export interface TracePoint {
  x: number
  y: number
}

export type TraceStroke = TracePoint[]

export interface GlyphMaskEvaluation {
  userInkCells: number
  glyphCells: number
  precision: number
  coverage: number
}

export interface TraceValidationInput {
  strokes: TraceStroke[]
  expectedStrokeCount: number
  guidePoints: KanaStrokePoint[]
  canvasSize?: number
  maskEval?: GlyphMaskEvaluation | null
}

export type TraceValidationReason =
  | 'empty'
  | 'too_few_strokes'
  | 'too_many_strokes'
  | 'wrong_stroke_start'
  | 'wrong_stroke_direction'
  | 'stroke_too_short'
  | 'off_target'
  | 'incomplete_shape'

export interface TraceValidationResult {
  isValid: boolean
  reason?: TraceValidationReason
  failedStrokeIndex?: number
  message: string
}

export const DEFAULT_CANVAS_SIZE = 210
export const MIN_CAPTURED_STROKE_PX = 4

const START_DISTANCE_TOLERANCE_PCT = 27
const MIN_ON_TARGET_PRECISION = 0.54
const MIN_GLYPH_COVERAGE = 0.48
const MASK_GRID_STEP = 3

const DIR_LABELS_ID: Record<KanaStrokeDir, string> = {
  right: 'mendatar ke kanan (→)',
  down: 'lurus ke bawah (↓)',
  'down-left': 'serong ke kiri bawah (↙)',
  'down-right': 'serong ke kanan bawah (↘)',
  curve: 'melengkung mengikuti bentuk garis',
  loop: 'memutar membentuk lengkungan/simpul',
}

export function measureStrokeLength(stroke: TraceStroke): number {
  if (stroke.length < 2) return 0
  let total = 0
  for (let i = 1; i < stroke.length; i += 1) {
    total += Math.hypot(stroke[i].x - stroke[i - 1].x, stroke[i].y - stroke[i - 1].y)
  }
  return total
}

function measureStrokeBounds(stroke: TraceStroke): { width: number; height: number } {
  if (stroke.length === 0) return { width: 0, height: 0 }
  let minX = stroke[0].x
  let maxX = stroke[0].x
  let minY = stroke[0].y
  let maxY = stroke[0].y
  for (let i = 1; i < stroke.length; i += 1) {
    const pt = stroke[i]
    if (pt.x < minX) minX = pt.x
    if (pt.x > maxX) maxX = pt.x
    if (pt.y < minY) minY = pt.y
    if (pt.y > maxY) maxY = pt.y
  }
  return { width: maxX - minX, height: maxY - minY }
}

/**
 * Computes the initial movement vector over the opening leg of a stroke
 * so characters that start horizontally then bend sharply (e.g. フ, ア, カ, て)
 * still accurately reflect their starting stroke direction.
 */
function getInitialStrokeVector(stroke: TraceStroke): { dx: number; dy: number } {
  if (stroke.length < 2) return { dx: 0, dy: 0 }
  const totalLen = measureStrokeLength(stroke)
  const targetLeg = Math.min(48, Math.max(18, totalLen * 0.42))
  let walked = 0
  for (let i = 1; i < stroke.length; i += 1) {
    walked += Math.hypot(stroke[i].x - stroke[i - 1].x, stroke[i].y - stroke[i - 1].y)
    if (walked >= targetLeg || i === stroke.length - 1) {
      return {
        dx: stroke[i].x - stroke[0].x,
        dy: stroke[i].y - stroke[0].y,
      }
    }
  }
  const last = stroke[stroke.length - 1]
  return { dx: last.x - stroke[0].x, dy: last.y - stroke[0].y }
}

export function doesStrokeMatchDirection(stroke: TraceStroke, dir: KanaStrokeDir): boolean {
  const pathLen = measureStrokeLength(stroke)
  const { width: bboxW, height: bboxH } = measureStrokeBounds(stroke)
  const { dx, dy } = getInitialStrokeVector(stroke)

  switch (dir) {
    case 'right':
      return dx > 6 && dx > Math.abs(dy) * 0.42
    case 'down':
      return dy > 6 && dy > Math.abs(dx) * 0.42
    case 'down-left':
      return dy > 4 && dx < 16
    case 'down-right':
      // Short dots (tenten/dakuten) need relaxed vertical/horizontal slop while rejecting reversed left/up pulls
      if (pathLen < 24) {
        return dy >= -3 && dx >= -4 && Math.hypot(dx, dy) >= 4
      }
      return dy > 4 && dx > -16
    case 'curve':
      return Math.max(bboxW, bboxH) >= 14 || pathLen >= 20
    case 'loop':
      // Small handakuten maru (゜) is ~14-22px; full loop strokes are larger, whereas a straight stick fails 2D span
      if (pathLen < 32) {
        return bboxW >= 6 && bboxH >= 6 && pathLen >= 16
      }
      return bboxW >= 10 && bboxH >= 10 && pathLen >= 24
  }
}

export function validateSingleStrokeAgainstGuide(
  stroke: TraceStroke,
  guidePoint: KanaStrokePoint,
  strokeIndex: number,
  canvasSize = DEFAULT_CANVAS_SIZE
): TraceValidationResult {
  if (stroke.length === 0 || measureStrokeLength(stroke) < MIN_CAPTURED_STROKE_PX) {
    return {
      isValid: false,
      reason: 'stroke_too_short',
      failedStrokeIndex: strokeIndex,
      message: `Goresan ke-${strokeIndex + 1} terlalu pendek — tarik garis mengikuti panduan.`,
    }
  }

  const start = stroke[0]
  const startPctX = (start.x / canvasSize) * 100
  const startPctY = (start.y / canvasSize) * 100
  const distPct = Math.hypot(startPctX - guidePoint.x, startPctY - guidePoint.y)

  if (distPct > START_DISTANCE_TOLERANCE_PCT) {
    return {
      isValid: false,
      reason: 'wrong_stroke_start',
      failedStrokeIndex: strokeIndex,
      message: `Mulai goresan ke-${strokeIndex + 1} terlalu jauh dari titik angka ${strokeIndex + 1}.`,
    }
  }

  if (!doesStrokeMatchDirection(stroke, guidePoint.dir)) {
    return {
      isValid: false,
      reason: 'wrong_stroke_direction',
      failedStrokeIndex: strokeIndex,
      message: `Arah goresan ke-${strokeIndex + 1} seharusnya ${DIR_LABELS_ID[guidePoint.dir]}.`,
    }
  }

  return { isValid: true, message: 'Goresan sesuai.' }
}

/**
 * Evaluates user stroke ink against a target glyph mask by downsampling both 210x210 images
 * onto a 70x70 grid and checking dilated precision & coverage in <1 ms.
 */
export function evaluateInkAgainstGlyphMask(
  userRgba: Uint8ClampedArray,
  glyphRgba: Uint8ClampedArray,
  canvasSize = DEFAULT_CANVAS_SIZE
): GlyphMaskEvaluation {
  const grid = Math.floor(canvasSize / MASK_GRID_STEP)
  const totalCells = grid * grid
  const userMask = new Uint8Array(totalCells)
  const glyphMask = new Uint8Array(totalCells)

  let userInkCells = 0
  let glyphCells = 0

  for (let gy = 0; gy < grid; gy += 1) {
    const startY = gy * MASK_GRID_STEP
    for (let gx = 0; gx < grid; gx += 1) {
      const startX = gx * MASK_GRID_STEP
      let hasUser = false
      let hasGlyph = false
      for (let dy = 0; dy < MASK_GRID_STEP; dy += 1) {
        const rowOffset = (startY + dy) * canvasSize
        for (let dx = 0; dx < MASK_GRID_STEP; dx += 1) {
          const alphaIdx = (rowOffset + startX + dx) * 4 + 3
          if (userRgba[alphaIdx] > 24) hasUser = true
          if (glyphRgba[alphaIdx] > 24) hasGlyph = true
        }
      }
      const cell = gy * grid + gx
      if (hasUser) {
        userMask[cell] = 1
        userInkCells += 1
      }
      if (hasGlyph) {
        glyphMask[cell] = 1
        glyphCells += 1
      }
    }
  }

  if (userInkCells === 0 || glyphCells === 0) {
    return { userInkCells, glyphCells, precision: 0, coverage: 0 }
  }

  // Radius in downsampled cells (~18px tolerance corridor around reference stroke/glyph)
  const radius = 6
  const hasNeighbor = (source: Uint8Array, cx: number, cy: number): boolean => {
    const minY = Math.max(0, cy - radius)
    const maxY = Math.min(grid - 1, cy + radius)
    const minX = Math.max(0, cx - radius)
    const maxX = Math.min(grid - 1, cx + radius)
    const rSq = radius * radius
    for (let y = minY; y <= maxY; y += 1) {
      const dy = y - cy
      for (let x = minX; x <= maxX; x += 1) {
        if (source[y * grid + x] === 1 && (x - cx) * (x - cx) + dy * dy <= rSq) {
          return true
        }
      }
    }
    return false
  }

  let onTargetUserCells = 0
  let coveredGlyphCells = 0

  for (let y = 0; y < grid; y += 1) {
    for (let x = 0; x < grid; x += 1) {
      const cell = y * grid + x
      if (userMask[cell] === 1 && hasNeighbor(glyphMask, x, y)) {
        onTargetUserCells += 1
      }
      if (glyphMask[cell] === 1 && hasNeighbor(userMask, x, y)) {
        coveredGlyphCells += 1
      }
    }
  }

  return {
    userInkCells,
    glyphCells,
    precision: onTargetUserCells / userInkCells,
    coverage: coveredGlyphCells / glyphCells,
  }
}

export function validateKanaTrace({
  strokes,
  expectedStrokeCount,
  guidePoints,
  canvasSize = DEFAULT_CANVAS_SIZE,
  maskEval,
}: TraceValidationInput): TraceValidationResult {
  if (strokes.length === 0) {
    return {
      isValid: false,
      reason: 'empty',
      message: 'Tulis huruf di kanvas mengikuti urutan angka terlebih dahulu.',
    }
  }

  if (strokes.length < expectedStrokeCount) {
    return {
      isValid: false,
      reason: 'too_few_strokes',
      message: `Baru ${strokes.length} dari ${expectedStrokeCount} goresan. Lengkapi semua goresan sesuai urutan!`,
    }
  }

  if (strokes.length > expectedStrokeCount) {
    return {
      isValid: false,
      reason: 'too_many_strokes',
      message: `Jumlah goresan berlebih (${strokes.length} dari ${expectedStrokeCount}). Klik Urungkan atau Hapus lalu tulis ulang.`,
    }
  }

  // When 1-to-1 per-stroke points exist (all 92 base kana, dakuten, handakuten, core kanji), enforce exact order & direction
  if (guidePoints.length > 0 && guidePoints.length === expectedStrokeCount) {
    for (let i = 0; i < expectedStrokeCount; i += 1) {
      const strokeCheck = validateSingleStrokeAgainstGuide(
        strokes[i],
        guidePoints[i],
        i,
        canvasSize
      )
      if (!strokeCheck.isValid) {
        return strokeCheck
      }
    }
  } else if (guidePoints.length > 0) {
    // Partial guide anchor fallback (compound Kanji / Yoon): verify opening stroke anchor & direction
    const firstCheck = validateSingleStrokeAgainstGuide(strokes[0], guidePoints[0], 0, canvasSize)
    if (!firstCheck.isValid) {
      return firstCheck
    }
  }

  if (maskEval && maskEval.glyphCells > 0) {
    if (maskEval.precision < MIN_ON_TARGET_PRECISION) {
      return {
        isValid: false,
        reason: 'off_target',
        message: 'Posisi goresan melenceng dari huruf panduan. Ikuti bayangan huruf di kanvas.',
      }
    }
    if (maskEval.coverage < MIN_GLYPH_COVERAGE) {
      return {
        isValid: false,
        reason: 'incomplete_shape',
        message: 'Bentuk huruf belum lengkap — pastikan seluruh bagian huruf sudah ditulis.',
      }
    }
  }

  return {
    isValid: true,
    message: 'Goresan dan urutan sudah sesuai!',
  }
}

/**
 * Computes a 0-100 calligraphy accuracy score combining stroke precision and glyph coverage.
 */
export function computeTraceScore(maskEval?: GlyphMaskEvaluation): number {
  if (!maskEval || maskEval.glyphCells === 0) {
    return 88
  }
  const weighted = (maskEval.precision * 0.55 + maskEval.coverage * 0.45) * 100
  return Math.max(0, Math.min(100, Math.round(weighted)))
}

/**
 * Returns encouraging Indonesian feedback tailored to a calligraphy trace accuracy score.
 */
export function getTracePraiseLabel(score: number): { badge: string; note: string } {
  if (score >= 90) {
    return {
      badge: 'Kaligrafi Sempurna',
      note: 'Bentuk dan presisi goresanmu sangat rapi!',
    }
  }
  if (score >= 78) {
    return {
      badge: 'Tulisan Bagus!',
      note: 'Proporsi karakter sudah tepat dan seimbang.',
    }
  }
  return {
    badge: 'Tersimpan Rapi!',
    note: 'Teruskan latihan agar tarikan makin mantap.',
  }
}
