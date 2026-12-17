import { useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { Loader2, Filter } from 'lucide-react'
import { listAuditLog } from '@/services/api/admin'
import { cn } from '@/utils/cn'

const ACTION_COLORS: Record<string, string> = {
  POST:   'bg-green-50 text-green-700 border-green-100',
  PATCH:  'bg-blue-50  text-blue-700  border-blue-100',
  PUT:    'bg-blue-50  text-blue-700  border-blue-100',
  DELETE: 'bg-red-50   text-red-700   border-red-100',
}

export function AuditLogPage() {
  const [page,       setPage]       = useState(1)
  const [entityType, setEntityType] = useState('')
  const [from,       setFrom]       = useState('')
  const [to,         setTo]         = useState('')
  const [showFilter, setShowFilter] = useState(false)

  const { data, isLoading } = useQuery({
    queryKey: ['admin-audit-log', page, entityType, from, to],
    queryFn:  () => listAuditLog({
      page,
      pageSize: 25,
      entityType: entityType || undefined,
      from:       from       || undefined,
      to:         to         || undefined,
    }),
  })

  const entries = data?.entries ?? []
  const meta    = data?.meta

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-slate-800">Audit Log</h2>
          <p className="text-sm text-slate-500 mt-0.5">System-wide record of all create, update and delete actions.</p>
        </div>
        <button
          onClick={() => setShowFilter(f => !f)}
          className={cn(
            'flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium border transition-colors',
            showFilter
              ? 'bg-blue-50 border-blue-200 text-blue-700'
              : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50',
          )}
        >
          <Filter size={14} /> Filters
        </button>
      </div>

      {/* Filters */}
      {showFilter && (
        <div className="bg-white rounded-xl border border-slate-100 shadow-card p-4">
          <div className="grid grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">Entity Type</label>
              <input value={entityType} onChange={e => { setEntityType(e.target.value); setPage(1) }}
                placeholder="e.g. AdminUser, CustomerFile"
                className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">From</label>
              <input type="date" value={from} onChange={e => { setFrom(e.target.value); setPage(1) }}
                className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">To</label>
              <input type="date" value={to} onChange={e => { setTo(e.target.value); setPage(1) }}
                className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
            </div>
          </div>
          <button onClick={() => { setEntityType(''); setFrom(''); setTo(''); setPage(1) }}
            className="mt-3 text-xs text-slate-400 hover:text-slate-700 underline">
            Clear filters
          </button>
        </div>
      )}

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
                {['Timestamp', 'User', 'Action', 'Entity Type', 'Entity ID', 'IP'].map(h => (
                  <th key={h} className="px-4 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wide">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {entries.length === 0 ? (
                <tr><td colSpan={6} className="px-4 py-10 text-center text-slate-400">No audit entries found.</td></tr>
              ) : entries.map(e => (
                <tr key={e.id} className="hover:bg-slate-50 transition-colors">
                  <td className="px-4 py-3 text-xs text-slate-500 whitespace-nowrap">
                    {new Date(e.createdAt).toLocaleString()}
                  </td>
                  <td className="px-4 py-3">
                    {e.user ? (
                      <div>
                        <p className="text-slate-800 font-medium leading-tight">{e.user.name}</p>
                        <p className="text-xs text-slate-400">{e.user.email}</p>
                      </div>
                    ) : <span className="text-slate-400">System</span>}
                  </td>
                  <td className="px-4 py-3">
                    <span className={cn(
                      'text-[11px] font-bold px-2 py-0.5 rounded-full border',
                      ACTION_COLORS[e.action] ?? 'bg-slate-50 text-slate-500 border-slate-100',
                    )}>
                      {e.action}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-slate-600">{e.entityType}</td>
                  <td className="px-4 py-3 text-xs text-slate-400 font-mono">{e.entityId ?? '—'}</td>
                  <td className="px-4 py-3 text-xs text-slate-400">{e.ip ?? '—'}</td>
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
    </div>
  )
}
