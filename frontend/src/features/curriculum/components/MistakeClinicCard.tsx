import { Link } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import { ArrowRight, Crown, FirstAidKit } from '@phosphor-icons/react'
import { useAuthStore } from '@/features/auth/store/authStore'
import { exerciseService } from '@/features/exercise/services/exerciseService'
import { getMistakeBankQueryKey } from '@/shared/constants/queryKeys'
import { BUTTON_3D_TOKENS } from '@/shared/tokens/elevationTokens'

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
      className="rounded-2xl border-2 border-rose-200/85 bg-gradient-to-r from-rose-50/75 via-white to-amber-50/40 px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-[0_3px_0_0_#FFE4E6]"
    >
      <div className="flex items-start sm:items-center gap-3 min-w-0">
        <div className="w-9 h-9 rounded-xl bg-rose-100 border border-rose-200 text-rose-600 flex items-center justify-center shrink-0">
          <FirstAidKit weight="fill" className="w-5 h-5" />
        </div>
        <div className="min-w-0 space-y-1">
          <div className="flex items-center flex-wrap gap-2">
            <p className="font-brand font-black text-xs sm:text-sm text-slate-900">
              Klinik Kesalahan · {data.total_active} Soal Perlu Dilatih
            </p>
            {data.is_pro ? (
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-amber-100 text-amber-800 border border-amber-200 text-[10px] font-brand font-black">
                <Crown weight="fill" className="w-3 h-3" />
                <span>Tanpa Batas</span>
              </span>
            ) : (
              <span className="inline-flex items-center px-2 py-0.5 rounded-full bg-slate-100 text-slate-700 border border-slate-200 text-[10px] font-brand font-bold tabular-nums">
                Gratis: sisa {data.remaining_today ?? 0}/{data.daily_limit ?? 3} hari ini
              </span>
            )}
          </div>

          <div className="flex items-center flex-wrap gap-1.5">
            {data.pillar_breakdown.slice(0, 4).map((item) => (
              <span
                key={item.pillar}
                className="text-[11px] font-semibold text-slate-600 bg-white/90 border border-slate-200/80 px-2 py-0.5 rounded-lg tabular-nums"
              >
                {PILLAR_LABELS_ID[item.pillar] ?? item.pillar}: {item.count}
              </span>
            ))}
          </div>
        </div>
      </div>

      <Link
        to="/mistakes"
        className={`${BUTTON_3D_TOKENS.base} ${BUTTON_3D_TOKENS.variants.rose} ${BUTTON_3D_TOKENS.sizes.xs} text-xs px-3.5 py-2 shrink-0`}
      >
        <span>Latih Kelemahan</span>
        <ArrowRight weight="bold" className="w-3.5 h-3.5" />
      </Link>
    </section>
  )
}
