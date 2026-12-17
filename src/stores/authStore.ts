import { create } from 'zustand'
import type { AuthUser } from '@/services/api/auth'

interface AuthState {
  user:        AuthUser | null
  accessToken: string | null
  setAuth:     (user: AuthUser, token: string) => void
  clearAuth:   () => void
  isLoggedIn:  () => boolean
  /** Check if user has a specific permission */
  hasPermission: (permission: string) => boolean
  /** Check if a UI element is visible for the current role.
   *  Returns true when: super_admin, no visibility rows loaded yet (open by default),
   *  or the matching row is visible. */
  isVisible: (scope: 'dashboard' | 'module_landing' | 'section_nav', moduleKey: string, context?: string) => boolean
}

export const useAuthStore = create<AuthState>((set, get) => ({
  user:        null,
  accessToken: null,

  setAuth: (user, accessToken) => {
    sessionStorage.setItem('accessToken', accessToken)
    sessionStorage.setItem('authUser',    JSON.stringify(user))
    set({ user, accessToken })
  },

  clearAuth: () => {
    sessionStorage.removeItem('accessToken')
    sessionStorage.removeItem('authUser')
    set({ user: null, accessToken: null })
  },

  isLoggedIn: () => !!get().accessToken,

  hasPermission: (permission) => {
    const { user } = get()
    if (!user) return false
    if (user.role === 'super_admin') return true
    return user.permissions.includes(permission)
  },

  isVisible: (scope, moduleKey, context = '') => {
    const { user } = get()
    if (!user) return false
    // super_admin always sees everything
    if (user.role === 'super_admin') return true
    // No visibility config loaded → open by default
    if (!user.visibility || Object.keys(user.visibility).length === 0) return true
    const key = `${scope}:${moduleKey}:${context}`
    // If the key is not present in the map, default to visible
    if (!(key in user.visibility)) return true
    return user.visibility[key]
  },
}))

// Rehydrate from sessionStorage on page load
const storedToken = sessionStorage.getItem('accessToken')
const storedUser  = sessionStorage.getItem('authUser')
if (storedToken && storedUser) {
  try {
    useAuthStore.setState({ accessToken: storedToken, user: JSON.parse(storedUser) })
  } catch {
    sessionStorage.removeItem('authUser')
    useAuthStore.setState({ accessToken: storedToken })
  }
}
