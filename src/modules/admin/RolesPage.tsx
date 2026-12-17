import { useState } from 'react'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { Plus, Trash2, Loader2, X, AlertCircle, Eye } from 'lucide-react'
import {
  listRoles, createRole, updateRole, deleteRole,
  getRoleVisibility, updateRoleVisibility,
} from '@/services/api/admin'
import type { AdminRole, VisibilityRow } from '@/services/api/admin'
import { cn } from '@/utils/cn'

// ── All known permissions (extend as modules grow) ──────────────────────────
const ALL_PERMISSIONS = [
  'admin:access',
  'customer-files:manage',
  'bookings:create', 'bookings:confirm',
  'customers:read', 'customers:write',
  'documents:manage',
  'reports:view-all', 'reports:export',
]

// ── Visibility keys ──────────────────────────────────────────────────────────
const DASHBOARD_KEYS  = ['crm','property','sales','finance','hr','documents','reports','admin']
const MODULE_LANDING: { key: string; context: string }[] = [
  { key: 'bookings/reservations', context: 'sales' },
  { key: 'bookings/confirmations', context: 'sales' },
  { key: 'agreements', context: 'sales' },
  { key: 'customer-files', context: 'sales' },
  { key: 'customers', context: 'crm' },
  { key: 'leads', context: 'crm' },
  { key: 'followups', context: 'crm' },
  { key: 'projects', context: 'properties' },
  { key: 'availability', context: 'properties' },
  { key: 'pricing', context: 'properties' },
  { key: 'payments', context: 'finance' },
  { key: 'invoices', context: 'finance' },
  { key: 'installments', context: 'finance' },
  { key: 'employees', context: 'hr' },
  { key: 'attendance', context: 'hr' },
  { key: 'leave', context: 'hr' },
  { key: 'payroll', context: 'hr' },
  { key: 'library', context: 'documents' },
  { key: 'verification', context: 'documents' },
]
const SECTION_NAV: { key: string; context: string }[] = [
  { key: '/sales/bookings/reservations', context: 'sales' },
  { key: '/sales/bookings/confirmations', context: 'sales' },
  { key: '/sales/agreements', context: 'sales' },
  { key: '/sales/customer-files', context: 'sales' },
  { key: '/crm/customers', context: 'crm' },
  { key: '/crm/leads', context: 'crm' },
  { key: '/crm/followups', context: 'crm' },
  { key: '/admin/users', context: 'admin' },
  { key: '/admin/roles', context: 'admin' },
  { key: '/admin/audit-log', context: 'admin' },
  { key: '/admin/settings', context: 'admin' },
]

// ── Role form modal ──────────────────────────────────────────────────────────
function RoleModal({ role, onClose }: { role?: AdminRole; onClose: () => void }) {
  const qc     = useQueryClient()
  const isEdit = !!role
  const [name, setName]       = useState(role?.name ?? '')
  const [desc, setDesc]       = useState(role?.description ?? '')
  const [perms, setPerms]     = useState<string[]>(role?.permissions ?? [])
  const [err,  setErr]        = useState('')

  const toggle = (p: string) =>
    setPerms(prev => prev.includes(p) ? prev.filter(x => x !== p) : [...prev, p])

  const mutation = useMutation({
    mutationFn: () =>
      isEdit
        ? updateRole(role!.id, { name, description: desc, permissions: perms })
        : createRole({ name, description: desc, permissions: perms }),
    onSuccess: () => { qc.invalidateQueries({ queryKey: ['admin-roles'] }); onClose() },
    onError:   (e: Error) => setErr(e.message),
  })

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-lg p-6 max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between mb-5">
          <h2 className="text-lg font-bold text-slate-800">{isEdit ? 'Edit Role' : 'Create Role'}</h2>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-700"><X size={18} /></button>
        </div>
        {err && (
          <div className="flex items-center gap-2 px-3 py-2 mb-4 bg-red-50 border border-red-200 rounded-lg text-sm text-red-700">
            <AlertCircle size={14} className="shrink-0" />{err}
          </div>
        )}
        <form onSubmit={e => { e.preventDefault(); mutation.mutate() }} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">Role Name <span className="text-red-500">*</span></label>
            <input required value={name} onChange={e => setName(e.target.value)}
              className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">Description</label>
            <input value={desc} onChange={e => setDesc(e.target.value)}
              className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-2">Permissions</label>
            <div className="grid grid-cols-2 gap-1.5">
              {ALL_PERMISSIONS.map(p => (
                <label key={p} className="flex items-center gap-2 text-sm text-slate-600 cursor-pointer">
                  <input type="checkbox" checked={perms.includes(p)} onChange={() => toggle(p)}
                    className="rounded border-slate-300 text-blue-600 focus:ring-blue-500" />
                  {p}
                </label>
              ))}
            </div>
          </div>
          <div className="flex gap-3 pt-2">
            <button type="button" onClick={onClose}
              className="flex-1 py-2.5 rounded-lg border border-slate-200 text-sm font-medium text-slate-600 hover:bg-slate-50">
              Cancel
            </button>
            <button type="submit" disabled={mutation.isPending}
              className="flex-1 py-2.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium disabled:opacity-60 flex items-center justify-center gap-2">
              {mutation.isPending && <Loader2 size={14} className="animate-spin" />}
              {isEdit ? 'Save Changes' : 'Create Role'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

// ── Visibility modal ─────────────────────────────────────────────────────────
function VisibilityModal({ role, onClose }: { role: AdminRole; onClose: () => void }) {
  const qc = useQueryClient()
  const { data: rows = [], isLoading } = useQuery({
    queryKey: ['role-visibility', role.id],
    queryFn:  () => getRoleVisibility(role.id),
  })

  // Build a mutable map from loaded rows
  const makeKey = (r: VisibilityRow) => `${r.scope}:${r.moduleKey}:${r.context ?? ''}`
  const [overrides, setOverrides] = useState<Record<string, boolean>>({})

  const isChecked = (scope: string, moduleKey: string, context = '') => {
    const k = `${scope}:${moduleKey}:${context}`
    if (k in overrides) return overrides[k]
    const row = rows.find(r => r.scope === scope && r.moduleKey === moduleKey && (r.context ?? '') === context)
    return row ? row.visible : true  // default visible
  }

  const toggle = (scope: string, moduleKey: string, context = '') => {
    const k = `${scope}:${moduleKey}:${context}`
    setOverrides(prev => ({ ...prev, [k]: !isChecked(scope, moduleKey, context) }))
  }

  const mutation = useMutation({
    mutationFn: () => {
      // Build the full list to save
      const items = [
        ...DASHBOARD_KEYS.map(key => ({ scope: 'dashboard' as const, moduleKey: key, context: '', visible: isChecked('dashboard', key) })),
        ...MODULE_LANDING.map(({ key, context }) => ({ scope: 'module_landing' as const, moduleKey: key, context, visible: isChecked('module_landing', key, context) })),
        ...SECTION_NAV.map(({ key, context }) => ({ scope: 'section_nav' as const, moduleKey: key, context, visible: isChecked('section_nav', key, context) })),
      ]
      return updateRoleVisibility(role.id, items)
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['role-visibility', role.id] })
      onClose()
    },
  })

  const CheckRow = ({ label, scope, moduleKey, context = '' }: { label: string; scope: string; moduleKey: string; context?: string }) => (
    <label className="flex items-center gap-2 text-sm text-slate-600 cursor-pointer py-1">
      <input type="checkbox" checked={isChecked(scope, moduleKey, context)} onChange={() => toggle(scope, moduleKey, context)}
        className="rounded border-slate-300 text-blue-600 focus:ring-blue-500" />
      {label}
    </label>
  )

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-2xl p-6 max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between mb-5">
          <div>
            <h2 className="text-lg font-bold text-slate-800">Visibility — {role.name}</h2>
            <p className="text-xs text-slate-400 mt-0.5">Control which UI elements this role can see. Unchecked items are hidden.</p>
          </div>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-700"><X size={18} /></button>
        </div>

        {isLoading ? (
          <div className="flex items-center justify-center py-10 text-slate-400"><Loader2 size={20} className="animate-spin mr-2" /> Loading…</div>
        ) : (
          <div className="space-y-5">
            {/* Dashboard cards */}
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-2">Dashboard Cards (Level 1)</p>
              <div className="grid grid-cols-4 gap-1">
                {DASHBOARD_KEYS.map(k => <CheckRow key={k} label={k} scope="dashboard" moduleKey={k} />)}
              </div>
            </div>

            {/* Module landing cards */}
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-2">Module Landing Cards (Level 2)</p>
              <div className="grid grid-cols-3 gap-1">
                {MODULE_LANDING.map(({ key, context }) => (
                  <CheckRow key={`${key}:${context}`} label={`${context} / ${key}`} scope="module_landing" moduleKey={key} context={context} />
                ))}
              </div>
            </div>

            {/* Section nav items */}
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-2">Section Nav Items (Level 3)</p>
              <div className="grid grid-cols-2 gap-1">
                {SECTION_NAV.map(({ key, context }) => (
                  <CheckRow key={`${key}:${context}`} label={key} scope="section_nav" moduleKey={key} context={context} />
                ))}
              </div>
            </div>
          </div>
        )}

        <div className="flex gap-3 pt-5 mt-4 border-t border-slate-100">
          <button onClick={onClose} className="flex-1 py-2.5 rounded-lg border border-slate-200 text-sm font-medium text-slate-600 hover:bg-slate-50">Cancel</button>
          <button onClick={() => mutation.mutate()} disabled={mutation.isPending}
            className="flex-1 py-2.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium disabled:opacity-60 flex items-center justify-center gap-2">
            {mutation.isPending && <Loader2 size={14} className="animate-spin" />}
            Save Visibility
          </button>
        </div>
      </div>
    </div>
  )
}

// ── Main page ────────────────────────────────────────────────────────────────
export function RolesPage() {
  const [modal,      setModal]      = useState<null | 'create' | AdminRole>(null)
  const [visModal,   setVisModal]   = useState<AdminRole | null>(null)
  const qc = useQueryClient()

  const { data: roles = [], isLoading } = useQuery({ queryKey: ['admin-roles'], queryFn: listRoles })

  const deleteMutation = useMutation({
    mutationFn: (id: string) => deleteRole(id),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['admin-roles'] }),
  })

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-slate-800">Roles &amp; Permissions</h2>
          <p className="text-sm text-slate-500 mt-0.5">Define what each role can do and see across the system.</p>
        </div>
        <button onClick={() => setModal('create')}
          className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm font-medium">
          <Plus size={15} /> New Role
        </button>
      </div>

      {isLoading ? (
        <div className="flex items-center justify-center py-16 text-slate-400"><Loader2 size={20} className="animate-spin mr-2" /> Loading…</div>
      ) : (
        <div className="grid gap-4">
          {roles.map(role => (
            <div key={role.id} className="bg-white rounded-xl border border-slate-100 shadow-card p-5">
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-3 mb-1">
                    <h3 className="font-bold text-slate-800">{role.name}</h3>
                    <span className="text-[11px] px-2 py-0.5 rounded-full bg-slate-100 text-slate-500 font-medium">
                      {role.userCount} user{role.userCount !== 1 ? 's' : ''}
                    </span>
                  </div>
                  {role.description && <p className="text-sm text-slate-500 mb-3">{role.description}</p>}
                  <div className="flex flex-wrap gap-1.5">
                    {role.permissions.length === 0
                      ? <span className="text-xs text-slate-400">No permissions assigned</span>
                      : role.permissions.map(p => (
                          <span key={p} className="text-[11px] px-2 py-0.5 rounded-full bg-blue-50 text-blue-700 border border-blue-100 font-medium">
                            {p}
                          </span>
                        ))
                    }
                  </div>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <button onClick={() => setVisModal(role)} title="Edit Visibility"
                    className="p-2 rounded-lg hover:bg-slate-100 text-slate-500 hover:text-slate-800 transition-colors">
                    <Eye size={15} />
                  </button>
                  <button onClick={() => setModal(role)} title="Edit Role"
                    className="px-3 py-1.5 rounded-lg border border-slate-200 text-sm font-medium text-slate-600 hover:bg-slate-50 transition-colors">
                    Edit
                  </button>
                  <button
                    onClick={() => {
                      if (role.userCount > 0) return
                      if (confirm(`Delete role "${role.name}"?`)) deleteMutation.mutate(role.id)
                    }}
                    title={role.userCount > 0 ? 'Role has users assigned' : 'Delete role'}
                    disabled={role.userCount > 0}
                    className={cn(
                      'p-2 rounded-lg transition-colors',
                      role.userCount > 0
                        ? 'text-slate-300 cursor-not-allowed'
                        : 'hover:bg-red-50 text-slate-400 hover:text-red-600',
                    )}
                  >
                    <Trash2 size={15} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {modal !== null && (
        <RoleModal role={modal === 'create' ? undefined : modal as AdminRole} onClose={() => setModal(null)} />
      )}
      {visModal && <VisibilityModal role={visModal} onClose={() => setVisModal(null)} />}
    </div>
  )
}
