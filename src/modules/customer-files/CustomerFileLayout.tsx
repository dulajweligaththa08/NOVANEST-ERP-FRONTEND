/**
 * CustomerFileLayout
 * Section-specific layout for /sales/customer-files/*
 * Has its own 4-item contextual sidebar — independent of the global SectionLayout.
 */
import { useNavigate, useLocation } from 'react-router-dom'
import {
  LayoutDashboard, FilePlus, Clock, ShieldCheck, ChevronLeft,
} from 'lucide-react'
import { TopBar } from '@/layouts/TopBar'
import { cn }     from '@/utils/cn'

const NAV = [
  {
    label: 'Overview',
    href:  '/sales/customer-files',
    icon:  <LayoutDashboard size={15} />,
    exact: true,
  },
  {
    label: 'New Customer File',
    href:  '/sales/customer-files/new',
    icon:  <FilePlus size={15} />,
    exact: false,
  },
  {
    label: 'File History',
    href:  '/sales/customer-files/history',
    icon:  <Clock size={15} />,
    exact: false,
  },
  {
    label: 'Audit Log',
    href:  '/sales/customer-files/audit',
    icon:  <ShieldCheck size={15} />,
    exact: false,
  },
]

interface Props {
  children: React.ReactNode
  topBarTitle?: string
}

export function CustomerFileLayout({ children, topBarTitle = 'Customer File Generation' }: Props) {
  const navigate       = useNavigate()
  const { pathname }   = useLocation()

  return (
    <div className="min-h-screen bg-app-bg">
      <TopBar
        title={topBarTitle}
        subtitle="Sales & Booking Management"
        fullWidth
      />

      <div className="flex pt-16 min-h-screen">
        {/* ── Contextual sidebar ──────────────────────────────────── */}
        <aside className="fixed left-0 top-16 h-[calc(100vh-4rem)] w-52 bg-white
                          border-r border-slate-100 flex flex-col z-20 shadow-sm">
          {/* Back to Sales */}
          <button
            onClick={() => navigate('/sales')}
            className="flex items-center gap-2 px-4 py-3 text-sm font-medium
                       text-slate-500 hover:text-slate-800 hover:bg-slate-50
                       transition-colors border-b border-slate-100"
          >
            <ChevronLeft size={15} />
            Sales
          </button>

          {/* Section label */}
          <div className="px-4 pt-4 pb-2">
            <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400">
              Customer Files
            </p>
          </div>

          {/* Nav items */}
          <nav className="flex-1 overflow-y-auto px-2 pb-4 space-y-0.5">
            {NAV.map(item => {
              const active = item.exact
                ? pathname === item.href
                : pathname === item.href || pathname.startsWith(item.href + '/')
              return (
                <button
                  key={item.href}
                  onClick={() => navigate(item.href)}
                  className={cn(
                    'w-full flex items-center gap-2.5 px-3 py-2.5 rounded-lg',
                    'text-sm font-medium text-left transition-colors',
                    active
                      ? 'bg-blue-50 text-blue-700'
                      : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900',
                  )}
                >
                  <span className={cn('shrink-0', active ? 'text-blue-600' : 'text-slate-400')}>
                    {item.icon}
                  </span>
                  {item.label}
                </button>
              )
            })}
          </nav>
        </aside>

        {/* ── Page content ────────────────────────────────────────── */}
        <main className="ml-52 flex-1">
          <div className="p-6 max-w-[1400px]">
            {children}
          </div>
        </main>
      </div>
    </div>
  )
}
