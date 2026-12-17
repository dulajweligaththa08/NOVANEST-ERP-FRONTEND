/**
 * Contextual nav items for each module section.
 * Used by SectionLayout on working pages (Level 3).
 */
import {
  CalendarCheck, CheckCircle2, FileText, FolderKanban,
  Users, Target, MessageSquare, FileUser,
  Building2, Grid2X2, Tag,
  CreditCard, Receipt, LayoutList, Landmark,
  UserCog, CalendarDays, Umbrella, Banknote,
  FolderOpen, ShieldCheck,
  BarChart3, TrendingUp, AlertCircle, UserCheck,
  Users2, KeyRound, ClipboardList, Settings2,
} from 'lucide-react'
import type { SectionNavItem } from './SectionLayout'

export const SECTION_NAVS: Record<string, {
  title: string
  parentHref: string
  items: SectionNavItem[]
}> = {
  sales: {
    title: 'Sales & Bookings',
    parentHref: '/sales',
    items: [
      { label: 'Apartment Reservations', href: '/sales/bookings/reservations', icon: <CalendarCheck size={15} /> },
      { label: 'Booking Confirmations',  href: '/sales/bookings/confirmations', icon: <CheckCircle2 size={15} /> },
      { label: 'Sales Agreements',       href: '/sales/agreements',             icon: <FileText size={15} /> },
      { label: 'Customer Files',         href: '/sales/customer-files',         icon: <FolderKanban size={15} /> },
    ],
  },

  crm: {
    title: 'CRM',
    parentHref: '/crm',
    items: [
      { label: 'Customers',  href: '/crm/customers', icon: <Users size={15} /> },
      { label: 'Leads',      href: '/crm/leads',     icon: <Target size={15} /> },
      { label: 'Follow-ups', href: '/crm/followups', icon: <MessageSquare size={15} /> },
      { label: 'Documents',  href: '/crm/documents', icon: <FileUser size={15} /> },
    ],
  },

  properties: {
    title: 'Properties',
    parentHref: '/properties',
    items: [
      { label: 'Projects',     href: '/properties/projects',     icon: <Building2 size={15} /> },
      { label: 'Availability', href: '/properties/availability', icon: <Grid2X2 size={15} /> },
      { label: 'Pricing',      href: '/properties/pricing',      icon: <Tag size={15} /> },
    ],
  },

  finance: {
    title: 'Finance & Accounting',
    parentHref: '/finance',
    items: [
      { label: 'Payments',      href: '/finance/payments',      icon: <CreditCard size={15} /> },
      { label: 'Invoices',      href: '/finance/invoices',      icon: <Receipt size={15} /> },
      { label: 'Installments',  href: '/finance/installments',  icon: <LayoutList size={15} /> },
      { label: 'Bank Accounts', href: '/finance/bank-accounts', icon: <Landmark size={15} /> },
    ],
  },

  hr: {
    title: 'HR & Employees',
    parentHref: '/hr',
    items: [
      { label: 'Employees',  href: '/hr/employees',  icon: <UserCog size={15} /> },
      { label: 'Attendance', href: '/hr/attendance', icon: <CalendarDays size={15} /> },
      { label: 'Leave',      href: '/hr/leave',      icon: <Umbrella size={15} /> },
      { label: 'Payroll',    href: '/hr/payroll',    icon: <Banknote size={15} /> },
    ],
  },

  documents: {
    title: 'Document Management',
    parentHref: '/documents',
    items: [
      { label: 'Library',      href: '/documents/library',      icon: <FolderOpen size={15} /> },
      { label: 'Verification', href: '/documents/verification', icon: <ShieldCheck size={15} /> },
    ],
  },

  reports: {
    title: 'Reports & Analytics',
    parentHref: '/reports',
    items: [
      { label: 'Sales Report',      href: '/reports/sales',       icon: <BarChart3 size={15} /> },
      { label: 'Revenue',           href: '/reports/revenue',     icon: <TrendingUp size={15} /> },
      { label: 'Arrears',           href: '/reports/arrears',     icon: <AlertCircle size={15} /> },
      { label: 'Rep Performance',   href: '/reports/performance', icon: <UserCheck size={15} /> },
    ],
  },

  admin: {
    title: 'Admin & Settings',
    parentHref: '/admin',
    items: [
      { label: 'User Management',    href: '/admin/users',           icon: <Users2 size={15} /> },
      { label: 'Roles & Permissions',href: '/admin/roles',           icon: <KeyRound size={15} /> },
      { label: 'Audit Log',          href: '/admin/audit-log',       icon: <ClipboardList size={15} /> },
      { label: 'System Settings',    href: '/admin/settings',        icon: <Settings2 size={15} /> },
    ],
  },
}
