import { Link } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import { ArrowRight, Crown, FirstAidKit } from '@phosphor-icons/react'
import { useAuthStore } from '@/features/auth/store/authStore'
import { exerciseService } from '@/features/exercise/services/exerciseService'
import { getMistakeBankQueryKey } from '@/shared/constants/queryKeys'

interface MistakeClinicCardProps {
  languageId: string
  languageName: string
  isGuest: boolean
  isViewingInactiveTrack: boolean
}

const PILLAR_LABELS_ID: Record<string, string> = {
  reading: 'Membaca',
  listening: 'Menyimak',
  writing: 'Menulis',
  speaking: 'Berbicara',
}

/**
 * Surfaces unresolved curriculum exercise failures on CurriculumPage with a 1-click jump to /mistakes.
 */
export const MistakeClinicCard = ({
  languageId,
  languageName,
  isGuest,
  isViewingInactiveTrack,
}: MistakeClinicCardProps) => {
  const userId = useAuthStore((s) => s.user?.id ?? 'anonymous')
  const enabled = !isGuest && !isViewingInactiveTrack && Boolean(languageId)

  const { data } = useQuery({
    queryKey: getMistakeBankQueryKey(userId, languageId, 'all'),
    queryFn: ({ signal }) => exerciseService.getMistakeBank({ languageId, limit: 5 }, { signal }),
    enabled,
    staleTime: 1000 * 60,
    retry: false,
  })

  if (!enabled || !data || data.total_active <= 0) {
    return null
  }

  return (
    <section
      aria-label={`Klinik Kesalahan ${languageName}`}
      className="rounded-2xl border border-rose-200/90 bg-white px-4 py-2.5 flex flex-wrap items-center justify-between gap-3"
    >
      <div className="flex items-center gap-3 min-w-0">
        <div className="w-8 h-8 rounded-xl bg-rose-50 border border-rose-200 text-rose-600 flex items-center justify-center shrink-0">
          <FirstAidKit weight="fill" className="w-4 h-4" />
        </div>
        <div className="min-w-0 flex flex-wrap items-center gap-x-2 gap-y-1">
          <p className="font-brand font-bold text-xs sm:text-sm text-slate-900">
            Klinik Kesalahan · {data.total_active} soal
          </p>
          {data.is_pro ? (
            <span className="inline-flex items-center gap-1 text-[11px] font-brand font-bold text-amber-700">
              <Crown weight="fill" className="w-3 h-3" />
              <span>Tanpa Batas</span>
            </span>
          ) : (
            <span className="text-[11px] font-medium text-slate-500 tabular-nums">
              · Sisa {data.remaining_today ?? 0}/{data.daily_limit ?? 3} hari ini
            </span>
          )}
          <span className="hidden md:inline text-slate-300" aria-hidden="true">
            ·
          </span>
          <span className="hidden md:inline text-[11px] font-medium text-slate-500 tabular-nums">
            {data.pillar_breakdown
              .slice(0, 4)
              .map((item) => `${PILLAR_LABELS_ID[item.pillar] ?? item.pillar} ${item.count}`)
              .join(' · ')}
          </span>
        </div>
      </div>

      <Link
        to="/mistakes"
        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-rose-50 hover:bg-rose-100 border border-rose-200 text-xs font-brand font-bold text-rose-700 transition-colors shrink-0"
      >
        <span>Latih Kelemahan</span>
        <ArrowRight weight="bold" className="w-3.5 h-3.5" />
      </Link>
    </section>
  )
}
