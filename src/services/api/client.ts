/// <reference types="vite/client" />
import axios from 'axios'

export const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:4000/v1',
  headers: { 'Content-Type': 'application/json' },
  timeout: 15000,
})

// ── Request: inject Bearer token when present ─────────────────────────────
apiClient.interceptors.request.use(config => {
  const token = sessionStorage.getItem('accessToken')
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
})

// ── Response: unwrap { success, data } envelope ───────────────────────────
apiClient.interceptors.response.use(
  res => res,
  err => {
    const msg =
      err.response?.data?.error?.message ??
      err.message ??
      'Network error'
    return Promise.reject(new Error(msg))
  },
)
