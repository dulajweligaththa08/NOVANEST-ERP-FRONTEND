import {
  CalendarCheck, FileText, CheckCircle2, FolderKanban, ArrowRight,
} from 'lucide-react'
import { useNavigate } from 'react-router-dom'

const SUB_MODULES = [
  {
    id: 'reservations',
    title: 'Apartment Reservations',
    description: 'Create and manage unit reservations. Reserve available apartments for qualified customers with hold expiry tracking.',
    icon: <CalendarCheck size={14} className="text-sales" />,
    stats: [
      { label: 'Active Reservations', value: '12' },
      { label: 'Expiring Today',      value: '3' },
    ],
    href: '/sales/bookings/reservations',
    status: 'Live',
  },
  {
    id: 'confirmations',
    title: 'Booking Confirmations',
    description: 'Review pending bookings, approve reservations, and confirm sales. Full status workflow from draft to confirmed.',
    icon: <CheckCircle2 size={14} className="text-sales" />,
    stats: [
      { label: 'Pending Approval',      value: '5' },
      { label: 'Confirmed This Month',  value: '8' },
    ],
    href: '/sales/bookings/confirmations',
    status: 'Live',
  },
  {
    id: 'agreements',
    title: 'Sales Agreements',
    description: 'Generate, issue, and track signed sales agreements. PDF generation with terms snapshot and signature tracking.',
    icon: <FileText size={14} className="text-sales" />,
    stats: [
      { label: 'Draft',              value: '4' },
      { label: 'Awaiting Signature', value: '6' },
    ],
    href: '/sales/agreements',
    status: 'Live',
  },
  {
    id: 'customer-files',
    title: 'Customer File Generation',
    description: 'Assemble and track customer file checklists. Manage required documents, track progress, and archive completed files.',
    icon: <FolderKanban size={14} className="text-sales" />,
    stats: [
      { label: 'Open Files',          value: '9' },
      { label: 'Complete This Month', value: '2' },
    ],
    href: '/sales/customer-files',
    status: 'Live',
  },
]

function SubModuleCard({
  title, description, icon, stats, href, status,
}: {
  title: string
  description: string
  icon: React.ReactNode
  stats: { label: string; value: string }[]
  href: string
  status: string
}) {
  const navigate = useNavigate()

  return (
    <div
      role="button"
      tabIndex={0}
      onClick={() => navigate(href)}
      onKeyDown={e => e.key === 'Enter' && navigate(href)}
      className="bg-white rounded-2xl p-6 shadow-card border border-slate-100 hover:shadow-card-hover
                 transition-all duration-200 flex flex-col gap-4 group cursor-pointer"
    >
      {/* Header — icon inline with title */}
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-2">
          <span className="text-sales shrink-0">{icon}</span>
          <h3 className="font-bold text-slate-800 text-base leading-tight">{title}</h3>
        </div>
        <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-green-50 text-green-700 border border-green-100 shrink-0">
          {status}
        </span>
      </div>
      {/* Description */}
      <p className="text-sm text-slate-500 leading-relaxed">{description}</p>

      {/* Stats row */}
      <div className="flex gap-4 pt-1 border-t border-slate-50">
        {stats.map((s) => (
          <div key={s.label}>
            <p className="text-xl font-bold text-slate-800">{s.value}</p>
            <p className="text-[11px] text-slate-400 font-medium">{s.label}</p>
          </div>
        ))}
      </div>

      {/* Footer link */}
      <div className="flex items-center gap-1 text-sales text-sm font-medium mt-auto
                      group-hover:gap-2 transition-all">
        <span>Open module</span>
        <ArrowRight size={14} />
      </div>
    </div>
  )
}

export function BookingsPage() {
  return (
    <div className="space-y-6">
      {/* Page header */}
      <div>
        <div className="flex items-center gap-2 text-sm text-slate-400 mb-1">
          <span>Dashboard</span>
          <span>/</span>
          <span className="text-slate-600 font-medium">Sales & Booking Management</span>
        </div>
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-slate-800">Sales & Booking Management</h2>
            <p className="text-slate-500 text-sm mt-0.5">
              Manage the full sales lifecycle — from apartment reservation to signed agreement.
            </p>
          </div>
        </div>
      </div>

      {/* Sub-module cards grid */}
      <div className="grid grid-cols-2 gap-5">
        {SUB_MODULES.map((m) => (
          <SubModuleCard key={m.id} {...m} />
        ))}
      </div>
    </div>
  )
}
