import { useState, useEffect } from 'react'
import { useAuthStore } from '@/features/auth/store/authStore'
import { lines, phrase, lineIndex, type Moment } from './dialogue'
import './bubble.css'

const fallback = new Map<string, number>()
type Props = {
  moment: Moment
  locale: string
  compact?: boolean
  preview?: boolean
  detail?: string
  announce?: boolean
}

export function MeraBubble(props: Props) {
  const id = useAuthStore((s) => s.user?.id) ?? 'guest'
  const key = `mera:v2:${props.preview ? 'preview' : id}:${props.locale}:${props.moment}`
  return <Line key={key} {...props} storageKey={key} />
}

function Line({ moment, locale, compact, preview, storageKey, detail, announce = true }: Props & { storageKey: string }) {
  const options = lines[moment]
  const [index] = useState(() => {
    let last = fallback.get(storageKey) ?? -1
    try {
      if (!preview) last = Number(localStorage.getItem(storageKey) ?? last)
    } catch {
      /* Use in-memory history when storage is blocked. */
    }
    return lineIndex(last, options.length)
  })
  useEffect(() => {
    fallback.set(storageKey, index)
    try {
      if (!preview) localStorage.setItem(storageKey, String(index))
    } catch {
      /* In-memory only. */
    }
  }, [index, storageKey, preview])
  const intro = compact ? '' : phrase(moment, locale)
  return (
    <span
      className={compact ? 'mera-bubble compact' : 'mera-bubble'}
      data-moment={moment}
      role={announce ? 'status' : undefined}
    >
      <span className="sr-only">Mera. </span>
      {intro && <strong lang={locale}>{intro} </strong>}
      {options[index]}
      {detail && <span className="mt-1.5 block">{detail}</span>}
    </span>
  )
}
