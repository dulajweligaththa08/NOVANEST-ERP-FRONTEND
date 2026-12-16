import { apiClient } from './client'

export interface AuthUser {
  id:          string
  name:        string
  email:       string
  role:        string
  permissions: string[]
}

export async function login(email: string, password: string): Promise<{ accessToken: string; user: AuthUser }> {
  const res = await apiClient.post('/auth/login', { email, password })
  return res.data.data
}

export async function getMe(): Promise<AuthUser> {
  const res = await apiClient.get('/auth/me')
  return res.data.data
}
