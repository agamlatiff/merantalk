import { useEffect } from 'react'
import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { useAuthStore } from "@/features/auth/store/authStore"
import { resolvePostAuthPath } from '@/features/auth/hooks/authHelpers'
import {
  buildAuthPathWithRedirect,
  clearPendingAuthRedirect,
  resolveAuthRedirectTarget,
} from '@/features/auth/utils/redirect'

// HomeRoute allows both guests and authenticated learners to visit the public landing page freely
export const HomeRoute = () => {
  return <Outlet />
}

// PreviewableRoute allows both unauthenticated trial guests and fully onboarded learners,
// while ensuring logged-in users who haven't finished onboarding complete /onboarding first.
export const PreviewableRoute = () => {
  const location = useLocation()
  const isAuthenticated = useAuthStore((state) =>
    Boolean(state.isAuthenticated && (state.refreshToken || state.accessToken) && state.user)
  )
  const user = useAuthStore((state) => state.user)

  if (isAuthenticated && user && !user.is_onboarded) {
    const currentPath = `${location.pathname}${location.search}`
    return <Navigate to={resolvePostAuthPath(user, currentPath)} replace />
  }

  return <Outlet />
}

// ProtectedRoute ensures the user is authenticated and has completed onboarding
export const ProtectedRoute = () => {
  const location = useLocation()
  const isAuthenticated = useAuthStore((state) =>
    Boolean(state.isAuthenticated && (state.refreshToken || state.accessToken) && state.user)
  )
  const user = useAuthStore((state) => state.user)

  if (!isAuthenticated || !user) {
    const currentPath = `${location.pathname}${location.search}`
    return <Navigate to={buildAuthPathWithRedirect('/login', currentPath)} replace />
  }

  // Gatekeeping: redirect to onboarding if profile setup is not yet completed
  if (!user.is_onboarded) {
    const currentPath = `${location.pathname}${location.search}`
    return <Navigate to={resolvePostAuthPath(user, currentPath)} replace />
  }

  return <Outlet />
}

// OnboardingRoute allows only authenticated users who have NOT yet completed onboarding
export const OnboardingRoute = () => {
  const location = useLocation()
  const isAuthenticated = useAuthStore((state) =>
    Boolean(state.isAuthenticated && (state.refreshToken || state.accessToken) && state.user)
  )
  const user = useAuthStore((state) => state.user)
  const isOnboarded = Boolean(isAuthenticated && user?.is_onboarded)

  useEffect(() => {
    if (isOnboarded) {
      clearPendingAuthRedirect()
    }
  }, [isOnboarded])

  if (!isAuthenticated || !user) {
    return <Navigate to="/login" replace />
  }

  // If already onboarded, redirect forward to the safe target (or curriculum)
  if (user.is_onboarded) {
    return <Navigate to={resolveAuthRedirectTarget(location.search)} replace />
  }

  return <Outlet />
}

// GuestRoute allows ONLY unauthenticated guests (redirects logged-in users away from /login & /register)
export const GuestRoute = () => {
  const location = useLocation()
  const isAuthenticated = useAuthStore((state) =>
    Boolean(state.isAuthenticated && (state.refreshToken || state.accessToken) && state.user)
  )
  const user = useAuthStore((state) => state.user)
  const shouldClearPending = Boolean(isAuthenticated && user?.is_onboarded)

  useEffect(() => {
    if (shouldClearPending) {
      clearPendingAuthRedirect()
    }
  }, [shouldClearPending])

  if (isAuthenticated && user) {
    const redirectTarget = resolveAuthRedirectTarget(location.search, '')
    return <Navigate to={resolvePostAuthPath(user, redirectTarget)} replace />
  }

  return <Outlet />
}

