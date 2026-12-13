import type { CSSProperties } from 'react'
import { Compass, Crown, Flame, Star, Trophy } from '@phosphor-icons/react'
import { UserAvatar } from '@/shared/components/layout/left-sidebar/UserAvatar'
import type { LeaderboardEntry } from '@/features/leaderboard/types/leaderboard'
import { LeaderboardGemIcon } from './LeaderboardDivisionEmblem'

export interface LeaderboardEntryRowProps {
  entry: LeaderboardEntry
  compact?: boolean
  index?: number
}

export const LeaderboardEntryRow = ({
  entry,
  compact = false,
  index = 0,
}: LeaderboardEntryRowProps) => {
  const isTop3 = entry.rank >= 1 && entry.rank <= 3
  const isTop3PrizeEligible = isTop3 && entry.weekly_xp > 0
  const isUser = entry.is_current_user

  const rowStyle = {
    '--lb-row-delay': `${Math.min(index * 35, 350)}ms`,
  } as CSSProperties

  return (
    <div
      style={rowStyle}
      className={`lb-row-enter flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 sm:gap-3 rounded-2xl border-2 transition-all ${
        compact ? 'p-3 sm:p-3.5' : 'p-3.5 sm:p-4'
      } ${
        isUser
          ? 'bg-blue-50/90 border-blue-500 shadow-sm ring-2 ring-blue-500/20'
          : isTop3
          ? 'bg-white border-emerald-200/90 shadow-2xs hover:border-emerald-300'
          : 'bg-white border-slate-200/80 shadow-2xs hover:border-slate-300'
      }`}
    >
      {/* Left: Rank Badge + User Avatar + User Info (2-tier responsive on phones so full name shows) */}
      <div className={`flex items-start sm:items-center min-w-0 flex-1 ${compact ? 'gap-2.5' : 'gap-2.5 sm:gap-3.5'}`}>
        <div
          className={`rounded-xl flex items-center justify-center font-brand font-black shrink-0 ${
            compact ? 'w-7 h-7 sm:w-8 sm:h-8 text-xs' : 'w-8 h-8 sm:w-9 sm:h-9 text-xs sm:text-sm'
          } ${
            entry.rank === 1
              ? 'bg-amber-400 text-amber-950 shadow-xs'
              : entry.rank === 2
              ? 'bg-slate-300 text-slate-900 shadow-xs'
              : entry.rank === 3
              ? 'bg-amber-700 text-amber-100 shadow-xs'
              : 'bg-slate-100 text-slate-600'
          }`}
        >
          {entry.rank === 1 ? (
            <Crown weight="fill" className={`${compact ? 'w-4 h-4' : 'w-5 h-5'} text-amber-950`} />
          ) : (
            `#${entry.rank}`
          )}
        </div>

        <UserAvatar
          user={{
            name: entry.name,
            username: entry.username,
            avatar_url: entry.avatar_url,
            active_frame_id: entry.active_frame_id,
          }}
          size="sm"
          className="shrink-0"
        />

        <div className="min-w-0 flex-1 space-y-1">
          <div className="flex items-center justify-between gap-2 min-w-0">
            <div className="flex items-center gap-1.5 min-w-0">
              <span
                className={`font-brand font-black text-xs sm:text-sm truncate ${
                  isUser ? 'text-blue-900' : 'text-slate-900'
                }`}
              >
                {entry.name}
              </span>
              {isUser && (
                <span className="bg-blue-600 text-white text-[9px] font-brand font-black px-1.5 py-0.5 rounded-md shrink-0">
                  KAMU
                </span>
              )}
              {isTop3PrizeEligible && (
                <span className="bg-emerald-100 text-emerald-800 text-[9px] font-brand font-bold px-2 py-0.5 rounded-md hidden sm:inline-flex items-center gap-1 shrink-0">
                  <Trophy weight="fill" className="w-3 h-3 text-emerald-600" />
                  <span>Top 3 Hadiah Gems</span>
                </span>
              )}
            </div>

            {/* Mobile Score inline on Row 1 so full display name breathes cleanly */}
            <div className="sm:hidden flex items-center gap-1 font-brand font-black text-xs text-slate-900 tabular-nums shrink-0 whitespace-nowrap">
              <Star weight="fill" className="w-3.5 h-3.5 text-amber-400 shrink-0" />
              <span>{entry.weekly_xp.toLocaleString('id-ID')}</span>
              <span className="text-[10px] font-mono text-slate-500">XP</span>
            </div>
          </div>

          {entry.active_title_id === 'title-polyglot' && (
            <div className="flex items-center">
              <span className="inline-flex items-center gap-1 rounded-full bg-amber-100/90 border border-amber-300/90 text-amber-900 text-[9px] font-brand font-black px-2 py-0.5">
                <Compass weight="fill" className="w-2.5 h-2.5 text-amber-600 shrink-0" />
                <span>Penjelajah Bahasa</span>
              </span>
            </div>
          )}

          <div className="flex items-center justify-between gap-2 flex-wrap">
            <div className="flex items-center gap-1.5 text-[10px] text-slate-500 font-mono font-bold whitespace-nowrap">
              <span>Lv. {entry.current_level}</span>
              <span>•</span>
              <span className="inline-flex items-center gap-0.5 text-amber-700">
                <Flame weight="fill" className={`${compact ? 'w-3 h-3' : 'w-3.5 h-3.5'} text-amber-500 shrink-0`} />
                <span>{compact ? `${entry.streak}h streak` : `${entry.streak} hari streak`}</span>
              </span>
            </div>

            {isTop3PrizeEligible ? (
              <span className="sm:hidden text-[10px] font-mono font-bold rounded-md bg-sky-50 text-sky-900 border border-sky-200 inline-flex items-center gap-1 px-1.5 py-0.5 whitespace-nowrap">
                <LeaderboardGemIcon className="w-3 h-3" />
                <span>+{entry.rank === 1 ? '100' : entry.rank === 2 ? '50' : '25'}{!compact ? ' Gems' : ''}</span>
              </span>
            ) : isTop3 ? (
              <span className="sm:hidden text-[10px] font-brand font-bold rounded-md bg-slate-100 text-slate-500 border border-slate-200 inline-flex items-center px-1.5 py-0.5 whitespace-nowrap">
                <span>Minimal 1 XP</span>
              </span>
            ) : null}
          </div>
        </div>
      </div>

      {/* Desktop Right: Weekly XP Score & Reward Badge */}
      <div className="hidden sm:flex text-right shrink-0 flex-col items-end gap-1">
        <div className="flex items-baseline justify-end gap-1.5">
          <div
            className={`flex items-center justify-end font-brand font-black text-slate-900 tabular-nums ${
              compact ? 'gap-1 text-sm' : 'gap-1 text-sm sm:text-base'
            }`}
          >
            <Star weight="fill" className={`${compact ? 'w-3.5 h-3.5' : 'w-4 h-4'} text-amber-400`} />
            <span>{entry.weekly_xp.toLocaleString('id-ID')}</span>
            <span className="text-[10px] font-mono text-slate-500">XP</span>
          </div>
          <span className="text-[10px] font-semibold text-slate-500">Minggu ini</span>
        </div>
        {isTop3PrizeEligible ? (
          <span
            className={`text-[10px] font-mono font-bold rounded-md bg-sky-50 text-sky-900 border border-sky-200 inline-flex items-center gap-1 ${
              compact ? 'px-1.5 py-0.5' : 'px-2 py-0.5'
            }`}
          >
            <LeaderboardGemIcon className="w-3 h-3" />
            <span>+{entry.rank === 1 ? '100' : entry.rank === 2 ? '50' : '25'}{!compact ? ' Gems' : ''}</span>
          </span>
        ) : isTop3 ? (
          <span
            className={`text-[10px] font-brand font-bold rounded-md bg-slate-100 text-slate-500 border border-slate-200 inline-flex items-center ${
              compact ? 'px-1.5 py-0.5' : 'px-2 py-0.5'
            }`}
          >
            <span>Minimal 1 XP</span>
          </span>
        ) : null}
      </div>
    </div>
  )
}
