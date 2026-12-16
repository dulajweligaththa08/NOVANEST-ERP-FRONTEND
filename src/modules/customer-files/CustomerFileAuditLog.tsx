/**
 * Customer File Generation — Audit Log
 * Route: /sales/customer-files/audit
 */
import { useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { getCustomerFileAuditLog, type AuditEntry } from '@/services/api/customerFiles'
import { Search, RefreshCw, ShieldCheck, Info } from 'lucide-react'
import { cn } from '@/utils/cn'

// ── Action badge ──────────────────────────────────────────────────────────────
const ACTION_STYLE: Record<string, string> = {
  POST:   'bg-green-50 text-green-700 border-green-100',
  PATCH:  'bg-blue-50 text-blue-700 border-blue-100',
  PUT:    'bg-blue-50 text-blue-700 border-blue-100',
  DELETE: 'bg-red-50 text-red-700 border-red-100',
}

const ACTION_LABEL: Record<string, string> = {
  POST:   'Created',
  PATCH:  'Updated',
  PUT:    'Updated',
  DELETE: 'Deleted',
}

function ActionBadge({ action }: { action: string }) {
  return (
    <span className={cn(
      'inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-semibold border',
      ACTION_STYLE[action] ?? 'bg-slate-50 text-slate-500 border-slate-200',
    )}>
      {ACTION_LABEL[action] ?? action}
    </span>
  )
}

// ── Page ──────────────────────────────────────────────────────────────────────
export function CustomerFileAuditLog() {
  const [q, setQ]       = useState('')
  const [page, setPage] = useState(1)
  const pageSize        = 20

  const { data, isLoading, isError, refetch } = useQuery({
    queryKey: ['customer-files-audit', { q, page }],
    queryFn:  () => getCustomerFileAuditLog({ q: q || undefined, page, pageSize }),
    retry: 1,
  })

  const entries = data?.data  ?? []
  const total   = data?.meta?.total ?? 0
  const pages   = Math.ceil(total / pageSize) || 1

  return (
    <div className="space-y-5">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-sm text-slate-400">
        <span>Sales</span><span>/</span>
        <span>Customer Files</span><span>/</span>
        <span className="text-slate-600 font-medium">Audit Log</span>
      </div>

      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-slate-800">Audit Log</h2>
          <p className="text-sm text-slate-500 mt-0.5">
            Every action performed on customer file records — {total} entries
          </p>
        </div>
        <button
          onClick={() => refetch()}
          className="flex items-center gap-2 px-3 py-2 text-sm font-medium text-slate-600
                     bg-white border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors"
        >
          <RefreshCw size={14} /> Refresh
        </button>
      </div>

      {/* Search */}
      <div className="relative max-w-sm">
        <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
        <input
          type="text"
          placeholder="Search by user, file ID…"
          value={q}
          onChange={e => { setQ(e.target.value); setPage(1) }}
          className="w-full pl-9 pr-4 py-2 text-sm border border-slate-200 rounded-lg
                     bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      {/* Table */}
      <div className="bg-white rounded-xl border border-slate-100 shadow-card overflow-hidden">
        {isLoading ? (
          <div className="flex items-center justify-center h-48 text-slate-400 text-sm">
            Loading…
          </div>
        ) : isError ? (
          <div className="flex flex-col items-center justify-center h-48 gap-2">
            <Info size={28} className="text-slate-300" />
            <p className="text-sm text-slate-500">
              Audit log endpoint not yet available.
            </p>
            <p className="text-xs text-slate-400">
              This will populate automatically once the backend audit-log API route is registered.
            </p>
          </div>
        ) : entries.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-48 text-slate-400">
            <ShieldCheck size={32} className="mb-2 opacity-30" />
            <p className="text-sm">No audit entries found.</p>
          </div>
        ) : (
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-100">
                {['Timestamp', 'Action', 'File ID', 'User', 'IP Address', 'Details'].map(h => (
                  <th key={h} className="text-left px-4 py-3 text-xs font-semibold text-slate-500">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {entries.map((e, idx) => (
                <tr
                  key={e.id}
                  className={cn(
                    'border-b border-slate-50 hover:bg-slate-50/60 transition-colors',
                    idx === entries.length - 1 && 'border-0',
                  )}
                >
                  <td className="px-4 py-3 text-xs text-slate-500 whitespace-nowrap">
                    {new Date(e.createdAt).toLocaleString('en-GB')}
                  </td>
                  <td className="px-4 py-3">
                    <ActionBadge action={e.action} />
                  </td>
                  <td className="px-4 py-3 font-mono text-xs text-slate-500 truncate max-w-[140px]">
                    {e.entityId ?? '—'}
                  </td>
                  <td className="px-4 py-3 text-slate-700">
                    {e.user ? (
                      <div>
                        <div className="font-medium text-xs">{e.user.name}</div>
                        <div className="text-slate-400 text-xs">{e.user.email}</div>
                      </div>
                    ) : (
                      <span className="text-slate-400 text-xs">System</span>
                    )}
                  </td>
                  <td className="px-4 py-3 text-xs text-slate-400">{e.ip ?? '—'}</td>
                  <td className="px-4 py-3 text-xs text-slate-500 max-w-[180px] truncate">
                    {e.after
                      ? Object.entries(e.after)
                          .filter(([k]) => ['status','fileReferenceNo','fullName'].includes(k))
                          .map(([k, v]) => `${k}: ${v}`)
                          .join(' · ')
                      : '—'}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {/* Pagination */}
      {pages > 1 && (
        <div className="flex items-center justify-between text-sm text-slate-500">
          <span>
            Showing {(page - 1) * pageSize + 1}–{Math.min(page * pageSize, total)} of {total}
          </span>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setPage(p => Math.max(1, p - 1))}
              disabled={page === 1}
              className="px-3 py-1.5 border border-slate-200 rounded-lg text-xs font-medium
                         hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed"
            >
              Previous
            </button>
            <span className="text-xs">{page} / {pages}</span>
            <button
              onClick={() => setPage(p => Math.min(pages, p + 1))}
              disabled={page === pages}
              className="px-3 py-1.5 border border-slate-200 rounded-lg text-xs font-medium
                         hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed"
            >
              Next
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
