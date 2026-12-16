/**
 * Customer File Generation — File History
 * Route: /sales/customer-files/history
 *
 * Lists all previously generated customer files fetched from the API.
 * Supports search, status filter, and pagination.
 */
import { useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { useNavigate } from 'react-router-dom'
import { Search, Filter, RefreshCw, Eye, FileText } from 'lucide-react'
import { listCustomerFiles, type CustomerFileListItem } from '@/services/api/customerFiles'
import { cn } from '@/utils/cn'

const STATUS_COLOURS: Record<string, string> = {
  OPEN:      'bg-blue-50 text-blue-700 border-blue-100',
  IN_REVIEW: 'bg-amber-50 text-amber-700 border-amber-100',
  COMPLETE:  'bg-green-50 text-green-700 border-green-100',
  ARCHIVED:  'bg-slate-50 text-slate-500 border-slate-200',
}

const STATUS_LABELS: Record<string, string> = {
  OPEN: 'Open', IN_REVIEW: 'In Review', COMPLETE: 'Complete', ARCHIVED: 'Archived',
}

const PM_LABELS: Record<string, string> = {
  SMART_PAYMENT_PLAN:         'Smart Payment Plan',
  INTEREST_FREE_PAYMENT_PLAN: 'Interest-Free Payment Plan',
  HYBRID_PAYMENT_PLAN:        'Hybrid Payment Plan',
  INVESTMENT_PLAN:            'Investment Plan',
}

function StatusBadge({ status }: { status: string }) {
  return (
    <span className={cn(
      'inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-semibold border',
      STATUS_COLOURS[status] ?? 'bg-slate-50 text-slate-500 border-slate-200',
    )}>
      {STATUS_LABELS[status] ?? status}
    </span>
  )
}

export function CustomerFileHistory() {
  const navigate           = useNavigate()
  const [q, setQ]          = useState('')
  const [status, setStatus] = useState('')
  const [page, setPage]    = useState(1)
  const pageSize           = 15

  const { data, isLoading, isError, refetch } = useQuery({
    queryKey: ['customer-files', { q, status, page, pageSize }],
    queryFn:  () => listCustomerFiles({ q: q || undefined, status: status || undefined, page, pageSize }),
  })

  const files  = (data?.data   ?? []) as CustomerFileListItem[]
  const total  =  data?.meta?.total  ?? 0
  const pages  = Math.ceil(total / pageSize) || 1

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex items-center gap-2 text-sm text-slate-400">
        <span>Sales</span><span>/</span>
        <span>Customer Files</span><span>/</span>
        <span className="text-slate-600 font-medium">File History</span>
      </div>

      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-slate-800">File History</h2>
          <p className="text-sm text-slate-500 mt-0.5">
            All generated customer files — {total} total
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

      {/* Filters */}
      <div className="flex items-center gap-3">
        <div className="relative flex-1 max-w-sm">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder="Search by name, NIC, project, unit, file ref…"
            value={q}
            onChange={e => { setQ(e.target.value); setPage(1) }}
            className="w-full pl-9 pr-4 py-2 text-sm border border-slate-200 rounded-lg
                       bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        <div className="flex items-center gap-2">
          <Filter size={14} className="text-slate-400" />
          <select
            value={status}
            onChange={e => { setStatus(e.target.value); setPage(1) }}
            className="text-sm border border-slate-200 rounded-lg px-3 py-2 bg-white
                       focus:outline-none focus:ring-2 focus:ring-blue-500 cursor-pointer"
          >
            <option value="">All Statuses</option>
            <option value="OPEN">Open</option>
            <option value="IN_REVIEW">In Review</option>
            <option value="COMPLETE">Complete</option>
            <option value="ARCHIVED">Archived</option>
          </select>
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-xl border border-slate-100 shadow-card overflow-hidden">
        {isLoading ? (
          <div className="flex items-center justify-center h-48 text-slate-400 text-sm">
            Loading…
          </div>
        ) : isError ? (
          <div className="flex items-center justify-center h-48 text-red-500 text-sm">
            Failed to load. Check your connection and try refreshing.
          </div>
        ) : files.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-48 text-slate-400">
            <FileText size={32} className="mb-2 opacity-30" />
            <p className="text-sm">No customer files found.</p>
          </div>
        ) : (
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-100">
                {['File Ref.', 'Customer Name', 'NIC / Passport', 'Project', 'Unit', 'Payment Plan', 'Net Price', 'Status', 'Created', ''].map(h => (
                  <th key={h} className="text-left px-4 py-3 text-xs font-semibold text-slate-500 whitespace-nowrap">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {files.map((f, idx) => (
                <tr
                  key={f.id}
                  className={cn(
                    'border-b border-slate-50 hover:bg-slate-50/60 transition-colors',
                    idx === files.length - 1 && 'border-0',
                  )}
                >
                  <td className="px-4 py-3 font-mono text-xs text-slate-600 whitespace-nowrap">
                    {f.fileReferenceNo}
                  </td>
                  <td className="px-4 py-3 font-medium text-slate-800">{f.fullName}</td>
                  <td className="px-4 py-3 text-slate-500 text-xs">{f.nicPassport}</td>
                  <td className="px-4 py-3 text-slate-600">{f.projectName}</td>
                  <td className="px-4 py-3 text-slate-600 font-mono text-xs">{f.unitLotNo}</td>
                  <td className="px-4 py-3 text-slate-500 text-xs whitespace-nowrap">
                    {PM_LABELS[f.paymentMethod] ?? f.paymentMethod}
                  </td>
                  <td className="px-4 py-3 text-slate-600 text-xs whitespace-nowrap">
                    {f.netSellingPriceDisplay ? `LKR ${f.netSellingPriceDisplay}` : '—'}
                  </td>
                  <td className="px-4 py-3">
                    <StatusBadge status={f.status} />
                  </td>
                  <td className="px-4 py-3 text-slate-400 text-xs whitespace-nowrap">
                    {new Date(f.createdAt).toLocaleDateString('en-GB')}
                  </td>
                  <td className="px-4 py-3">
                    <button
                      onClick={() => navigate(`/sales/customer-files/${f.id}`)}
                      className="flex items-center gap-1 text-xs font-medium text-blue-600
                                 hover:text-blue-800 transition-colors"
                    >
                      <Eye size={13} /> View
                    </button>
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
                         hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
            >
              Previous
            </button>
            <span className="text-xs">{page} / {pages}</span>
            <button
              onClick={() => setPage(p => Math.min(pages, p + 1))}
              disabled={page === pages}
              className="px-3 py-1.5 border border-slate-200 rounded-lg text-xs font-medium
                         hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
            >
              Next
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
