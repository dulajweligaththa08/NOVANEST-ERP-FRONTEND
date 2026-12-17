import { useNavigate } from 'react-router-dom'
import { ChevronLeft } from 'lucide-react'
import { Sidebar } from './Sidebar'
import { TopBar }  from './TopBar'

interface DashboardLayoutProps {
  children: React.ReactNode
  currentPath?: string
  topBarTitle?: string
  topBarSubtitle?: string
  hideSidebar?: boolean
  /** When set, a Back button is shown above the page content */
  backHref?: string
}

export function DashboardLayout({
  children,
  currentPath = '/',
  topBarTitle,
  topBarSubtitle,
  hideSidebar = false,
  backHref,
}: DashboardLayoutProps) {
  const navigate = useNavigate()

  return (
    <div className="min-h-screen bg-app-bg">
      {!hideSidebar && <Sidebar currentPath={currentPath} />}
      <TopBar
        title={topBarTitle}
        subtitle={topBarSubtitle}
        fullWidth={hideSidebar}
      />
      <main className={hideSidebar ? 'pt-16 min-h-screen' : 'ml-60 pt-16 min-h-screen'}>
        <div className="p-6 max-w-[1400px] mx-auto">
          {backHref && (
            <button
              onClick={() => navigate(backHref)}
              className="inline-flex items-center gap-1.5 mb-5 text-sm font-medium text-slate-500
                         hover:text-slate-800 transition-colors"
            >
              <ChevronLeft size={15} />
              Back
            </button>
          )}
          {children}
        </div>
      </main>
    </div>
  )
}
