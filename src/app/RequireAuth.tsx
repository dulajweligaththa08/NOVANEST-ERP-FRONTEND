import { Navigate } from 'react-router-dom'
import { useAuthStore } from '@/stores/authStore'

export function RequireAuth({ children }: { children: React.ReactNode }) {
  const token = useAuthStore(s => s.accessToken)
  if (!token) return <Navigate to="/login" replace />
  return <>{children}</>
}

/** Redirects to / if the user does not have the required permission.
 *  Must be used inside RequireAuth. */
export function RequirePermission({
  permission,
  children,
}: {
  permission: string
  children: React.ReactNode
}) {
  const hasPermission = useAuthStore(s => s.hasPermission)
  if (!hasPermission(permission)) return <Navigate to="/" replace />
  return <>{children}</>
}
