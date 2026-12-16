import { Sidebar } from './Sidebar'
import { TopBar }  from './TopBar'

interface DashboardLayoutProps {
  children: React.ReactNode
  currentPath?: string
  topBarTitle?: string
  topBarSubtitle?: string
  hideSidebar?: boolean
}

export function DashboardLayout({
  children,
  currentPath = '/',
  topBarTitle,
  topBarSubtitle,
  hideSidebar = false,
}: DashboardLayoutProps) {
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
          {children}
        </div>
      </main>
    </div>
  )
}
