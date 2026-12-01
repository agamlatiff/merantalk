import { useCallback, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { authService } from "@/features/auth/services/authService"
import { useAuthStore } from "@/features/auth/store/authStore"
import { LOGOUT_MUTATION_KEY } from "@/shared/constants/queryKeys"
import { extractApiErrorMessage } from '@/shared/services/api'
import { clearClientSession } from "@/shared/services/sessionCleanup"

/**
 * Shared session sign-out hook.
 * - Single-device logout (`allDevices = false`): best-effort server revocation, then always clears
 *   client auth/feature stores + caches (preserving audio settings) and redirects to `/login`.
 * - All-device logout (`allDevices = true`): propagates server revocation errors so callers can
 *   inform the user and let them retry without leaving remote sessions active silently.
 */
export const useLogout = () => {
  const navigate = useNavigate()
  const queryClient = useQueryClient()
  const lockRef = useRef(false)

  const { mutateAsync } = useMutation({
    mutationKey: LOGOUT_MUTATION_KEY,
    mutationFn: async (allDevices: boolean) => {
      if (allDevices) {
        await authService.logoutAll()
      } else {
        const currentRefreshToken = useAuthStore.getState().refreshToken
        await authService.logout(currentRefreshToken)
      }
    },
    onSuccess: () => {
      clearClientSession(queryClient)
      navigate('/login', { replace: true })
    },
    onError: (_err, allDevices) => {
      if (!allDevices) {
        clearClientSession(queryClient)
        navigate('/login', { replace: true })
      }
    },
  })

  return useCallback(
    async (allDevices: boolean = false) => {
      if (lockRef.current) return
      lockRef.current = true
      try {
        await mutateAsync(allDevices)
      } catch (err: unknown) {
        if (allDevices) {
          throw new Error(
            extractApiErrorMessage(
              err,
              'Gagal mencabut sesi di semua perangkat. Periksa koneksi internetmu dan coba lagi.'
            ),
            { cause: err }
          )
        }
      } finally {
        lockRef.current = false
      }
    },
    [mutateAsync]
  )
}
