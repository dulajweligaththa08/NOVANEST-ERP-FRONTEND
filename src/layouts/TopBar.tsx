import { Bell, ChevronDown, Search } from 'lucide-react'
import { cn } from '@/utils/cn'

interface TopBarProps {
  title?: string
  subtitle?: string
  /** When true the bar spans the full viewport (no sidebar offset) */
  fullWidth?: boolean
}

export function TopBar({
  title = 'Welcome, Admin',
  subtitle = "Here's an overview of your ERP system",
  fullWidth = false,
}: TopBarProps) {
  return (
    <header
      className={cn(
        'fixed top-0 right-0 h-16 bg-white border-b border-slate-100 z-20',
        'flex items-center px-6 gap-4 shadow-sm',
        fullWidth ? 'left-0' : 'left-60',
      )}
    >
      {/* Logo area — only visible when sidebar is hidden */}
      {fullWidth && (
        <div className="flex items-center mr-4 shrink-0">
          <img
            src="/logo.png"
            alt="NovaNest Properties"
            className="h-9 w-auto object-contain"
          />
        </div>
      )}

      {/* Welcome text */}
      <div className="flex-1 min-w-0">
        <h1 className="text-sm font-semibold text-slate-800 leading-tight truncate">{title}</h1>
        <p className="text-xs text-slate-400 leading-tight truncate">{subtitle}</p>
      </div>

      {/* Right: search, bell, avatar */}
      <div className="flex items-center gap-3 shrink-0">
        {/* Global search */}
        <div className="relative hidden md:block">
          <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder="Search..."
            className="pl-9 pr-4 py-1.5 text-sm bg-slate-50 border border-slate-200 rounded-lg
                       w-52 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent
                       placeholder:text-slate-400"
          />
        </div>

        {/* Notification bell */}
        <button className="relative w-9 h-9 flex items-center justify-center rounded-lg hover:bg-slate-50 transition-colors">
          <Bell size={18} className="text-slate-500" />
          <span className="absolute top-1.5 right-1.5 w-4 h-4 rounded-full bg-red-500 text-white text-[9px] font-bold flex items-center justify-center leading-none">
            3
          </span>
        </button>

        {/* Avatar + dropdown */}
        <button className="flex items-center gap-2 pl-1 pr-2 py-1 rounded-lg hover:bg-slate-50 transition-colors">
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center">
            <span className="text-white text-xs font-semibold">AD</span>
          </div>
          <ChevronDown size={14} className="text-slate-400" />
        </button>
      </div>
    </header>
  )
}
