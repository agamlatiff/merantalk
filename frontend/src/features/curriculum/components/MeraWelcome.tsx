import { useEffect, useState } from 'react'
import { useAuthStore } from '@/features/auth/store/authStore'
import { Mera } from '@/shared/components/ui/Mera'

export function MeraWelcome() {
  const user = useAuthStore((s) => s.user)
  const [dismissed, setDismissed] = useState(false)
  const last = Date.parse(user?.last_active_at ?? '')
  const [now] = useState(Date.now)
  const key = `mera-return:${user?.id}:${last}`
  const [seen] = useState(() => {
    try {
      return sessionStorage.getItem(key) === '1'
    } catch {
      return false
    }
  })
  const returning = !!user && now - last >= 3 * 86400000
  useEffect(() => {
    if (!returning) return
    try {
      sessionStorage.setItem(key, '1')
    } catch {
      /* Optional in private browsing. */
    }
  }, [returning, key])
  if (!returning || seen || dismissed) return null
  return (
    <aside className="flex items-center gap-3 rounded-2xl border border-blue-200 bg-blue-50 p-3">
      <Mera pose="shy" className="size-14" />
      <p className="flex-1 text-sm font-semibold text-blue-900">
        Aku kangen belajar bareng kamu! Yuk, lanjut satu pelajaran dulu.
      </p>
      <button
        type="button"
        className="size-11 text-xl"
        aria-label="Tutup sapaan Mera"
        onClick={() => setDismissed(true)}
      >
        ×
      </button>
    </aside>
  )
}
