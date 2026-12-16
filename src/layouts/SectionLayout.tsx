/**
 * SectionLayout — used on working pages (Level 3).
 * Renders a narrow contextual sidebar containing only links
 * relevant to the current module section, plus the top bar.
 *
 * Usage:
 *   <SectionLayout module="sales" currentPath="/sales/customer-files">
 *     <CustomerFileWizard />
 *   </SectionLayout>
 */
import { useNavigate, useLocation } from 'react-router-dom'
import { ChevronLeft } from 'lucide-react'
import { TopBar } from './TopBar'
import { cn } from '@/utils/cn'

export interface SectionNavItem {
  label: string
  href: string
  icon?: React.ReactNode
}

export interface SectionLayoutProps {
  children: React.ReactNode
  /** Section title shown at the top of the contextual sidebar */
  sectionTitle: string
  /** Nav items for this section */
  navItems: SectionNavItem[]
  /** The parent module route — Back button returns here */
  parentHref: string
  /** Top bar title / subtitle */
  topBarTitle?: string
  topBarSubtitle?: string
}

export function SectionLayout({
  children,
  sectionTitle,
  navItems,
  parentHref,
  topBarTitle,
  topBarSubtitle,
}: SectionLayoutProps) {
  const navigate  = useNavigate()
  const { pathname } = useLocation()

  return (
    <div className="min-h-screen bg-app-bg">
      {/* Top bar — full width (no main sidebar) */}
      <TopBar title={topBarTitle} subtitle={topBarSubtitle} fullWidth />

      <div className="flex pt-16 min-h-screen">
        {/* ── Contextual sidebar ─────────────────────────────────────── */}
        <aside className="fixed left-0 top-16 h-[calc(100vh-4rem)] w-52 bg-white border-r border-slate-100 flex flex-col z-20 shadow-sm">
          {/* Back button */}
          <button
            onClick={() => navigate(parentHref)}
            className="flex items-center gap-2 px-4 py-3 text-sm font-medium text-slate-500
                       hover:text-slate-800 hover:bg-slate-50 transition-colors border-b border-slate-100"
          >
            <ChevronLeft size={15} />
            Back
          </button>

          {/* Section label */}
          <div className="px-4 pt-4 pb-2">
            <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400">
              {sectionTitle}
            </p>
          </div>

          {/* Nav items */}
          <nav className="flex-1 overflow-y-auto px-2 pb-4 space-y-0.5">
            {navItems.map(item => {
              const active = pathname === item.href ||
                pathname.startsWith(item.href + '/')
              return (
                <button
                  key={item.href}
                  onClick={() => navigate(item.href)}
                  className={cn(
                    'w-full flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-sm font-medium',
                    'transition-colors text-left',
                    active
                      ? 'bg-blue-50 text-blue-700'
                      : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900',
                  )}
                >
                  {item.icon && (
                    <span className={cn('shrink-0', active ? 'text-blue-600' : 'text-slate-400')}>
                      {item.icon}
                    </span>
                  )}
                  {item.label}
                </button>
              )
            })}
          </nav>
        </aside>

        {/* ── Main content ──────────────────────────────────────────── */}
        <main className="ml-52 flex-1 min-h-[calc(100vh-4rem)]">
          <div className="p-6 max-w-[1400px]">
            {children}
          </div>
        </main>
      </div>
    </div>
  )
}
