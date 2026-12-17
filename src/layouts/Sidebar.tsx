import {
  LayoutDashboard, Users, Building2, CalendarCheck,
  DollarSign, UserCog, FolderOpen, BarChart3,
  ShieldCheck, ChevronRight,
} from 'lucide-react'
import { cn } from '@/utils/cn'

interface NavItem {
  label: string
  icon: React.ReactNode
  href: string
  children?: { label: string; href: string }[]
}

const NAV: NavItem[] = [
  { label: 'Dashboard',              icon: <LayoutDashboard size={18} />, href: '/' },
  {
    label: 'CRM',                    icon: <Users size={18} />,           href: '/crm',
    children: [
      { label: 'Customers',    href: '/crm/customers' },
      { label: 'Leads',        href: '/crm/leads' },
      { label: 'Follow-ups',   href: '/crm/followups' },
    ],
  },
  {
    label: 'Properties',             icon: <Building2 size={18} />,       href: '/properties',
    children: [
      { label: 'Projects',         href: '/properties/projects' },
      { label: 'Availability',     href: '/properties/availability' },
      { label: 'Pricing',          href: '/properties/pricing' },
    ],
  },
  {
    label: 'Sales',                  icon: <CalendarCheck size={18} />,   href: '/sales',
    children: [
      { label: 'Bookings',         href: '/sales/bookings' },
      { label: 'Agreements',       href: '/sales/agreements' },
      { label: 'Customer Files',   href: '/sales/customer-files' },
    ],
  },
  {
    label: 'Finance',                icon: <DollarSign size={18} />,      href: '/finance',
    children: [
      { label: 'Payments',         href: '/finance/payments' },
      { label: 'Invoices',         href: '/finance/invoices' },
      { label: 'Installments',     href: '/finance/installments' },
    ],
  },
  {
    label: 'HR',                     icon: <UserCog size={18} />,         href: '/hr',
    children: [
      { label: 'Employees',        href: '/hr/employees' },
      { label: 'Attendance',       href: '/hr/attendance' },
      { label: 'Leave',            href: '/hr/leave' },
      { label: 'Payroll',          href: '/hr/payroll' },
    ],
  },
  {
    label: 'Documents',              icon: <FolderOpen size={18} />,      href: '/documents',
    children: [
      { label: 'Library',          href: '/documents/library' },
      { label: 'Verification',     href: '/documents/verification' },
    ],
  },
  {
    label: 'Reports',                icon: <BarChart3 size={18} />,       href: '/reports',
    children: [
      { label: 'Sales Report',     href: '/reports/sales' },
      { label: 'Revenue',          href: '/reports/revenue' },
      { label: 'Arrears',          href: '/reports/arrears' },
    ],
  },
  {
    label: 'Admin',                  icon: <ShieldCheck size={18} />,     href: '/admin',
    children: [
      { label: 'User Management',    href: '/admin/users' },
      { label: 'Roles & Permissions',href: '/admin/roles' },
      { label: 'Audit Log',          href: '/admin/audit-log' },
      { label: 'System Settings',    href: '/admin/settings' },
    ],
  },
]

interface SidebarProps {
  currentPath?: string
}

export function Sidebar({ currentPath = '/' }: SidebarProps) {
  return (
    <aside className="fixed left-0 top-0 h-screen w-60 bg-white border-r border-slate-100 flex flex-col z-30 shadow-sm">
      {/* Logo */}
      <div className="flex items-center gap-3 px-4 h-16 border-b border-slate-100 shrink-0">
        <img
          src="/logo.png"
          alt="NovaNest Properties"
          className="h-9 w-auto object-contain"
        />
      </div>

      {/* Nav */}
      <nav className="flex-1 overflow-y-auto py-4 px-3 space-y-0.5">
        {NAV.map((item) => {
          const isActive = currentPath === item.href ||
            (item.href !== '/' && currentPath.startsWith(item.href))
          const hasChildren = item.children && item.children.length > 0

          return (
            <div key={item.href}>
              <div
                className={cn(
                  'sidebar-item group',
                  isActive && 'sidebar-item-active'
                )}
              >
                <span className={cn('shrink-0', isActive ? 'text-blue-600' : 'text-slate-400')}>
                  {item.icon}
                </span>
                <span className="flex-1 text-sm">{item.label}</span>
                {hasChildren && (
                  <ChevronRight
                    size={14}
                    className={cn(
                      'text-slate-300 transition-transform',
                      isActive && 'rotate-90 text-blue-400'
                    )}
                  />
                )}
              </div>

              {/* Sub-items — show when parent is active */}
              {hasChildren && isActive && (
                <div className="ml-6 mt-0.5 space-y-0.5 border-l border-slate-100 pl-3">
                  {item.children!.map((child) => (
                    <div
                      key={child.href}
                      className={cn(
                        'py-2 px-2 text-sm rounded-md cursor-pointer transition-colors',
                        currentPath === child.href
                          ? 'text-blue-700 font-medium bg-blue-50'
                          : 'text-slate-500 hover:text-slate-800 hover:bg-slate-50'
                      )}
                    >
                      {child.label}
                    </div>
                  ))}
                </div>
              )}
            </div>
          )
        })}
      </nav>

      {/* Bottom user stub */}
      <div className="px-3 pb-4 pt-2 border-t border-slate-100 shrink-0">
        <div className="flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-slate-50 cursor-pointer">
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center shrink-0">
            <span className="text-white text-xs font-semibold">AD</span>
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-slate-700 truncate">Admin User</p>
            <p className="text-[11px] text-slate-400 truncate">Super Admin</p>
          </div>
        </div>
      </div>
    </aside>
  )
}
