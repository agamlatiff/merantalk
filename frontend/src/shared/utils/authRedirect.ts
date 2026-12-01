/**
 * Safe post-auth redirect utilities (AUTH-09).
 * Prevents open redirects and preserves destination paths across login, register,
 * Google OAuth redirects, and onboarding flows.
 */

export const PENDING_AUTH_REDIRECT_KEY = 'merantalk_pending_auth_redirect_v1'

const DEFAULT_AUTH_FALLBACK = '/curriculum'

const isDisallowedAuthRedirectPath = (path: string): boolean =>
  path.startsWith('/login') ||
  path.startsWith('/register') ||
  path.startsWith('/onboarding')

/**
 * Validates that a raw redirect path is a safe same-origin relative path.
 * Rejects protocol-relative URLs (`//...`), absolute external URLs, backslashes,
 * and auth/onboarding loop paths (`/login`, `/register`, `/onboarding`).
 */
export const resolveSafeRedirectPath = (
  raw: string | null | undefined,
  fallback: string = DEFAULT_AUTH_FALLBACK
): string => {
  if (typeof raw !== 'string') return fallback
  const trimmed = raw.trim()
  if (!trimmed) return fallback
  if (!trimmed.startsWith('/') || trimmed.startsWith('//') || trimmed.startsWith('/\\')) {
    return fallback
  }
  if (isDisallowedAuthRedirectPath(trimmed)) {
    return fallback
  }
  return trimmed
}

/**
 * Builds a `/login` or `/register` URL preserving a safe `?redirect=` target
 * along with any optional extra query parameters (e.g., `from=guest`, `registered=1`).
 */
export const buildAuthPathWithRedirect = (
  basePath: '/login' | '/register',
  targetPath?: string | null,
  extraParams?: Record<string, string>
): string => {
  const params = new URLSearchParams()

  if (extraParams) {
    for (const [key, value] of Object.entries(extraParams)) {
      if (value) {
        params.set(key, value)
      }
    }
  }

  const safeTarget = resolveSafeRedirectPath(targetPath, '')
  if (safeTarget && safeTarget !== '/') {
    params.set('redirect', safeTarget)
  }

  const query = params.toString()
  return query ? `${basePath}?${query}` : basePath
}

/**
 * Persists a safe redirect path in sessionStorage so it survives external OAuth
 * redirects (Google) and multi-step onboarding.
 */
export const savePendingAuthRedirect = (path: string | null | undefined): void => {
  if (typeof window === 'undefined') return
  try {
    if (path === null) {
      window.sessionStorage.removeItem(PENDING_AUTH_REDIRECT_KEY)
      return
    }
    const safePath = resolveSafeRedirectPath(path, '')
    if (safePath && safePath !== '/') {
      window.sessionStorage.setItem(PENDING_AUTH_REDIRECT_KEY, safePath)
    }
  } catch {
    // Ignore storage restrictions in private/restricted browser contexts
  }
}

/**
 * Reads and validates the pending post-auth redirect path from sessionStorage.
 */
export const readPendingAuthRedirect = (): string | null => {
  if (typeof window === 'undefined') return null
  try {
    const raw = window.sessionStorage.getItem(PENDING_AUTH_REDIRECT_KEY)
    const safePath = resolveSafeRedirectPath(raw, '')
    return safePath && safePath !== '/' ? safePath : null
  } catch {
    return null
  }
}

/**
 * Removes any pending post-auth redirect path from sessionStorage.
 */
export const clearPendingAuthRedirect = (): void => {
  if (typeof window === 'undefined') return
  try {
    window.sessionStorage.removeItem(PENDING_AUTH_REDIRECT_KEY)
  } catch {
    // Ignore storage restrictions
  }
}

/**
 * Resolves the effective post-auth redirect destination by checking the current
 * URL `?redirect=` query parameter first, then pending sessionStorage redirect,
 * and finally falling back to `fallback`.
 */
export const resolveAuthRedirectTarget = (
  search: string = '',
  fallback: string = DEFAULT_AUTH_FALLBACK
): string => {
  const fromQuery = new URLSearchParams(search).get('redirect')
  const safeFromQuery = resolveSafeRedirectPath(fromQuery, '')
  if (safeFromQuery && safeFromQuery !== '/') {
    return safeFromQuery
  }

  const fromStorage = readPendingAuthRedirect()
  if (fromStorage) {
    return fromStorage
  }

  return fallback
}
