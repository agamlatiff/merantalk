/**
 * Pure countdown & score history formatting helpers for Timed Readiness Exams.
 */

export type ExamTimerUrgency = 'normal' | 'warning' | 'critical' | 'expired'

export const computeServerClockOffsetMs = (
  serverNowIso?: string | null,
  clientNowMs: number = Date.now()
): number => {
  if (!serverNowIso) return 0
  const parsed = Date.parse(serverNowIso)
  if (!Number.isFinite(parsed)) return 0
  return parsed - clientNowMs
}

export const computeRemainingExamSeconds = (
  expiresAtIso?: string | null,
  clockOffsetMs: number = 0,
  clientNowMs: number = Date.now()
): number => {
  if (!expiresAtIso) return 0
  const expiresMs = Date.parse(expiresAtIso)
  if (!Number.isFinite(expiresMs)) return 0
  const adjustedServerNowMs = clientNowMs + clockOffsetMs
  return Math.max(0, Math.floor((expiresMs - adjustedServerNowMs) / 1000))
}

export const formatExamCountdown = (totalSeconds: number): string => {
  const safe = Math.max(0, Math.floor(totalSeconds))
  const hours = Math.floor(safe / 3600)
  const mins = Math.floor((safe % 3600) / 60)
  const secs = safe % 60
  if (hours > 0) {
    return `${String(hours).padStart(2, '0')}:${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`
  }
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`
}

export const formatExamElapsedDuration = (totalSeconds: number): string => {
  const safe = Math.max(0, Math.round(totalSeconds))
  if (safe < 60) {
    return `${safe} dtk`
  }
  const mins = Math.floor(safe / 60)
  const secs = safe % 60
  return secs > 0 ? `${mins}m ${secs}d` : `${mins} mnt`
}

export const getExamUrgencyState = (remainingSeconds: number): ExamTimerUrgency => {
  if (remainingSeconds <= 0) return 'expired'
  if (remainingSeconds <= 60) return 'critical'
  if (remainingSeconds <= 120) return 'warning'
  return 'normal'
}

export const getExamSkillPillarLabel = (pillar?: string | null): string => {
  switch ((pillar ?? '').trim().toLowerCase()) {
    case 'listening':
      return 'Mendengar'
    case 'writing':
      return 'Menulis'
    case 'speaking':
      return 'Berbicara'
    default:
      return 'Membaca'
  }
}
