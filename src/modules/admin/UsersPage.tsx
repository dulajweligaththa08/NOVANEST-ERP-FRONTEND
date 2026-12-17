import { useState } from 'react'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { Plus, Search, Pencil, ShieldOff, ShieldCheck, Loader2, X, AlertCircle } from 'lucide-react'
import { listUsers, createUser, updateUser, updateUserStatus, listRoles } from '@/services/api/admin'
import type { AdminUser } from '@/services/api/admin'
import { cn } from '@/utils/cn'

// ── Status badge ────────────────────────────────────────────────────────────
function StatusBadge({ status }: { status: AdminUser['status'] }) {
  const map = {
    ACTIVE:    'bg-green-50 text-green-700 border-green-100',
    SUSPENDED: 'bg-amber-50 text-amber-700 border-amber-100',
    INACTIVE:  'bg-slate-50 text-slate-500 border-slate-100',
  }
  return (
    <span className={cn('text-[11px] font-semibold px-2 py-0.5 rounded-full border', map[status])}>
      {status.charAt(0) + status.slice(1).toLowerCase()}
    </span>
  )
}

// ── User form modal ──────────────────────────────────────────────────────────
function UserModal({
  user, onClose,
}: {
  user?: AdminUser
  onClose: () => void
}) {
  const qc       = useQueryClient()
  const isEdit   = !!user
  const { data: roles = [] } = useQuery({ queryKey: ['admin-roles'], queryFn: listRoles })

  const [form, setForm] = useState({
    name:       user?.name       ?? '',
    email:      user?.email      ?? '',
    password:   '',
    roleId:     user?.role.id    ?? '',
    employeeId: user?.employeeId ?? '',
    phone:      user?.phone      ?? '',
  })
  const [err, setErr] = useState('')

  const mutation = useMutation({
    mutationFn: () =>
      isEdit
        ? updateUser(user!.id, { name: form.name, email: form.email, roleId: form.roleId || undefined, employeeId: form.employeeId || undefined, phone: form.phone || undefined })
        : createUser({ name: form.name, email: form.email, password: form.password, roleId: form.roleId, employeeId: form.employeeId || undefined, phone: form.phone || undefined }),
    onSuccess: () => { qc.invalidateQueries({ queryKey: ['admin-users'] }); onClose() },
    onError:   (e: Error) => setErr(e.message),
  })

  const field = (label: string, key: keyof typeof form, type = 'text', required = true) => (
    <div>
      <label className="block text-xs font-semibold text-slate-600 mb-1">{label}{required && <span className="text-red-500 ml-0.5">*</span>}</label>
      <input
        type={type}
        required={required}
        value={form[key]}
        onChange={e => setForm(f => ({ ...f, [key]: e.target.value }))}
        className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
      />
    </div>
  )

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-md p-6">
        <div className="flex items-center justify-between mb-5">
          <h2 className="text-lg font-bold text-slate-800">{isEdit ? 'Edit User' : 'Create User'}</h2>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-700"><X size={18} /></button>
        </div>

        {err && (
          <div className="flex items-center gap-2 px-3 py-2 mb-4 bg-red-50 border border-red-200 rounded-lg text-sm text-red-700">
            <AlertCircle size={14} className="shrink-0" />{err}
          </div>
        )}

        <form onSubmit={e => { e.preventDefault(); mutation.mutate() }} className="space-y-3">
          {field('Full Name',   'name')}
          {field('Email',       'email', 'email')}
          {!isEdit && field('Password', 'password', 'password')}
          {field('Employee ID', 'employeeId', 'text', false)}
          {field('Phone',       'phone',      'text', false)}

          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">Role <span className="text-red-500">*</span></label>
            <select
              required
              value={form.roleId}
              onChange={e => setForm(f => ({ ...f, roleId: e.target.value }))}
              className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="">Select a role…</option>
              {roles.map(r => <option key={r.id} value={r.id}>{r.name}</option>)}
            </select>
          </div>

          <div className="flex gap-3 pt-2">
            <button type="button" onClick={onClose}
              className="flex-1 py-2.5 rounded-lg border border-slate-200 text-sm font-medium text-slate-600 hover:bg-slate-50">
              Cancel
            </button>
            <button type="submit" disabled={mutation.isPending}
              className="flex-1 py-2.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium disabled:opacity-60 flex items-center justify-center gap-2">
              {mutation.isPending && <Loader2 size={14} className="animate-spin" />}
              {isEdit ? 'Save Changes' : 'Create User'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

// ── Main page ────────────────────────────────────────────────────────────────
export function UsersPage() {
  const [q,          setQ]          = useState('')
  const [page,       setPage]       = useState(1)
  const [modal,      setModal]      = useState<null | 'create' | AdminUser>(null)
  const qc = useQueryClient()

  const { data, isLoading } = useQuery({
    queryKey: ['admin-users', page, q],
    queryFn:  () => listUsers({ page, pageSize: 20, q: q || undefined }),
  })

  const statusMutation = useMutation({
    mutationFn: ({ id, status }: { id: string; status: AdminUser['status'] }) =>
      updateUserStatus(id, status),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['admin-users'] }),
  })

  const users = data?.users ?? []
  const meta  = data?.meta

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-slate-800">User Management</h2>
          <p className="text-sm text-slate-500 mt-0.5">Create and manage system users and their role assignments.</p>
        </div>
        <button
          onClick={() => setModal('create')}
          className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm font-medium transition-colors"
        >
          <Plus size={15} /> Add User
        </button>
      </div>

      {/* Search */}
      <div className="relative max-w-sm">
        <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
        <input
          type="text" placeholder="Search users…" value={q}
          onChange={e => { setQ(e.target.value); setPage(1) }}
          className="pl-9 pr-4 py-2 w-full border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      {/* Table */}
      <div className="bg-white rounded-xl border border-slate-100 shadow-card overflow-hidden">
        {isLoading ? (
          <div className="flex items-center justify-center py-16 text-slate-400">
            <Loader2 size={20} className="animate-spin mr-2" /> Loading…
          </div>
        ) : (
          <table className="w-full text-sm">
            <thead className="bg-slate-50 border-b border-slate-100">
              <tr>
                {['Name', 'Email', 'Role', 'Status', 'Last Login', 'Actions'].map(h => (
                  <th key={h} className="px-4 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wide">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {users.length === 0 ? (
                <tr><td colSpan={6} className="px-4 py-10 text-center text-slate-400">No users found.</td></tr>
              ) : users.map(u => (
                <tr key={u.id} className="hover:bg-slate-50 transition-colors">
                  <td className="px-4 py-3 font-medium text-slate-800">{u.name}</td>
                  <td className="px-4 py-3 text-slate-500">{u.email}</td>
                  <td className="px-4 py-3">
                    <span className="px-2 py-0.5 rounded-full bg-blue-50 text-blue-700 text-[11px] font-semibold border border-blue-100">
                      {u.role.name}
                    </span>
                  </td>
                  <td className="px-4 py-3"><StatusBadge status={u.status} /></td>
                  <td className="px-4 py-3 text-slate-400 text-xs">
                    {u.lastLoginAt ? new Date(u.lastLoginAt).toLocaleDateString() : 'Never'}
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => setModal(u)}
                        title="Edit"
                        className="p-1.5 rounded-lg hover:bg-slate-100 text-slate-500 hover:text-slate-800 transition-colors"
                      >
                        <Pencil size={14} />
                      </button>
                      {u.status === 'ACTIVE' ? (
                        <button
                          onClick={() => statusMutation.mutate({ id: u.id, status: 'SUSPENDED' })}
                          title="Suspend"
                          className="p-1.5 rounded-lg hover:bg-amber-50 text-amber-500 hover:text-amber-700 transition-colors"
                        >
                          <ShieldOff size={14} />
                        </button>
                      ) : (
                        <button
                          onClick={() => statusMutation.mutate({ id: u.id, status: 'ACTIVE' })}
                          title="Activate"
                          className="p-1.5 rounded-lg hover:bg-green-50 text-green-500 hover:text-green-700 transition-colors"
                        >
                          <ShieldCheck size={14} />
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {/* Pagination */}
      {meta && meta.total > meta.pageSize && (
        <div className="flex items-center justify-between text-sm text-slate-500">
          <span>Showing {(meta.page - 1) * meta.pageSize + 1}–{Math.min(meta.page * meta.pageSize, meta.total)} of {meta.total}</span>
          <div className="flex gap-2">
            <button disabled={page <= 1} onClick={() => setPage(p => p - 1)}
              className="px-3 py-1.5 rounded-lg border border-slate-200 hover:bg-slate-50 disabled:opacity-40">← Prev</button>
            <button disabled={page * meta.pageSize >= meta.total} onClick={() => setPage(p => p + 1)}
              className="px-3 py-1.5 rounded-lg border border-slate-200 hover:bg-slate-50 disabled:opacity-40">Next →</button>
          </div>
        </div>
      )}

      {/* Modal */}
      {modal !== null && (
        <UserModal
          user={modal === 'create' ? undefined : modal as AdminUser}
          onClose={() => setModal(null)}
        />
      )}
    </div>
  )
}
