import { create } from 'zustand'
import type { AuthUser } from '@/services/api/auth'

interface AuthState {
  user:        AuthUser | null
  accessToken: string | null
  setAuth:     (user: AuthUser, token: string) => void
  clearAuth:   () => void
  isLoggedIn:  () => boolean
}

export const useAuthStore = create<AuthState>((set, get) => ({
  user:        null,
  accessToken: null,

  setAuth: (user, accessToken) => {
    sessionStorage.setItem('accessToken', accessToken)
    set({ user, accessToken })
  },

  clearAuth: () => {
    sessionStorage.removeItem('accessToken')
    set({ user: null, accessToken: null })
  },

  isLoggedIn: () => !!get().accessToken,
}))

// Rehydrate from sessionStorage on page load
const stored = sessionStorage.getItem('accessToken')
if (stored) {
  useAuthStore.setState({ accessToken: stored })
}
