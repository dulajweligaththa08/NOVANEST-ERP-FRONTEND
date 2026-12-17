import { Calendar, ChevronRight, ArrowRight } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import {
  CrmIcon, PropertyIcon, SalesIcon, FinanceIcon,
  HRIcon, DocumentsIcon, ReportsIcon, AdminIcon,
} from '@/components/icons'
import { useAuthStore } from '@/stores/authStore'
import { cn } from '@/utils/cn'

// ─── Building illustration (bottom-right decorative card) ──────────────────
function BuildingIllustration() {
  return (
    <svg viewBox="0 0 320 200" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
      {/* Sky */}
      <rect width="320" height="200" fill="url(#sky-grad)" rx="16" />
      {/* Ground */}
      <rect x="0" y="155" width="320" height="45" rx="0" fill="#C7D2FE" opacity="0.4" />
      {/* Trees */}
      <ellipse cx="40" cy="145" rx="18" ry="22" fill="#6EE7B7" opacity="0.7" />
      <rect x="37" y="155" width="6" height="10" fill="#A7F3D0" opacity="0.6" />
      <ellipse cx="280" cy="148" rx="15" ry="18" fill="#6EE7B7" opacity="0.7" />
      <rect x="277" y="156" width="5" height="8" fill="#A7F3D0" opacity="0.6" />
      {/* Back building tall */}
      <rect x="130" y="40" width="60" height="120" rx="3" fill="#C4B5FD" opacity="0.6" />
      <rect x="130" y="40" width="60" height="8" rx="2" fill="#A78BFA" opacity="0.5" />
      {/* Windows back building */}
      {[55,70,85,100,115,130].map((y, i) => (
        <g key={i}>
          <rect x="138" y={y} width="8" height="8" rx="1" fill="#EDE9FE" opacity="0.8" />
          <rect x="150" y={y} width="8" height="8" rx="1" fill="#EDE9FE" opacity="0.8" />
          <rect x="162" y={y} width="8" height="8" rx="1" fill="#EDE9FE" opacity="0.8" />
          <rect x="174" y={y} width="8" height="8" rx="1" fill="#EDE9FE" opacity="0.8" />
        </g>
      ))}
      {/* Front building left */}
      <rect x="60" y="75" width="55" height="85" rx="3" fill="#93C5FD" opacity="0.75" />
      {[82,97,112,127].map((y, i) => (
        <g key={i}>
          <rect x="68" y={y} width="9" height="9" rx="1" fill="#DBEAFE" opacity="0.9" />
          <rect x="81" y={y} width="9" height="9" rx="1" fill="#DBEAFE" opacity="0.9" />
          <rect x="94" y={y} width="9" height="9" rx="1" fill="#DBEAFE" opacity="0.9" />
        </g>
      ))}
      {/* Front building right */}
      <rect x="205" y="68" width="55" height="92" rx="3" fill="#93C5FD" opacity="0.75" />
      {[76,91,106,121,136].map((y, i) => (
        <g key={i}>
          <rect x="213" y={y} width="9" height="9" rx="1" fill="#DBEAFE" opacity="0.9" />
          <rect x="226" y={y} width="9" height="9" rx="1" fill="#DBEAFE" opacity="0.9" />
          <rect x="239" y={y} width="9" height="9" rx="1" fill="#DBEAFE" opacity="0.9" />
        </g>
      ))}
      {/* Road */}
      <rect x="90" y="158" width="140" height="8" rx="2" fill="#A5B4FC" opacity="0.5" />
      <rect x="150" y="161" width="20" height="2" rx="1" fill="white" opacity="0.6" />
      <defs>
        <linearGradient id="sky-grad" x1="0" y1="0" x2="320" y2="200" gradientUnits="userSpaceOnUse">
          <stop stopColor="#EEF2FF" />
          <stop offset="1" stopColor="#E0E7FF" />
        </linearGradient>
      </defs>
    </svg>
  )
}

// ─── Module card data ───────────────────────────────────────────────────────
const MODULES = [
  {
    id: 'crm',
    title: 'CRM & Customer\nManagement',
    icon: <CrmIcon size={44} />,
    features: ['Customer profiles', 'Leads and inquiries', 'Follow-up management', 'Customer document management'],
    href: '/crm',
    bg: 'bg-crm-tint',
    arrowBg: 'bg-crm',
    dotColor: 'bg-crm',
  },
  {
    id: 'property',
    title: 'Property & Project\nManagement',
    icon: <PropertyIcon size={44} />,
    features: ['Projects and buildings', 'Floor and apartment management', 'Apartment availability', 'Pricing and inventory'],
    href: '/properties',
    bg: 'bg-property-tint',
    arrowBg: 'bg-property',
    dotColor: 'bg-property',
  },
  {
    id: 'sales',
    title: 'Sales & Booking\nManagement',
    icon: <SalesIcon size={44} />,
    features: ['Apartment reservations', 'Booking confirmations', 'Sales agreements', 'Customer file generation'],
    href: '/sales',
    bg: 'bg-sales-tint',
    arrowBg: 'bg-sales',
    dotColor: 'bg-sales',
  },
  {
    id: 'finance',
    title: 'Finance &\nAccounting',
    icon: <FinanceIcon size={44} />,
    features: ['Payment tracking', 'Installment management', 'Invoices and receipts', 'Financial reports'],
    href: '/finance',
    bg: 'bg-finance-tint',
    arrowBg: 'bg-finance',
    dotColor: 'bg-finance',
  },
  {
    id: 'hr',
    title: 'HR & Employee\nManagement',
    icon: <HRIcon size={44} />,
    features: ['Employee profiles', 'Attendance and leave', 'Payroll', 'Employee access control'],
    href: '/hr',
    bg: 'bg-hr-tint',
    arrowBg: 'bg-hr',
    dotColor: 'bg-hr',
  },
  {
    id: 'documents',
    title: 'Document\nManagement',
    icon: <DocumentsIcon size={44} />,
    features: ['Customer files', 'Agreements and contracts', 'Document generation', 'PDF storage and tracking'],
    href: '/documents',
    bg: 'bg-documents-tint',
    arrowBg: 'bg-documents',
    dotColor: 'bg-documents',
  },
  {
    id: 'reports',
    title: 'Reports &\nAnalytics',
    icon: <ReportsIcon size={44} />,
    features: ['Sales performance', 'Revenue reports', 'Booking statistics', 'Management dashboard'],
    href: '/reports',
    bg: 'bg-reports-tint',
    arrowBg: 'bg-reports',
    dotColor: 'bg-reports',
  },
  {
    id: 'admin',
    title: 'Admin &\nSettings',
    icon: <AdminIcon size={44} />,
    features: ['User management', 'Roles & permissions', 'Audit log', 'System settings'],
    href: '/admin',
    bg: 'bg-admin-tint',
    arrowBg: 'bg-admin',
    dotColor: 'bg-admin',
  },
]

// ─── Module Card ────────────────────────────────────────────────────────────
interface ModuleCardProps {
  title: string
  icon: React.ReactNode
  features: string[]
  href: string
  bg: string
  arrowBg: string
  dotColor: string
}

function ModuleCard({ title, icon, features, href, bg, arrowBg, dotColor }: ModuleCardProps) {
  const navigate = useNavigate()

  return (
    <div
      role="button"
      tabIndex={0}
      onClick={() => navigate(href)}
      onKeyDown={e => e.key === 'Enter' && navigate(href)}
      className={cn(
        'module-card group flex flex-col h-full cursor-pointer',
        bg,
      )}
    >
      {/* Icon */}
      <div className="mb-3 self-center">
        {icon}
      </div>

      {/* Title */}
      <h3 className="text-center font-bold text-slate-800 text-[13.5px] leading-snug mb-3 whitespace-pre-line">
        {title}
      </h3>

      {/* Feature list */}
      <ul className="space-y-1 flex-1 mb-4">
        {features.map((f) => (
          <li key={f} className="flex items-start gap-2 text-[12px] text-slate-600">
            <span className={cn('w-1.5 h-1.5 rounded-full mt-[4px] shrink-0', dotColor)} />
            {f}
          </li>
        ))}
      </ul>

      {/* Arrow button */}
      <div className="flex justify-end mt-auto">
        <div className={cn(
          'module-card-arrow w-8 h-8 shadow-sm flex items-center justify-center rounded-full',
          'group-hover:scale-110 transition-transform duration-150',
          arrowBg,
        )}>
          <ArrowRight size={14} className="text-white" />
        </div>
      </div>
    </div>
  )
}

// ─── Dashboard Page ─────────────────────────────────────────────────────────
export function DashboardPage() {
  const isVisible = useAuthStore(s => s.isVisible)
  const visibleModules = MODULES.filter(m => isVisible('dashboard', m.id))

  return (
    <div className="space-y-6">
      {/* Page header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 grid grid-cols-2 gap-0.5 p-1">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="rounded-sm bg-blue-500" />
            ))}
          </div>
          <h2 className="text-2xl font-bold text-slate-800">Dashboard</h2>
        </div>

        <button className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-lg
                           text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors shadow-sm">
          <Calendar size={15} className="text-slate-500" />
          <span>This Month</span>
          <ChevronRight size={14} className="text-slate-400 rotate-90" />
        </button>
      </div>

      {/* Module card grid: 4 cols, up to 2 rows of 4 */}
      <div className="grid grid-cols-4 gap-5">
        {visibleModules.slice(0, 4).map((m) => (
          <ModuleCard key={m.id} {...m} />
        ))}
      </div>

      {visibleModules.length > 4 && (
        <div className="grid grid-cols-4 gap-5">
          {visibleModules.slice(4, 8).map((m) => (
            <ModuleCard key={m.id} {...m} />
          ))}
          {/* Fill remaining slots with the building illustration */}
          {visibleModules.slice(4).length < 4 && (
            <div className="rounded-2xl overflow-hidden shadow-card border border-slate-100 min-h-[220px]">
              <BuildingIllustration />
            </div>
          )}
        </div>
      )}

      {/* If 4 or fewer modules, show illustration beside them */}
      {visibleModules.length <= 4 && visibleModules.length > 0 && (
        <div className="grid grid-cols-4 gap-5">
          <div className="rounded-2xl overflow-hidden shadow-card border border-slate-100 min-h-[220px]">
            <BuildingIllustration />
          </div>
        </div>
      )}
    </div>
  )
}
