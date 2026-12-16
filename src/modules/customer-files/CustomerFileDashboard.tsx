/**
 * Customer File Generation — Overview Dashboard
 * Route: /sales/customer-files
 */
import { useNavigate } from 'react-router-dom'
import { useQuery }    from '@tanstack/react-query'
import {
  FilePlus, FolderOpen, CheckCircle2, Clock,
  AlertCircle, ArrowRight, Archive,
} from 'lucide-react'
import { cn }                       from '@/utils/cn'
import { getCustomerFileStats }     from '@/services/api/customerFiles'

// ── KPI card ─────────────────────────────────────────────────────────────────
function KpiCard({
  label, value, sub, icon, color,
}: {
  label: string
  value: string | number
  sub?: string
  icon: React.ReactNode
  color: string
}) {
  return (
    <div className="bg-white rounded-xl p-5 shadow-card border border-slate-100 flex items-start gap-4">
      <div className={cn('w-10 h-10 rounded-lg flex items-center justify-center shrink-0', color)}>
        {icon}
      </div>
      <div>
        <p className="text-2xl font-bold text-slate-800 leading-none">{value}</p>
        <p className="text-sm font-medium text-slate-600 mt-1">{label}</p>
        {sub && <p className="text-xs text-slate-400 mt-0.5">{sub}</p>}
      </div>
    </div>
  )
}

// ── Quick action card ─────────────────────────────────────────────────────────
function ActionCard({
  title, description, href, icon, accent,
}: {
  title: string
  description: string
  href: string
  icon: React.ReactNode
  accent: string
}) {
  const navigate = useNavigate()
  return (
    <div
      role="button"
      tabIndex={0}
      onClick={() => navigate(href)}
      onKeyDown={e => e.key === 'Enter' && navigate(href)}
      className="bg-white rounded-xl p-5 shadow-card border border-slate-100
                 hover:shadow-card-hover transition-all duration-200 cursor-pointer group"
    >
      <div className="flex items-start justify-between gap-3 mb-3">
        <div className={cn('w-9 h-9 rounded-lg flex items-center justify-center shrink-0', accent)}>
          {icon}
        </div>
        <ArrowRight
          size={16}
          className="text-slate-300 group-hover:text-slate-500 group-hover:translate-x-0.5
                     transition-all mt-1 shrink-0"
        />
      </div>
      <h3 className="font-semibold text-slate-800 text-sm mb-1">{title}</h3>
      <p className="text-xs text-slate-500 leading-relaxed">{description}</p>
    </div>
  )
}

// ── Page ─────────────────────────────────────────────────────────────────────
export function CustomerFileDashboard() {
  const navigate = useNavigate()

  const { data: stats, isLoading } = useQuery({
    queryKey: ['customer-files-stats'],
    queryFn:  getCustomerFileStats,
    staleTime: 30_000,
  })

  const v = (n: number | undefined) => isLoading ? '…' : (n ?? 0)

  return (
    <div className="space-y-6">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-sm text-slate-400">
        <span>Sales</span><span>/</span>
        <span className="text-slate-600 font-medium">Customer File Generation</span>
      </div>

      <div>
        <h2 className="text-xl font-bold text-slate-800">Overview</h2>
        <p className="text-sm text-slate-500 mt-0.5">Customer file status at a glance.</p>
      </div>

      {/* KPI row */}
      <div className="grid grid-cols-4 gap-4">
        <KpiCard
          label="Open Files"
          value={v(stats?.open)}
          sub="In progress"
          icon={<FolderOpen size={18} className="text-blue-600" />}
          color="bg-blue-50"
        />
        <KpiCard
          label="Completed This Month"
          value={v(stats?.completedThisMonth)}
          sub="Fully assembled"
          icon={<CheckCircle2 size={18} className="text-green-600" />}
          color="bg-green-50"
        />
        <KpiCard
          label="Pending Review"
          value={v(stats?.inReview)}
          sub="Awaiting GM-Sales"
          icon={<Clock size={18} className="text-amber-600" />}
          color="bg-amber-50"
        />
        <KpiCard
          label="Missing Documents"
          value={v(stats?.missingDocs)}
          sub="Required items absent"
          icon={<AlertCircle size={18} className="text-red-500" />}
          color="bg-red-50"
        />
      </div>

      {/* Secondary stats row */}
      <div className="grid grid-cols-3 gap-4">
        <KpiCard
          label="Total Files"
          value={v(stats?.total)}
          sub="All time"
          icon={<FolderOpen size={18} className="text-slate-500" />}
          color="bg-slate-50"
        />
        <KpiCard
          label="Complete (All Time)"
          value={v(stats?.complete)}
          sub="Archived or complete"
          icon={<CheckCircle2 size={18} className="text-teal-600" />}
          color="bg-teal-50"
        />
        <KpiCard
          label="Archived"
          value={v(stats?.archived)}
          sub="No longer active"
          icon={<Archive size={18} className="text-slate-400" />}
          color="bg-slate-50"
        />
      </div>

      {/* Quick actions */}
      <div>
        <h3 className="text-sm font-semibold text-slate-600 mb-3 uppercase tracking-wide">
          Quick Actions
        </h3>
        <div className="grid grid-cols-3 gap-4">
          <ActionCard
            title="New Customer File"
            description="Enter customer, property and payment details to generate all 5 NovaNest forms."
            href="/sales/customer-files/new"
            icon={<FilePlus size={17} className="text-sales" />}
            accent="bg-sales-tint"
          />
          <ActionCard
            title="File History"
            description="Browse, search and download previously generated customer files."
            href="/sales/customer-files/history"
            icon={<Clock size={17} className="text-blue-600" />}
            accent="bg-blue-50"
          />
          <ActionCard
            title="Audit Log"
            description="Review all create, update and status-change actions on customer files."
            href="/sales/customer-files/audit"
            icon={<AlertCircle size={17} className="text-slate-500" />}
            accent="bg-slate-50"
          />
        </div>
      </div>
    </div>
  )
}
