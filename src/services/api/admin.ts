import { apiClient } from './client'

// ── Types ──────────────────────────────────────────────────────────────────────
export interface AdminUser {
  id:          string
  name:        string
  email:       string
  phone?:      string
  employeeId?: string
  status:      'ACTIVE' | 'SUSPENDED' | 'INACTIVE'
  lastLoginAt: string | null
  createdAt:   string
  role:        { id: string; name: string }
}

export interface AdminRole {
  id:          string
  name:        string
  description: string | null
  permissions: string[]
  userCount:   number
  createdAt:   string
}

export interface VisibilityRow {
  id:        string
  roleId:    string
  scope:     'dashboard' | 'module_landing' | 'section_nav'
  moduleKey: string
  context:   string | null
  visible:   boolean
}

export interface AuditEntry {
  id:         string
  action:     string
  entityType: string
  entityId:   string | null
  before:     unknown
  after:      unknown
  ip:         string | null
  createdAt:  string
  user:       { name: string; email: string } | null
}

export interface PageMeta {
  page:     number
  pageSize: number
  total:    number
}

// ── Users ──────────────────────────────────────────────────────────────────────
export async function listUsers(params?: { page?: number; pageSize?: number; q?: string; roleId?: string }) {
  const res = await apiClient.get('/admin/users', { params })
  return { users: res.data.data as AdminUser[], meta: res.data.meta as PageMeta }
}

export async function createUser(data: {
  name: string; email: string; password: string
  roleId: string; employeeId?: string; phone?: string
}) {
  const res = await apiClient.post('/admin/users', data)
  return res.data.data as AdminUser
}

export async function updateUser(id: string, data: Partial<{
  name: string; email: string; roleId: string; employeeId: string; phone: string
}>) {
  const res = await apiClient.patch(`/admin/users/${id}`, data)
  return res.data.data as AdminUser
}

export async function updateUserStatus(id: string, status: 'ACTIVE' | 'SUSPENDED' | 'INACTIVE') {
  const res = await apiClient.patch(`/admin/users/${id}/status`, { status })
  return res.data.data as AdminUser
}

// ── Roles ──────────────────────────────────────────────────────────────────────
export async function listRoles() {
  const res = await apiClient.get('/admin/roles')
  return res.data.data as AdminRole[]
}

export async function createRole(data: { name: string; description?: string; permissions: string[] }) {
  const res = await apiClient.post('/admin/roles', data)
  return res.data.data as AdminRole
}

export async function updateRole(id: string, data: { name?: string; description?: string; permissions?: string[] }) {
  const res = await apiClient.patch(`/admin/roles/${id}`, data)
  return res.data.data as AdminRole
}

export async function deleteRole(id: string) {
  await apiClient.delete(`/admin/roles/${id}`)
}

// ── Role Visibility ────────────────────────────────────────────────────────────
export async function getRoleVisibility(roleId: string) {
  const res = await apiClient.get(`/admin/roles/${roleId}/visibility`)
  return res.data.data as VisibilityRow[]
}

export async function updateRoleVisibility(roleId: string, items: Array<{
  scope: 'dashboard' | 'module_landing' | 'section_nav'
  moduleKey: string; context?: string; visible: boolean
}>) {
  const res = await apiClient.patch(`/admin/roles/${roleId}/visibility`, { items })
  return res.data.data as VisibilityRow[]
}

// ── Audit Log ──────────────────────────────────────────────────────────────────
export async function listAuditLog(params?: {
  page?: number; pageSize?: number
  userId?: string; entityType?: string
  from?: string; to?: string
}) {
  const res = await apiClient.get('/admin/audit-log', { params })
  return { entries: res.data.data as AuditEntry[], meta: res.data.meta as PageMeta }
}

// ── System Settings ────────────────────────────────────────────────────────────
export async function getSystemSettings() {
  const res = await apiClient.get('/admin/system-settings')
  return res.data.data as Record<string, unknown>
}

export async function updateSystemSettings(data: Record<string, unknown>) {
  const res = await apiClient.patch('/admin/system-settings', data)
  return res.data.data as Record<string, unknown>
}
