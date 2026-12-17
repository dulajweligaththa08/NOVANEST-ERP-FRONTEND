import { Routes, Route, Navigate, Outlet } from 'react-router-dom'
import { DashboardLayout }        from '@/layouts/DashboardLayout'
import { SectionLayout }          from '@/layouts/SectionLayout'
import { SECTION_NAVS }           from '@/layouts/sectionNavs'
import { RequireAuth, RequirePermission } from '@/app/RequireAuth'
import { LoginPage }              from '@/modules/auth/LoginPage'
import { DashboardPage }          from '@/modules/dashboard/DashboardPage'
import { BookingsPage }           from '@/modules/bookings/BookingsPage'
import { CustomerFileLayout }     from '@/modules/customer-files/CustomerFileLayout'
import { CustomerFileDashboard }  from '@/modules/customer-files/CustomerFileDashboard'
import { CustomerFileWizard }     from '@/modules/customer-files/CustomerFileWizard'
import { CustomerFileHistory }    from '@/modules/customer-files/CustomerFileHistory'
import { CustomerFileAuditLog }   from '@/modules/customer-files/CustomerFileAuditLog'
import { AdminPage }              from '@/modules/admin/AdminPage'
import { UsersPage }              from '@/modules/admin/UsersPage'
import { RolesPage }              from '@/modules/admin/RolesPage'
import { AuditLogPage }           from '@/modules/admin/AuditLogPage'
import { SystemSettingsPage }     from '@/modules/admin/SystemSettingsPage'

// ── Placeholder for pages not yet built ──────────────────────────────────────
function PlaceholderPage({ title }: { title: string }) {
  return (
    <div className="flex items-center justify-center h-64">
      <div className="text-center">
        <p className="text-slate-400 text-sm">Coming soon</p>
        <p className="text-slate-600 font-semibold mt-1">{title}</p>
      </div>
    </div>
  )
}

// ── Module landing page wrapper (no sidebar) ──────────────────────────────────
function ModuleLanding({
  title, subtitle, children,
}: {
  title: string
  subtitle: string
  children: React.ReactNode
}) {
  return (
    <DashboardLayout
      topBarTitle={title}
      topBarSubtitle={subtitle}
      hideSidebar
      backHref="/"
    >
      {children}
    </DashboardLayout>
  )
}

// ── Working page wrapper (contextual sidebar) ─────────────────────────────────
function WorkingPage({
  section,
  topBarTitle,
  topBarSubtitle,
  children,
}: {
  section: keyof typeof SECTION_NAVS
  topBarTitle: string
  topBarSubtitle?: string
  children: React.ReactNode
}) {
  const nav = SECTION_NAVS[section]
  return (
    <SectionLayout
      sectionTitle={nav.title}
      navItems={nav.items}
      parentHref={nav.parentHref}
      topBarTitle={topBarTitle}
      topBarSubtitle={topBarSubtitle}
    >
      {children}
    </SectionLayout>
  )
}

// ─────────────────────────────────────────────────────────────────────────────
export default function App() {
  return (
    <Routes>

      {/* ── Public ─────────────────────────────────────────────────────── */}
      <Route path="/login" element={<LoginPage />} />

      {/* ── All protected routes ────────────────────────────────────────── */}
      <Route element={<RequireAuth><Outlet /></RequireAuth>}>

      {/* ── Level 1: Dashboard ─────────────────────────────────────────── */}
      <Route
        path="/"
        element={
          <DashboardLayout
            topBarTitle="Welcome, Admin"
            topBarSubtitle="Here's an overview of your ERP system"
            hideSidebar
          >
            <DashboardPage />
          </DashboardLayout>
        }
      />

      {/* ── Level 2: Module landing pages (no sidebar) ─────────────────── */}
      <Route path="/sales" element={
        <ModuleLanding title="Sales & Booking Management" subtitle="Reservations, confirmations, agreements and customer files">
          <BookingsPage />
        </ModuleLanding>
      } />

      <Route path="/crm" element={
        <ModuleLanding title="CRM & Customer Management" subtitle="Customers, leads and follow-ups">
          <PlaceholderPage title="CRM — coming soon" />
        </ModuleLanding>
      } />

      <Route path="/properties" element={
        <ModuleLanding title="Property & Project Management" subtitle="Projects, availability and pricing">
          <PlaceholderPage title="Properties — coming soon" />
        </ModuleLanding>
      } />

      <Route path="/finance" element={
        <ModuleLanding title="Finance & Accounting" subtitle="Payments, invoices and installments">
          <PlaceholderPage title="Finance — coming soon" />
        </ModuleLanding>
      } />

      <Route path="/hr" element={
        <ModuleLanding title="HR & Employee Management" subtitle="Employees, attendance, leave and payroll">
          <PlaceholderPage title="HR — coming soon" />
        </ModuleLanding>
      } />

      <Route path="/documents" element={
        <ModuleLanding title="Document Management" subtitle="Library and verification">
          <PlaceholderPage title="Documents — coming soon" />
        </ModuleLanding>
      } />

      <Route path="/reports" element={
        <ModuleLanding title="Reports & Analytics" subtitle="Sales, revenue, arrears and performance">
          <PlaceholderPage title="Reports — coming soon" />
        </ModuleLanding>
      } />

      <Route path="/settings" element={
        <ModuleLanding title="Settings" subtitle="Users, roles and system configuration">
          <PlaceholderPage title="Settings — coming soon" />
        </ModuleLanding>
      } />
      {/* ── Admin section (requires admin:access permission) ───────────────────── */}
      <Route element={<RequirePermission permission="admin:access"><Outlet /></RequirePermission>}>
        <Route path="/admin" element={
          <ModuleLanding title="Admin & Settings" subtitle="Users, roles, permissions, audit logs and system configuration">
            <AdminPage />
          </ModuleLanding>
        } />
        <Route path="/admin/users" element={
          <WorkingPage section="admin" topBarTitle="User Management" topBarSubtitle="Admin & Settings">
            <UsersPage />
          </WorkingPage>
        } />
        <Route path="/admin/roles" element={
          <WorkingPage section="admin" topBarTitle="Roles & Permissions" topBarSubtitle="Admin & Settings">
            <RolesPage />
          </WorkingPage>
        } />
        <Route path="/admin/audit-log" element={
          <WorkingPage section="admin" topBarTitle="Audit Log" topBarSubtitle="Admin & Settings">
            <AuditLogPage />
          </WorkingPage>
        } />
        <Route path="/admin/settings" element={
          <WorkingPage section="admin" topBarTitle="System Settings" topBarSubtitle="Admin & Settings">
            <SystemSettingsPage />
          </WorkingPage>
        } />
      </Route>

      {/* ── Level 3: Working pages (contextual sidebar) ─────────────────── */}

      {/* Sales working pages */}
      <Route path="/sales/customer-files" element={
        <CustomerFileLayout topBarTitle="Customer File Generation">
          <CustomerFileDashboard />
        </CustomerFileLayout>
      } />
      <Route path="/sales/customer-files/new" element={
        <CustomerFileLayout topBarTitle="New Customer File">
          <CustomerFileWizard />
        </CustomerFileLayout>
      } />
      <Route path="/sales/customer-files/history" element={
        <CustomerFileLayout topBarTitle="File History">
          <CustomerFileHistory />
        </CustomerFileLayout>
      } />
      <Route path="/sales/customer-files/audit" element={
        <CustomerFileLayout topBarTitle="Audit Log">
          <CustomerFileAuditLog />
        </CustomerFileLayout>
      } />

      <Route path="/sales/agreements" element={
        <WorkingPage section="sales" topBarTitle="Sales Agreements" topBarSubtitle="Sales & Booking Management">
          <PlaceholderPage title="Sales Agreements — coming soon" />
        </WorkingPage>
      } />

      <Route path="/sales/bookings/reservations" element={
        <WorkingPage section="sales" topBarTitle="Apartment Reservations" topBarSubtitle="Sales & Booking Management">
          <PlaceholderPage title="Apartment Reservations — coming soon" />
        </WorkingPage>
      } />

      <Route path="/sales/bookings/confirmations" element={
        <WorkingPage section="sales" topBarTitle="Booking Confirmations" topBarSubtitle="Sales & Booking Management">
          <PlaceholderPage title="Booking Confirmations — coming soon" />
        </WorkingPage>
      } />

      {/* CRM working pages */}
      <Route path="/crm/customers" element={
        <WorkingPage section="crm" topBarTitle="Customers" topBarSubtitle="CRM & Customer Management">
          <PlaceholderPage title="Customers — coming soon" />
        </WorkingPage>
      } />
      <Route path="/crm/leads" element={
        <WorkingPage section="crm" topBarTitle="Leads" topBarSubtitle="CRM & Customer Management">
          <PlaceholderPage title="Leads — coming soon" />
        </WorkingPage>
      } />
      <Route path="/crm/followups" element={
        <WorkingPage section="crm" topBarTitle="Follow-ups" topBarSubtitle="CRM & Customer Management">
          <PlaceholderPage title="Follow-ups — coming soon" />
        </WorkingPage>
      } />
      <Route path="/crm/documents" element={
        <WorkingPage section="crm" topBarTitle="Customer Documents" topBarSubtitle="CRM & Customer Management">
          <PlaceholderPage title="Customer Documents — coming soon" />
        </WorkingPage>
      } />

      {/* Properties working pages */}
      <Route path="/properties/projects" element={
        <WorkingPage section="properties" topBarTitle="Projects" topBarSubtitle="Property & Project Management">
          <PlaceholderPage title="Projects — coming soon" />
        </WorkingPage>
      } />
      <Route path="/properties/availability" element={
        <WorkingPage section="properties" topBarTitle="Availability Matrix" topBarSubtitle="Property & Project Management">
          <PlaceholderPage title="Availability Matrix — coming soon" />
        </WorkingPage>
      } />
      <Route path="/properties/pricing" element={
        <WorkingPage section="properties" topBarTitle="Pricing" topBarSubtitle="Property & Project Management">
          <PlaceholderPage title="Pricing — coming soon" />
        </WorkingPage>
      } />

      {/* Finance working pages */}
      <Route path="/finance/payments" element={
        <WorkingPage section="finance" topBarTitle="Payments" topBarSubtitle="Finance & Accounting">
          <PlaceholderPage title="Payments — coming soon" />
        </WorkingPage>
      } />
      <Route path="/finance/invoices" element={
        <WorkingPage section="finance" topBarTitle="Invoices" topBarSubtitle="Finance & Accounting">
          <PlaceholderPage title="Invoices — coming soon" />
        </WorkingPage>
      } />
      <Route path="/finance/installments" element={
        <WorkingPage section="finance" topBarTitle="Installments" topBarSubtitle="Finance & Accounting">
          <PlaceholderPage title="Installments — coming soon" />
        </WorkingPage>
      } />
      <Route path="/finance/bank-accounts" element={
        <WorkingPage section="finance" topBarTitle="Bank Accounts" topBarSubtitle="Finance & Accounting">
          <PlaceholderPage title="Bank Accounts — coming soon" />
        </WorkingPage>
      } />

      {/* HR working pages */}
      <Route path="/hr/employees" element={
        <WorkingPage section="hr" topBarTitle="Employees" topBarSubtitle="HR & Employee Management">
          <PlaceholderPage title="Employees — coming soon" />
        </WorkingPage>
      } />
      <Route path="/hr/attendance" element={
        <WorkingPage section="hr" topBarTitle="Attendance" topBarSubtitle="HR & Employee Management">
          <PlaceholderPage title="Attendance — coming soon" />
        </WorkingPage>
      } />
      <Route path="/hr/leave" element={
        <WorkingPage section="hr" topBarTitle="Leave" topBarSubtitle="HR & Employee Management">
          <PlaceholderPage title="Leave — coming soon" />
        </WorkingPage>
      } />
      <Route path="/hr/payroll" element={
        <WorkingPage section="hr" topBarTitle="Payroll" topBarSubtitle="HR & Employee Management">
          <PlaceholderPage title="Payroll — coming soon" />
        </WorkingPage>
      } />

      {/* Documents working pages */}
      <Route path="/documents/library" element={
        <WorkingPage section="documents" topBarTitle="Document Library" topBarSubtitle="Document Management">
          <PlaceholderPage title="Document Library — coming soon" />
        </WorkingPage>
      } />
      <Route path="/documents/verification" element={
        <WorkingPage section="documents" topBarTitle="Pending Verification" topBarSubtitle="Document Management">
          <PlaceholderPage title="Verification Queue — coming soon" />
        </WorkingPage>
      } />

      {/* Reports working pages */}
      <Route path="/reports/sales" element={
        <WorkingPage section="reports" topBarTitle="Sales Report" topBarSubtitle="Reports & Analytics">
          <PlaceholderPage title="Sales Report — coming soon" />
        </WorkingPage>
      } />
      <Route path="/reports/revenue" element={
        <WorkingPage section="reports" topBarTitle="Revenue" topBarSubtitle="Reports & Analytics">
          <PlaceholderPage title="Revenue Report — coming soon" />
        </WorkingPage>
      } />
      <Route path="/reports/arrears" element={
        <WorkingPage section="reports" topBarTitle="Arrears" topBarSubtitle="Reports & Analytics">
          <PlaceholderPage title="Arrears Report — coming soon" />
        </WorkingPage>
      } />
      <Route path="/reports/performance" element={
        <WorkingPage section="reports" topBarTitle="Rep Performance" topBarSubtitle="Reports & Analytics">
          <PlaceholderPage title="Rep Performance — coming soon" />
        </WorkingPage>
      } />

      {/* Fallback */}
      <Route path="*" element={<Navigate to="/" replace />} />

      </Route> {/* end RequireAuth */}
    </Routes>
  )
}
