import { useId, useMemo } from 'react'
import type { FC } from 'react'
import { ArrowRight, Check, LockSimple, Sparkle } from '@phosphor-icons/react'
import type { CurriculumUnitData, PathMapNode } from "@/features/curriculum/types/curriculum"
import {
  LOCKED_UNIT_BANNER_CLASSES,
  MAP_GEOMETRY,
  MAP_TRACK_TOKENS,
} from "@/features/curriculum/tokens/curriculumTokens"
import { StickerIcon, type StickerArtKind } from '@/shared/components/ui/StickerArt'
import { triggerHaptic } from '@/shared/utils/haptics'
import { assembleUnitNodes } from './curriculumMapLayout'
import { CurriculumPathNode } from './CurriculumPathNode'

export interface CurriculumMapUnitSectionProps {
  unit: CurriculumUnitData
  onNodeClick: (node: PathMapNode) => void
  onStartLesson?: (route: string) => void
}

const PROGRESS_RING_RADIUS = 17
const PROGRESS_RING_CIRCUMFERENCE = 2 * Math.PI * PROGRESS_RING_RADIUS

function resolveUnitBannerSticker(unit: CurriculumUnitData): StickerArtKind {
  const haystack = `${unit.title} ${unit.description}`.toLowerCase()

  if (
    unit.unitNumber === 0 ||
    /(hiragana|katakana|kana|aksara|alfabet|pinyin|hanzi|goresan|umlaut|huruf khusus)/.test(haystack)
  ) {
    return 'brush'
  }
  if (/(bunyi|suara|pelafalan|nada|fonetik|vokal|konsonan|listen|pronunciation)/.test(haystack)) {
    return 'headphones'
  }
  if (/(salam|sapaan|perkenalan|keluarga|teman|percakapan|dialog|hobi|cuaca)/.test(haystack)) {
    return 'speech'
  }
  if (/(makan|minum|kafe|restoran|pesan|belanja|harga|uang|toko|pasar|supermarket)/.test(haystack)) {
    return 'cafe-cup'
  }
  if (/(transportasi|kereta|stasiun|bandara|arah|jalan|lokasi|tiket|kota|wisata|hotel|travel)/.test(haystack)) {
    return 'train-ticket'
  }
  if (/(kerja|kantor|karier|bisnis|wawancara|rapat|proyek|profesi|pekerjaan)/.test(haystack)) {
    return 'briefcase'
  }
  if (/(kampus|kuliah|sekolah|ujian|akademik|seminar|belajar|kelas)/.test(haystack)) {
    return 'campus-cap'
  }
  if (/(waktu|jam|hari|tanggal|jadwal|kegiatan|rutinitas|kesehatan|dokter|janji)/.test(haystack)) {
    return 'clock'
  }
  if (/(sertifikat|goethe|jlpt|hsk|toefl|ielts|evaluasi|tinjauan|level)/.test(haystack)) {
    return 'certificate'
  }

  const fallbacks: StickerArtKind[] = ['book', 'sparkle-cards', 'lightbulb']
  return fallbacks[Math.abs(unit.unitNumber) % fallbacks.length]
}

/**
 * Presentational component rendering a single sequential curriculum unit in the Map View,
 * including its Game-Chapter Archway banner, SVG serpentine bezier tracks, and stepping stone nodes.
 */
export const CurriculumMapUnitSection: FC<CurriculumMapUnitSectionProps> = ({
  unit,
  onNodeClick,
  onStartLesson,
}) => {
  const rawPatternId = useId()
  const patternId = `unit-arch-${rawPatternId.replace(/[^a-zA-Z0-9_-]/g, '')}`

  const {
    allNodes,
    coords,
    totalHeight,
    svgPathString,
    isUnitCompleted,
    isUnitActive,
  } = useMemo(() => assembleUnitNodes(unit), [unit])

  const completedLessonsCount = unit.parts.filter((p) => p.status === 'completed').length
  const totalLessonsCount = unit.parts.length
  const unitProgressPercent =
    totalLessonsCount > 0 ? Math.round((completedLessonsCount / totalLessonsCount) * 100) : 0
  const progressDashOffset =
    PROGRESS_RING_CIRCUMFERENCE * (1 - Math.min(100, Math.max(0, unitProgressPercent)) / 100)

  const isUnitLocked = !isUnitCompleted && !isUnitActive
  const activeLessonPart =
    unit.parts.find((p) => p.status === 'active') ??
    (unit.bossQuest?.status === 'active' ? unit.bossQuest : undefined)

  const unitSticker = resolveUnitBannerSticker(unit)
  const bannerSurfaceClasses = isUnitLocked
    ? `${LOCKED_UNIT_BANNER_CLASSES.border} ${LOCKED_UNIT_BANNER_CLASSES.gradient} ${LOCKED_UNIT_BANNER_CLASSES.shadow} opacity-95`
    : `${unit.bannerBorder} ${unit.bannerGradient} ${unit.bannerShadow ?? 'shadow-[0_6px_0_0_rgba(15,23,42,0.16)]'}`

  const dashConfig = isUnitCompleted
    ? MAP_TRACK_TOKENS.dash.completed
    : isUnitActive
      ? MAP_TRACK_TOKENS.dash.active
      : MAP_TRACK_TOKENS.dash.locked

  return (
    <section id={`unit-section-${unit.unitNumber}`} className="space-y-4 scroll-mt-6">
      {/* ── UNIT BANNER HEADER — Game-Chapter Archway Card (sticky only md+ so phones keep Node 1 visible) ── */}
      <div
        className={`relative md:sticky md:top-3 z-20 w-full text-white rounded-[24px] px-4 py-4 sm:px-6 sm:py-5 overflow-hidden border transition-transform duration-200 hover:-translate-y-0.5 ${bannerSurfaceClasses}`}
      >
        {/* Top inner gloss & ambient radial depth */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/55 to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-12 bg-gradient-to-b from-white/12 to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-8 -top-10 w-44 h-44 rounded-full bg-white/12 blur-2xl"
        />

        {/* Subtle geometric lattice watermark (high readability on left, texture on right) */}
        <svg
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 w-full h-full opacity-[0.09] [mask-image:linear-gradient(105deg,transparent_25%,black_90%)]"
        >
          <defs>
            <pattern id={patternId} width="28" height="28" patternUnits="userSpaceOnUse">
              <circle cx="14" cy="14" r="10" fill="none" stroke="white" strokeWidth="1.2" />
              <circle cx="14" cy="14" r="2.2" fill="white" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill={`url(#${patternId})`} />
        </svg>

        <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-3.5 sm:gap-4">
          {/* Left + Center: Squircle Sticker Emblem + Unit Info */}
          <div className="flex items-start gap-3.5 sm:gap-4 min-w-0 flex-1">
            <div
              aria-hidden="true"
              className={`shrink-0 w-13 h-13 sm:w-14 sm:h-14 rounded-2xl border flex items-center justify-center backdrop-blur-xs shadow-[inset_0_1px_0_rgba(255,255,255,0.45)] ${
                isUnitLocked
                  ? 'bg-slate-900/25 border-white/15 opacity-80'
                  : 'bg-white/18 border-white/30'
              }`}
            >
              <StickerIcon
                kind={unitSticker}
                size={36}
                shadow={false}
                className={isUnitLocked ? 'grayscale-[25%] opacity-85' : undefined}
              />
            </div>

            <div className="space-y-1.5 min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-white/16 border border-white/25 font-brand font-black text-[11px] uppercase tracking-[0.08em] text-white">
                  Unit {unit.unitNumber}
                </span>
                <span
                  className={`inline-flex items-center gap-1 text-[10px] sm:text-[11px] font-brand font-bold uppercase tracking-[0.06em] px-2.5 py-0.5 rounded-full backdrop-blur-xs border ${
                    isUnitCompleted
                      ? 'bg-emerald-400/20 border-emerald-200/40 text-emerald-100'
                      : isUnitActive
                        ? 'bg-amber-400/20 border-amber-200/45 text-amber-100'
                        : 'bg-white/10 border-white/15 text-white/80'
                  }`}
                >
                  {isUnitCompleted ? (
                    <>
                      <Check weight="bold" className="w-3 h-3 text-emerald-200" />
                      <span>Selesai</span>
                    </>
                  ) : isUnitActive ? (
                    <>
                      <Sparkle weight="fill" className="w-3 h-3 text-amber-300" />
                      <span>Aktif</span>
                    </>
                  ) : (
                    <>
                      <LockSimple weight="bold" className="w-3 h-3 text-white/75" />
                      <span>Terkunci</span>
                    </>
                  )}
                </span>
              </div>
              <h2 className="text-base sm:text-[18px] font-brand font-black tracking-tight text-white leading-snug line-clamp-2 drop-shadow-[0_1px_1px_rgba(0,0,0,0.12)]">
                {unit.title}
              </h2>
              {unit.description && (
                <p className="text-xs sm:text-[13px] text-white/85 font-medium leading-relaxed line-clamp-2">
                  {unit.description}
                </p>
              )}
            </div>
          </div>

          {/* Right: SVG Circular Progress Ring + Lesson Count + Tactile Active CTA */}
          <div className="flex items-center justify-between sm:justify-end gap-3 shrink-0 pt-2.5 sm:pt-0 border-t border-white/15 sm:border-t-0">
            <div className="flex items-center gap-2.5">
              <div className="relative w-11 h-11 flex items-center justify-center shrink-0">
                <svg
                  width="44"
                  height="44"
                  viewBox="0 0 44 44"
                  aria-hidden="true"
                  className="-rotate-90"
                >
                  <circle
                    cx="22"
                    cy="22"
                    r={PROGRESS_RING_RADIUS}
                    fill="none"
                    stroke="rgba(255, 255, 255, 0.22)"
                    strokeWidth="4"
                  />
                  <circle
                    cx="22"
                    cy="22"
                    r={PROGRESS_RING_RADIUS}
                    fill="none"
                    stroke={isUnitCompleted ? '#86EFAC' : '#FCD34D'}
                    strokeWidth="4"
                    strokeLinecap="round"
                    strokeDasharray={PROGRESS_RING_CIRCUMFERENCE}
                    strokeDashoffset={progressDashOffset}
                    className="transition-[stroke-dashoffset] duration-300 ease-out"
                  />
                </svg>
                <span className="absolute inset-0 flex items-center justify-center text-[10px] font-brand font-black text-white tabular-nums">
                  {isUnitCompleted ? (
                    <Check weight="bold" className="w-4 h-4 text-emerald-200" />
                  ) : (
                    `${unitProgressPercent}%`
                  )}
                </span>
              </div>

              <div className="text-left leading-tight">
                <div className="text-xs sm:text-[13px] font-brand font-extrabold text-white tabular-nums">
                  {completedLessonsCount}/{totalLessonsCount}
                </div>
                <div className="text-[11px] font-medium text-white/80">
                  pelajaran
                </div>
              </div>
            </div>

            {isUnitActive && activeLessonPart && onStartLesson && (
              <button
                type="button"
                onClick={() => {
                  triggerHaptic('tap')
                  onStartLesson(activeLessonPart.route)
                }}
                className="inline-flex items-center gap-1.5 rounded-xl bg-white text-slate-900 hover:bg-amber-50 font-brand font-black text-xs sm:text-[13px] px-3.5 py-2 shadow-[0_3px_0_0_rgba(15,23,42,0.22)] active:translate-y-[2px] active:shadow-[0_1px_0_0_rgba(15,23,42,0.22)] transition-all duration-150 cursor-pointer shrink-0 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80"
              >
                <span>{completedLessonsCount > 0 ? 'Lanjut' : 'Mulai'}</span>
                <ArrowRight weight="bold" className="w-3.5 h-3.5 text-slate-800" />
              </button>
            )}
          </div>
        </div>
      </div>

      {/* ── SERPENTINE SNAKE PATH ── */}
      {allNodes.length === 0 ? (
        <div className="max-w-2xl mx-auto py-8 text-center text-xs font-medium text-slate-500">
          Belum ada pelajaran di unit ini.
        </div>
      ) : (
        <div className="relative py-6 sm:py-8 overflow-visible">
          <div
            className="relative w-full max-w-2xl mx-auto overflow-visible"
            style={{ height: `${totalHeight}px` }}
          >
            {/* ── CONTINUOUS SERPENTINE SVG TRACK ── */}
            <svg
              className="absolute inset-0 w-full h-full pointer-events-none"
              viewBox={`0 0 ${MAP_GEOMETRY.viewboxWidth} ${totalHeight}`}
              preserveAspectRatio="none"
              fill="none"
            >
              {isUnitActive && (
                <path
                  d={svgPathString}
                  stroke={MAP_TRACK_TOKENS.glow.stroke}
                  strokeWidth={MAP_TRACK_TOKENS.glow.strokeWidth}
                  strokeLinecap="round"
                  opacity={MAP_TRACK_TOKENS.glow.opacity}
                />
              )}

              <path
                d={svgPathString}
                stroke={MAP_TRACK_TOKENS.base.stroke}
                strokeWidth={MAP_TRACK_TOKENS.base.strokeWidth}
                strokeLinecap="round"
              />

              <path
                d={svgPathString}
                stroke={dashConfig.stroke}
                strokeWidth={MAP_TRACK_TOKENS.dash.strokeWidth}
                strokeDasharray={MAP_TRACK_TOKENS.dash.dashArray}
                strokeLinecap="round"
                opacity={dashConfig.opacity}
              />
            </svg>

            {/* ── STEPPING STONE NODES ── */}
            {allNodes.map((node, nIdx) => (
              <CurriculumPathNode
                key={node.id}
                node={node}
                coord={coords[nIdx]}
                onClick={onNodeClick}
                onStartLesson={onStartLesson}
              />
            ))}
          </div>
        </div>
      )}
    </section>
  )
}

