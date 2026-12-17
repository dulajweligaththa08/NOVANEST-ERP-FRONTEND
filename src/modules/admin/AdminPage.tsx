import { Users2, KeyRound, ClipboardList, Settings2, ArrowRight } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

const SUB_MODULES = [
  {
    id:          'users',
    title:       'User Management',
    description: 'Create, edit, suspend and activate system users. Assign roles to control what each user can access.',
    icon:        <Users2 size={14} className="text-admin" />,
    stats:       [
      { label: 'Total Users',  value: '—' },
      { label: 'Active',       value: '—' },
    ],
    href:   '/admin/users',
    status: 'Live',
  },
  {
    id:          'roles',
    title:       'Roles & Permissions',
    description: 'Define roles and their permissions. Control which dashboard cards, module landing cards and sidebar items each role can see.',
    icon:        <KeyRound size={14} className="text-admin" />,
    stats:       [
      { label: 'Roles Defined', value: '—' },
      { label: 'Permissions',   value: '—' },
    ],
    href:   '/admin/roles',
    status: 'Live',
  },
  {
    id:          'audit-log',
    title:       'Audit Log',
    description: 'System-wide audit trail of all create, update and delete actions. Filter by user, entity type or date range.',
    icon:        <ClipboardList size={14} className="text-admin" />,
    stats:       [
      { label: 'Entries Today', value: '—' },
      { label: 'Total Entries', value: '—' },
    ],
    href:   '/admin/audit-log',
    status: 'Live',
  },
  {
    id:          'settings',
    title:       'System Settings',
    description: 'Configure SMTP, storage provider, rate limits and branding. Changes are persisted to the database and applied immediately.',
    icon:        <Settings2 size={14} className="text-admin" />,
    stats:       [
      { label: 'SMTP',    value: '—' },
      { label: 'Storage', value: '—' },
    ],
    href:   '/admin/settings',
    status: 'Live',
  },
]

function SubModuleCard({
  title, description, icon, stats, href, status,
}: {
  title: string; description: string; icon: React.ReactNode
  stats: { label: string; value: string }[]; href: string; status: string
}) {
  const navigate = useNavigate()
  return (
    <div
      role="button" tabIndex={0}
      onClick={() => navigate(href)}
      onKeyDown={e => e.key === 'Enter' && navigate(href)}
      className="bg-white rounded-2xl p-6 shadow-card border border-slate-100 hover:shadow-card-hover
                 transition-all duration-200 flex flex-col gap-4 group cursor-pointer"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-2">
          <span className="shrink-0">{icon}</span>
          <h3 className="font-bold text-slate-800 text-base leading-tight">{title}</h3>
        </div>
        <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-green-50 text-green-700 border border-green-100 shrink-0">
          {status}
        </span>
      </div>
      <p className="text-sm text-slate-500 leading-relaxed">{description}</p>
      <div className="flex gap-4 pt-1 border-t border-slate-50">
        {stats.map((s) => (
          <div key={s.label}>
            <p className="text-xl font-bold text-slate-800">{s.value}</p>
            <p className="text-[11px] text-slate-400 font-medium">{s.label}</p>
          </div>
        ))}
      </div>
      <div className="flex items-center gap-1 text-admin text-sm font-medium mt-auto group-hover:gap-2 transition-all">
        <span>Open module</span>
        <ArrowRight size={14} />
      </div>
    </div>
  )
}

export function AdminPage() {
  return (
    <div className="space-y-6">
      <div>
        <div className="flex items-center gap-2 text-sm text-slate-400 mb-1">
          <span>Dashboard</span><span>/</span>
          <span className="text-slate-600 font-medium">Admin & Settings</span>
        </div>
        <h2 className="text-2xl font-bold text-slate-800">Admin &amp; Settings</h2>
        <p className="text-slate-500 text-sm mt-0.5">
          Manage users, roles, permissions, audit logs and system configuration.
        </p>
      </div>
      <div className="grid grid-cols-2 gap-5">
        {SUB_MODULES.map((m) => <SubModuleCard key={m.id} {...m} />)}
      </div>
    </div>
  )
}
