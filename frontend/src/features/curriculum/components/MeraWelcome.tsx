import { useEffect, useState } from 'react'
import { useAuthStore } from '@/features/auth/store/authStore'
import { Mera } from '@/shared/components/ui/Mera'
import { MeraBubble } from '@/shared/mera/MeraBubble'
import { eventPoses, greeting, phrase } from '@/shared/mera/dialogue'
import { resolveSpeechLocale } from '@/shared/utils/speechLocale'

export function MeraWelcome({ code }: { code: string }) {
  const user = useAuthStore((s) => s.user)
  const [now] = useState(() => new Date())
  if (!user || user.has_seen_roadmap_tour === false || !code) return null
  const returning = now.getTime() - Date.parse(user.last_active_at ?? '') >= 3 * 86400000
  const moment = greeting(now.getHours(), returning)
  const stamp = `mera:greet:${user.id}`
  const visit = now.toDateString()
  return (
    <Greeting
      key={stamp}
      stamp={stamp}
      visit={visit}
      moment={moment}
      locale={resolveSpeechLocale(code)}
    />
  )
}

function Greeting({
  stamp,
  visit,
  moment,
  locale,
}: {
  stamp: string
  visit: string
  moment: ReturnType<typeof greeting>
  locale: string
}) {
  const [hidden, hide] = useState(() => {
    try {
      return localStorage.getItem(stamp) === visit
    } catch {
      return false
    }
  })
  useEffect(() => {
    try {
      localStorage.setItem(stamp, visit)
    } catch {
      /* Storage is optional. */
    }
  }, [stamp, visit])
  if (hidden) return null
  const pose = eventPoses[moment]
  return (
    <aside className="flex items-center gap-3 rounded-2xl bg-blue-50 p-3">
      <Mera
        pose={pose}
        keepSmile
        className="size-14"
        voice={moment !== 'night'}
        locale={locale}
        phrase={phrase(moment, locale)}
      />
      <MeraBubble moment={moment} locale={locale} />
      <button
        type="button"
        className="ml-auto size-11 shrink-0 text-xl"
        aria-label="Tutup sapaan Mera"
        onClick={() => hide(true)}
      >
        ×
      </button>
    </aside>
  )
}
