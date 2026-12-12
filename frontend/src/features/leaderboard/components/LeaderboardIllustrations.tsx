import type { FC } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowRight } from '@phosphor-icons/react'
import { KodiCharacter } from '@/shared/components/ui/KodiCharacter'
import { Button3D } from '@/shared/components/ui/Button3D'
import { triggerHaptic } from '@/shared/utils/haptics'
import type { DivisionConfig, NextDivisionProgress } from '@/features/leaderboard/constants/divisions'
import type { LeagueDivision } from '@/features/leaderboard/types/leaderboard'

export const LeaderboardHeroScenery: FC<{ division: LeagueDivision }> = ({ division }) => {
  return (
    <svg
      viewBox="0 0 360 150"
      fill="none"
      aria-hidden="true"
      className="w-full h-full pointer-events-none select-none"
      preserveAspectRatio="xMaxYMax slice"
    >
      {division === 'bronze' && (
        <g opacity="0.52">
          {/* Universal rising championship podium bars + stars */}
          <rect x="210" y="96" width="32" height="54" rx="8" fill="#FDE68A" />
          <rect x="250" y="72" width="36" height="78" rx="8" fill="#FDBA74" />
          <rect x="294" y="106" width="32" height="44" rx="8" fill="#FED7AA" />
          <path d="M160 150C215 112 285 112 340 150H160Z" fill="#FEF3C7" opacity="0.65" />
          <circle cx="268" cy="48" r="14" fill="#F59E0B" opacity="0.32" />
          <path
            d="M268 38L271 45L278 48L271 51L268 58L265 51L258 48L265 45L268 38Z"
            fill="#D97706"
          />
        </g>
      )}

      {division === 'silver' && (
        <g opacity="0.5">
          {/* Dynamic orbital rings + geometric league pillars */}
          <circle cx="290" cy="140" r="64" stroke="#C7D2FE" strokeWidth="3" />
          <circle cx="290" cy="140" r="44" stroke="#93C5FD" strokeWidth="3" strokeDasharray="6 6" />
          <rect x="210" y="94" width="28" height="56" rx="8" fill="#E0E7FF" />
          <rect x="246" y="74" width="32" height="76" rx="8" fill="#C7D2FE" />
          <rect x="286" y="54" width="34" height="96" rx="8" fill="#A5B4FC" />
          <path
            d="M225 46L227 52L233 54L227 56L225 62L223 56L217 54L223 52L225 46Z"
            fill="#6366F1"
          />
        </g>
      )}

      {division === 'gold' && (
        <g opacity="0.56">
          {/* Sunburst crown arcs + rising victory columns */}
          <circle cx="290" cy="60" r="34" fill="#FDE047" opacity="0.4" />
          <circle cx="290" cy="60" r="20" fill="#FACC15" opacity="0.45" />
          <rect x="214" y="92" width="32" height="58" rx="8" fill="#FEF08A" />
          <rect x="254" y="64" width="36" height="86" rx="8" fill="#FDE047" />
          <rect x="298" y="82" width="32" height="68" rx="8" fill="#FBBF24" opacity="0.7" />
          <path
            d="M272 44L275 50L281 53L275 56L272 62L269 56L263 53L269 50L272 44Z"
            fill="#D97706"
          />
          <circle cx="228" cy="52" r="5" fill="#F59E0B" opacity="0.55" />
        </g>
      )}

      {division === 'diamond' && (
        <g opacity="0.62">
          {/* Aurora ribbons + crystalline peaks */}
          <path
            d="M140 60C200 22 280 86 355 34"
            stroke="#A5F3FC"
            strokeWidth="12"
            strokeLinecap="round"
            opacity="0.55"
          />
          <path
            d="M165 82C225 46 290 98 355 58"
            stroke="#DDD6FE"
            strokeWidth="8"
            strokeLinecap="round"
            opacity="0.6"
          />
          <path d="M195 150L265 62L335 150H195Z" fill="#67E8F9" />
          <path d="M242 89L265 62L288 89L276 96L265 88L254 96L242 89Z" fill="#FFFFFF" />
          <path d="M286 150L326 94L360 150H286Z" fill="#A5B4FC" />
          <path
            d="M214 34L217 41L224 44L217 47L214 54L211 47L204 44L211 41L214 34Z"
            fill="#FDE047"
          />
          <path
            d="M326 30L328 35L333 37L328 39L326 44L324 39L319 37L324 35L326 30Z"
            fill="#67E8F9"
          />
        </g>
      )}
    </svg>
  )
}

interface LeaderboardFewCompetitorsCardProps {
  divisionConfig: DivisionConfig
  competitorCount: number
  nextDivisionProgress?: NextDivisionProgress | null
}

export const LeaderboardFewCompetitorsCard: FC<LeaderboardFewCompetitorsCardProps> = ({
  divisionConfig,
  competitorCount,
  nextDivisionProgress,
}) => {
  const navigate = useNavigate()

  const headline =
    competitorCount === 1
      ? `Kamu Memimpin ${divisionConfig.name} Sendirian!`
      : `Baru ${competitorCount} Peserta di ${divisionConfig.name}`

  const detail =
    nextDivisionProgress && !nextDivisionProgress.isMaxDivision && nextDivisionProgress.nextDivisionName
      ? `Selesaikan pelajaran atau Flashcard hari ini untuk menambah ${nextDivisionProgress.remainingXP} XP lagi menuju ${nextDivisionProgress.nextDivisionName} sekaligus mengamankan bonus +100 Gems minggu ini.`
      : `Pertahankan posisi Top 3 sampai Minggu 23:59 WIB untuk mengamankan hadiah +100 Gems mingguan!`

  return (
    <div className="mt-3 rounded-2xl border-2 border-dashed border-blue-200/90 bg-gradient-to-r from-blue-50/70 via-white to-indigo-50/60 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
      <div className="flex items-center gap-3.5 min-w-0">
        <div className="shrink-0">
          <KodiCharacter emotion="onFire" size={68} />
        </div>
        <div className="min-w-0 space-y-1">
          <h4 className="font-brand font-black text-xs sm:text-sm text-slate-900">
            {headline}
          </h4>
          <p className="text-xs text-slate-600 font-medium leading-relaxed">
            {detail}
          </p>
        </div>
      </div>

      <Button3D
        type="button"
        variant="blue"
        size="sm"
        onClick={() => {
          triggerHaptic('tap')
          navigate('/curriculum')
        }}
        className="text-xs px-4 py-2.5 shrink-0 whitespace-nowrap"
      >
        <span className="inline-flex items-center gap-1.5">
          <span>Latihan Sekarang (+XP)</span>
          <ArrowRight weight="bold" className="w-3.5 h-3.5" />
        </span>
      </Button3D>
    </div>
  )
}
