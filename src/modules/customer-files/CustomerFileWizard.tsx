import { useState, useRef } from 'react'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import {
  ChevronRight, ChevronLeft, Printer, Eye, EyeOff,
  User, Building2, CreditCard, FileCheck,
  CheckCircle2, Loader2, Save,
} from 'lucide-react'
import { cn } from '@/utils/cn'
import { type CustomerFileData, emptyCustomerFileData } from './types'
import { createCustomerFile } from '@/services/api/customerFiles'
import { FM001_Checklist }        from './forms/FM001_Checklist'
import { FM002_KYC }              from './forms/FM002_KYC'
import { FM003_SalesApplication } from './forms/FM003_SalesApplication'
import { FM004_DiscountApproval } from './forms/FM004_DiscountApproval'
import { FM005_InstructionSheet } from './forms/FM005_InstructionSheet'

// ─── Steps ───────────────────────────────────────────────────────────────────
const STEPS = [
  { id: 'customer',  label: 'Customer Details',   icon: <User size={16} /> },
  { id: 'property',  label: 'Property & Pricing', icon: <Building2 size={16} /> },
  { id: 'payment',   label: 'Payment Details',    icon: <CreditCard size={16} /> },
  { id: 'checklist', label: 'Document Checklist', icon: <FileCheck size={16} /> },
]

// ─── Shared input styles ──────────────────────────────────────────────────────
const inp = 'w-full border border-slate-200 rounded-lg px-3 py-2 text-sm text-slate-800 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent placeholder:text-slate-400'
const lbl = 'block text-xs font-semibold text-slate-600 mb-1'
const sel = inp + ' cursor-pointer'

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <label className={lbl}>{label}</label>
      {children}
    </div>
  )
}
function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <div className="col-span-2 mt-2 pb-1 border-b border-slate-200">
      <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider">{children}</h4>
    </div>
  )
}

// ─── Step 1: Customer Details ─────────────────────────────────────────────────
function StepCustomer({ data, onChange }: { data: CustomerFileData; onChange: (d: Partial<CustomerFileData>) => void }) {
  const f = (field: keyof CustomerFileData) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => onChange({ [field]: e.target.value })

  return (
    <div className="grid grid-cols-2 gap-4">
      <SectionTitle>Personal Details</SectionTitle>
      <Field label="Full Name (as per NIC/Passport) *">
        <input className={inp} value={data.fullName} onChange={f('fullName')} placeholder="e.g. Kasun Perera" />
      </Field>
      <Field label="NIC / Passport No. *">
        <input className={inp} value={data.nicPassport} onChange={f('nicPassport')} placeholder="e.g. 199012345678" />
      </Field>
      <Field label="Date of Birth">
        <input className={inp} type="date" value={data.dob} onChange={f('dob')} />
      </Field>
      <Field label="Nationality">
        <input className={inp} value={data.nationality} onChange={f('nationality')} placeholder="Sri Lankan" />
      </Field>
      <Field label="Marital Status">
        <select className={sel} value={data.maritalStatus} onChange={f('maritalStatus')}>
          <option value="">Select…</option>
          {['Single','Married','Divorced','Widowed'].map(s => <option key={s}>{s}</option>)}
        </select>
      </Field>
      <Field label="Mobile No. *">
        <input className={inp} value={data.mobileNo} onChange={f('mobileNo')} placeholder="+94 77 000 0000" />
      </Field>
      <Field label="Email Address">
        <input className={inp} type="email" value={data.email} onChange={f('email')} placeholder="kasun@email.com" />
      </Field>
      <div />
      <Field label="Permanent Address">
        <input className={inp} value={data.permanentAddress} onChange={f('permanentAddress')} placeholder="No. 10, Galle Road, Colombo 03" />
      </Field>
      <Field label="Correspondence Address (if different)">
        <input className={inp} value={data.correspondenceAddress} onChange={f('correspondenceAddress')} placeholder="Same as above if blank" />
      </Field>

      <SectionTitle>Employment / Income Details</SectionTitle>
      <Field label="Occupation">
        <input className={inp} value={data.occupation} onChange={f('occupation')} placeholder="Engineer" />
      </Field>
      <Field label="Employer / Business Name">
        <input className={inp} value={data.employerBusiness} onChange={f('employerBusiness')} placeholder="ABC (Pvt) Ltd" />
      </Field>
      <Field label="Business Address">
        <input className={inp} value={data.businessAddress} onChange={f('businessAddress')} placeholder="Colombo 02" />
      </Field>
      <Field label="Monthly Income (approx.)">
        <input className={inp} value={data.monthlyIncome} onChange={f('monthlyIncome')} placeholder="LKR 250,000" />
      </Field>
      <Field label="Source of Funds">
        <input className={inp} value={data.sourceOfFunds} onChange={f('sourceOfFunds')} placeholder="Salary / Business Income" />
      </Field>

      <SectionTitle>Next of Kin / Emergency Contact</SectionTitle>
      <Field label="Name">
        <input className={inp} value={data.kinName} onChange={f('kinName')} placeholder="Nimal Perera" />
      </Field>
      <Field label="Relationship">
        <input className={inp} value={data.kinRelationship} onChange={f('kinRelationship')} placeholder="Spouse" />
      </Field>
      <Field label="Contact No.">
        <input className={inp} value={data.kinContact} onChange={f('kinContact')} placeholder="+94 71 000 0000" />
      </Field>

      <SectionTitle>Co-Applicant (if any)</SectionTitle>
      <div className="col-span-2">
        <label className="flex items-center gap-2 cursor-pointer select-none">
          <input type="checkbox" checked={data.hasCoApplicant}
            onChange={e => onChange({ hasCoApplicant: e.target.checked })}
            className="w-4 h-4 rounded accent-blue-600" />
          <span className="text-sm font-medium text-slate-700">There is a co-applicant</span>
        </label>
      </div>
      {data.hasCoApplicant && (
        <>
          {(['fullName','nicPassport','dob','nationality','address','contactNo','email','occupation'] as (keyof typeof data.coApplicant)[]).map(field => (
            <Field key={field} label={`Co-Applicant: ${field.replace(/([A-Z])/g,' $1').replace(/^./, s => s.toUpperCase())}`}>
              <input
                className={inp}
                type={field === 'dob' ? 'date' : 'text'}
                value={data.coApplicant[field] as string}
                onChange={e => onChange({ coApplicant: { ...data.coApplicant, [field]: e.target.value } })}
              />
            </Field>
          ))}
        </>
      )}
    </div>
  )
}

// ─── Step 2: Property & Pricing ───────────────────────────────────────────────

const UNIT_TYPES = ['THB-C1','THB-C2','THB-C3','THB-D','TWB-A','TWB-B']

function UnitLotInput({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  // Format: DD-LLL-DD-XXXX  (seg0-seg1-seg2-seg3)
  const parts   = value.split('-')
  const seg0    = parts[0] ?? ''
  const seg1    = parts[1] ?? ''
  const seg2    = parts[2] ?? ''
  const seg3    = parts.slice(3).join('-') ?? ''   // last segment may contain hyphens

  const r1 = useRef<HTMLInputElement>(null)
  const r2 = useRef<HTMLInputElement>(null)
  const r3 = useRef<HTMLInputElement>(null)
  const r4 = useRef<HTMLInputElement>(null)

  const rebuild = (s0: string, s1: string, s2: string, s3: string) => {
    const parts = [s0, s1, s2, s3].filter((_, i) => {
      if (i === 0) return true
      if (i === 1) return s0.length > 0
      if (i === 2) return s1.length > 0
      return s2.length > 0
    })
    onChange(parts.join('-'))
  }

  const baseInput = 'border border-slate-200 rounded-lg px-3 py-2 text-sm text-slate-800 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-center uppercase tracking-widest'

  return (
    <div className="flex items-center gap-1">
      <input ref={r1} className={baseInput} style={{ width: 52 }}
        maxLength={2} value={seg0} placeholder="DD"
        onChange={e => {
          const v = e.target.value.replace(/\D/g,'').slice(0,2)
          rebuild(v, seg1, seg2, seg3)
          if (v.length === 2) r2.current?.focus()
        }}
      />
      <span className="text-slate-400 font-bold">–</span>
      <input ref={r2} className={baseInput} style={{ width: 60 }}
        maxLength={3} value={seg1} placeholder="LLL"
        onChange={e => {
          const v = e.target.value.replace(/[^A-Za-z]/g,'').toUpperCase().slice(0,3)
          rebuild(seg0, v, seg2, seg3)
          if (v.length === 3) r3.current?.focus()
        }}
        onKeyDown={e => { if (e.key === 'Backspace' && seg1 === '') r1.current?.focus() }}
      />
      <span className="text-slate-400 font-bold">–</span>
      <input ref={r3} className={baseInput} style={{ width: 52 }}
        maxLength={2} value={seg2} placeholder="DD"
        onChange={e => {
          const v = e.target.value.replace(/\D/g,'').slice(0,2)
          rebuild(seg0, seg1, v, seg3)
          if (v.length === 2) r4.current?.focus()
        }}
        onKeyDown={e => { if (e.key === 'Backspace' && seg2 === '') r2.current?.focus() }}
      />
      <span className="text-slate-400 font-bold">–</span>
      <input ref={r4} className={baseInput + ' flex-1'}
        value={seg3} placeholder="Variable"
        onChange={e => {
          const v = e.target.value.replace(/[^A-Za-z0-9]/g,'').toUpperCase()
          rebuild(seg0, seg1, seg2, v)
        }}
        onKeyDown={e => { if (e.key === 'Backspace' && seg3 === '') r3.current?.focus() }}
      />
    </div>
  )
}

function StepProperty({ data, onChange }: { data: CustomerFileData; onChange: (d: Partial<CustomerFileData>) => void }) {
  const f = (field: keyof CustomerFileData) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
      const val = e.target.value
      if (field === 'listedSellingPrice' || field === 'discountAmount') {
        const lsp  = field === 'listedSellingPrice' ? val : data.listedSellingPrice
        const disc = field === 'discountAmount'      ? val : data.discountAmount
        const lspN  = parseFloat(lsp.replace(/,/g, ''))  || 0
        const discN = parseFloat(disc.replace(/,/g, '')) || 0
        const nsp   = lspN - discN
        onChange({ [field]: val, netSellingPrice: nsp > 0 ? nsp.toLocaleString() : '' })
      } else {
        onChange({ [field]: val })
      }
    }

  const hasDiscount = !!data.discountAmount && data.discountAmount !== '0' && data.discountAmount !== ''

  return (
    <div className="grid grid-cols-2 gap-4">
      <SectionTitle>Project & Unit Details</SectionTitle>
      <Field label="Project Name *">
        <input className={inp} value={data.projectName} onChange={f('projectName')} placeholder="NovaNest Residencies" />
      </Field>
      <Field label="Unit / Lot No. * — format: DD-LLL-DD-Variable">
        <UnitLotInput value={data.unitLotNo} onChange={v => onChange({ unitLotNo: v })} />
      </Field>
      <Field label="Unit Type">
        <select className={sel} value={data.unitType} onChange={f('unitType')}>
          <option value="">Select…</option>
          {UNIT_TYPES.map(t => <option key={t} value={t}>{t}</option>)}
        </select>
      </Field>
      <Field label="Gross Floor Area">
        <div className="flex items-center gap-2">
          <input
            className={inp}
            value={data.grossFloorArea}
            onChange={f('grossFloorArea')}
            placeholder="e.g. 850"
            style={{ flex: 1 }}
          />
          <span className="text-sm text-slate-500 shrink-0 whitespace-nowrap">sq.ft (Approx.)</span>
        </div>
      </Field>

      <SectionTitle>Pricing</SectionTitle>
      <Field label="Listed Selling Price — LKR *">
        <input className={inp} value={data.listedSellingPrice} onChange={f('listedSellingPrice')} placeholder="12,500,000" />
      </Field>
      <Field label="Discount Amount — LKR (enter 0 if none)">
        <input className={inp} value={data.discountAmount} onChange={f('discountAmount')} placeholder="0" />
      </Field>
      <Field label="Net Selling Price — LKR (auto-calculated)">
        <input className={inp} value={data.netSellingPrice} readOnly
          style={{ backgroundColor: '#f8fafc', cursor: 'default', color: '#1e40af', fontWeight: 600 }} />
      </Field>
      {hasDiscount && (
        <Field label="Discount Form Reference No.">
          <input className={inp} value={data.discountFormRef} onChange={f('discountFormRef')} placeholder="NN-CR-FM-004-001" />
        </Field>
      )}

      <SectionTitle>Agreement Details</SectionTitle>
      <Field label="S&P Agreement No.">
        <input className={inp} value={data.spAgreementNo} onChange={f('spAgreementNo')} placeholder="SP-2026-0042" />
      </Field>
      <Field label="Date of Agreement">
        <input className={inp} type="date" value={data.dateOfAgreement} onChange={f('dateOfAgreement')} />
      </Field>

      <SectionTitle>File Administration</SectionTitle>
      <Field label="File Reference No. (leave blank to auto-generate)">
        <input className={inp} value={data.fileReferenceNo} onChange={f('fileReferenceNo')} placeholder="Auto-generated e.g. FILE-2026-0001" />
      </Field>
      <Field label="Request Date">
        <input className={inp} type="date" value={data.requestDate} onChange={f('requestDate')} />
      </Field>
      <Field label="Sales Executive Name">
        <input className={inp} value={data.salesExecutiveName} onChange={f('salesExecutiveName')} placeholder="Dilshan Fernando" />
      </Field>
      <Field label="Compiled By (CR Officer)">
        <input className={inp} value={data.compiledByName} onChange={f('compiledByName')} placeholder="Amali Jayasinghe" />
      </Field>

      <SectionTitle>Additional Terms — Sales Application Form (Optional)</SectionTitle>
      <div className="col-span-2 space-y-3">
        <p className="text-xs text-slate-500">
          These fields print on page 2 of the Sales Application Form, between the Legal Acknowledgment section and the Declaration.
          Leave both blank to omit this section entirely.
        </p>
        <Field label="Additional Terms — Heading">
          <input
            className={inp}
            value={data.additionalTermsHeading}
            onChange={e => onChange({ additionalTermsHeading: e.target.value })}
            placeholder="e.g. Special Conditions, Additional Covenants..."
          />
        </Field>
        <Field label="Additional Terms — Details">
          <textarea
            className={inp + ' resize-y min-h-[96px]'}
            value={data.additionalTermsBody}
            onChange={e => onChange({ additionalTermsBody: e.target.value })}
            placeholder="Enter the additional terms to be printed at the bottom of the Legal Acknowledgment &amp; Reservation Terms page. Leave blank to omit this section."
          />
        </Field>
      </div>
    </div>
  )
}

// ─── Step 3: Payment Details ──────────────────────────────────────────────────
import { PAYMENT_METHOD_LABELS } from './types'

function StepPayment({ data, onChange }: { data: CustomerFileData; onChange: (d: Partial<CustomerFileData>) => void }) {
  const f = (field: keyof CustomerFileData) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => onChange({ [field]: e.target.value })

  return (
    <div className="grid grid-cols-2 gap-4">
      <SectionTitle>Payment Method</SectionTitle>
      <div className="col-span-2 grid grid-cols-2 gap-3">
        {(Object.entries(PAYMENT_METHOD_LABELS) as [import('./types').PaymentMethod, string][]).map(([val, label]) => (
          <label
            key={val}
            className={cn(
              'flex items-center gap-3 px-4 py-3 rounded-xl border-2 cursor-pointer transition-colors',
              data.paymentMethod === val
                ? 'border-blue-500 bg-blue-50 text-blue-800'
                : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300',
            )}
          >
            <input
              type="radio"
              name="payMethod"
              value={val}
              checked={data.paymentMethod === val}
              onChange={() => onChange({ paymentMethod: val })}
              className="accent-blue-600 w-4 h-4 shrink-0"
            />
            <span className="text-sm font-medium">{label}</span>
          </label>
        ))}
      </div>

      <SectionTitle>Reservation</SectionTitle>
      <Field label="Reservation Amount — LKR">
        <input className={inp} value={data.reservationAmount} onChange={f('reservationAmount')} placeholder="1,250,000" />
      </Field>
      <Field label="Reservation Date">
        <input className={inp} type="date" value={data.reservationDate} onChange={f('reservationDate')} />
      </Field>

      {/* ── Payment schedule rows ── */}
      {([
        { label: '10% Payment Due (within 30 days)',  modeKey: 'payment10Mode' as const, dateKey: 'payment10Date' as const },
        { label: '20% Payment Due (within 90 days)',  modeKey: 'payment20Mode' as const, dateKey: 'payment20Date' as const },
        { label: 'Balance 70% — Per Approved Schedule', modeKey: 'payment70Mode' as const, dateKey: 'payment70Date' as const },
      ] as const).map(({ label, modeKey, dateKey }) => (
        <div key={modeKey} className="col-span-2 border border-slate-200 rounded-xl p-4 space-y-3">
          <p className="text-sm font-semibold text-slate-700">{label}</p>
          {/* Specify Date / Payment Plan Attached toggle */}
          <div className="flex items-center gap-6">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="radio"
                name={modeKey}
                checked={data[modeKey] === 'date'}
                onChange={() => onChange({ [modeKey]: 'date' })}
                className="accent-orange-500 w-4 h-4"
              />
              <span className="text-sm text-slate-700">Specify Date</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="radio"
                name={modeKey}
                checked={data[modeKey] === 'attached'}
                onChange={() => onChange({ [modeKey]: 'attached', [dateKey]: '' })}
                className="accent-orange-500 w-4 h-4"
              />
              <span className="text-sm text-slate-700">Payment Plan Attached</span>
            </label>
          </div>
          {/* Date input — only shown when mode is 'date' */}
          {data[modeKey] === 'date' && (
            <input
              type="date"
              className={inp}
              value={data[dateKey]}
              onChange={e => onChange({ [dateKey]: e.target.value })}
            />
          )}
        </div>
      ))}

      {/* ── Instruction Sheet — Payment Schedule (FM-005) ── */}
      <SectionTitle>Instruction Sheet — Payment Schedule</SectionTitle>
      <div className="col-span-2 space-y-3">
        <p className="text-xs text-slate-500">
          These amounts and dates populate the Payment Schedule table in the FM-005 Instruction Sheet.
          Select "Payment Schedule Attached" to print that note instead.
        </p>
        {([
          { no: '2', label: '10% – within 30 days of reservation',  modeKey: 'is10Mode' as const, amtKey: 'is10Amount' as const, dateKey: 'is10Date' as const },
          { no: '3', label: '20% – within 90 days of reservation',  modeKey: 'is20Mode' as const, amtKey: 'is20Amount' as const, dateKey: 'is20Date' as const },
          { no: '4', label: 'Balance 70% – per approved schedule',  modeKey: 'is70Mode' as const, amtKey: 'is70Amount' as const, dateKey: 'is70Date' as const },
        ]).map(({ no, label, modeKey, amtKey, dateKey }) => (
          <div key={modeKey} className="border border-slate-200 rounded-xl p-4 space-y-3">
            <p className="text-sm font-semibold text-slate-700">{no}. {label}</p>
            {/* Mode toggle */}
            <div className="flex items-center gap-6">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  name={modeKey}
                  checked={data[modeKey] === 'manual'}
                  onChange={() => onChange({ [modeKey]: 'manual' })}
                  className="accent-orange-500 w-4 h-4"
                />
                <span className="text-sm text-slate-700">Manual Entry</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  name={modeKey}
                  checked={data[modeKey] === 'attached'}
                  onChange={() => onChange({ [modeKey]: 'attached', [amtKey]: '', [dateKey]: '' })}
                  className="accent-orange-500 w-4 h-4"
                />
                <span className="text-sm text-slate-700">Payment Schedule Attached</span>
              </label>
            </div>
            {/* Amount + date — only shown in manual mode */}
            {data[modeKey] === 'manual' && (
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className={lbl}>Amount (LKR) — leave blank to auto-calculate</label>
                  <input
                    className={inp}
                    value={data[amtKey]}
                    onChange={e => onChange({ [amtKey]: e.target.value })}
                    placeholder="e.g. 5000000"
                  />
                </div>
                <div>
                  <label className={lbl}>Due Date — leave blank to use reservation schedule</label>
                  <input
                    type="date"
                    className={inp}
                    value={data[dateKey]}
                    onChange={e => onChange({ [dateKey]: e.target.value })}
                  />
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}

// ─── Step 4: Document Checklist ───────────────────────────────────────────────
import { CHECKLIST_ITEMS, SECTION_LABELS } from './types'
const SECTIONS_ORDER = ['A','B','C','D','E','F'] as const

function StepChecklist({ data, onChange }: { data: CustomerFileData; onChange: (d: Partial<CustomerFileData>) => void }) {
  const updateItem = (no: number, field: 'received' | 'dateReceived', value: string) => {
    const updated = data.checklistItems.map(i => i.no === no ? { ...i, [field]: value } : i)
    onChange({ checklistItems: updated })
  }
  return (
    <div className="space-y-4">
      <p className="text-sm text-slate-500">
        Mark each document as received or not. This populates the FM-001 checklist automatically.
        You can leave items blank and update them later.
      </p>
      {SECTIONS_ORDER.map(sec => {
        const items = CHECKLIST_ITEMS.filter(i => i.section === sec)
        return (
          <div key={sec}>
            <div className="bg-slate-100 border border-slate-200 rounded-lg px-3 py-1.5 mb-2">
              <span className="text-xs font-bold text-slate-600 uppercase tracking-wider">
                {sec}. {SECTION_LABELS[sec]}
              </span>
            </div>
            <div className="border border-slate-200 rounded-lg overflow-hidden">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-200">
                    <th className="text-left px-3 py-2 text-xs font-semibold text-slate-500 w-8">#</th>
                    <th className="text-left px-3 py-2 text-xs font-semibold text-slate-500">Document</th>
                    <th className="text-left px-3 py-2 text-xs font-semibold text-slate-500 w-32">Applicable To</th>
                    <th className="text-center px-3 py-2 text-xs font-semibold text-slate-500 w-24">Received</th>
                    <th className="text-left px-3 py-2 text-xs font-semibold text-slate-500 w-36">Date Received</th>
                  </tr>
                </thead>
                <tbody>
                  {items.map((item, idx) => {
                    const status = data.checklistItems.find(i => i.no === item.no)!
                    return (
                      <tr key={item.no} className={cn('border-b border-slate-100 last:border-0', idx % 2 === 0 ? 'bg-white' : 'bg-slate-50/50')}>
                        <td className="px-3 py-2 text-slate-400 text-xs">{item.no}</td>
                        <td className="px-3 py-2 text-slate-700">{item.label}</td>
                        <td className="px-3 py-2 text-slate-500 text-xs">{item.applicableTo}</td>
                        <td className="px-3 py-2 text-center">
                          <select
                            className="border border-slate-200 rounded px-2 py-0.5 text-xs bg-white focus:outline-none focus:ring-1 focus:ring-blue-500 w-16"
                            value={status.received}
                            onChange={e => updateItem(item.no, 'received', e.target.value)}
                          >
                            <option value="">–</option>
                            <option value="Y">Y</option>
                            <option value="N">N</option>
                          </select>
                        </td>
                        <td className="px-3 py-2">
                          <input type="date"
                            className="border border-slate-200 rounded px-1.5 py-0.5 text-xs bg-white focus:outline-none focus:ring-1 focus:ring-blue-500 w-full"
                            value={status.dateReceived}
                            onChange={e => updateItem(item.no, 'dateReceived', e.target.value)}
                          />
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )
      })}
    </div>
  )
}

// ─── Form tabs ────────────────────────────────────────────────────────────────
const FORM_TABS = [
  { id: 'fm001', label: 'FM-001 Checklist' },
  { id: 'fm002', label: 'FM-002 KYC' },
  { id: 'fm003', label: 'FM-003 Sales App.' },
  { id: 'fm004', label: 'FM-004 Discount' },
  { id: 'fm005', label: 'FM-005 Instruction' },
]

// ─── Main Wizard ──────────────────────────────────────────────────────────────
export function CustomerFileWizard() {
  const [step, setStep]           = useState(0)
  const [data, setData]           = useState<CustomerFileData>(emptyCustomerFileData)
  const [preview, setPreview]     = useState(false)
  const [activeForm, setActiveForm] = useState('fm001')
  const [savedFileId, setSavedFileId]   = useState<string | null>(null)
  const [savedFileRef, setSavedFileRef] = useState<string | null>(null)
  const printRef = useRef<HTMLDivElement>(null)
  const queryClient = useQueryClient()

  const update = (patch: Partial<CustomerFileData>) => {
    setData(prev => ({ ...prev, ...patch }))
  }

  const hasDiscount = !!data.discountAmount && data.discountAmount !== '0' && data.discountAmount !== ''

  // ── Save to database mutation ──────────────────────────────────────────────
  const saveMutation = useMutation({
    mutationFn: () => createCustomerFile(data),
    onSuccess: (result) => {
      setSavedFileId(result.id)
      setSavedFileRef(result.fileReferenceNo)
      setPreview(true)
      setActiveForm('fm001')
      queryClient.invalidateQueries({ queryKey: ['customer-files'] })
    },
    onError: (err: Error) => {
      console.error('Save failed:', err.message)
    },
  })

  // ── Step navigation ────────────────────────────────────────────────────────
  const goNext = () => {
    setStep(s => s + 1)
  }

  const goBack = () => {
    setStep(s => Math.max(0, s - 1))
  }

  // ── Print ─────────────────────────────────────────────────────────────────
  const handlePrint = () => {
    if (!printRef.current) return
    const printWin = window.open('', '_blank')
    if (!printWin) return

    // Collect all stylesheets from the current page so Tailwind classes
    // render identically in the print window
    const styleLinks = Array.from(document.styleSheets)
      .map(sheet => {
        try { return sheet.href ? `<link rel="stylesheet" href="${sheet.href}">` : '' }
        catch { return '' }
      })
      .join('\n')

    // Collect all inline <style> tags (Vite injects Tailwind here in dev)
    const inlineStyles = Array.from(document.querySelectorAll('style'))
      .map(el => `<style>${el.innerHTML}</style>`)
      .join('\n')

    printWin.document.write(`
      <!DOCTYPE html><html><head>
      <meta charset="utf-8"/>
      <title>Customer File — ${data.fullName || 'Draft'}</title>
      ${styleLinks}
      ${inlineStyles}
      <style>
        * { box-sizing: border-box; }
        body { background: #fff; margin: 0; padding: 0; }
        @media print {
          @page { size: A4; margin: 0; }
          body { margin: 0; }
        }
      </style>
      </head>
      <body>${printRef.current.innerHTML}</body>
      </html>
    `)
    printWin.document.close()
    // Wait for stylesheets to load before printing
    printWin.onload = () => {
      setTimeout(() => {
        printWin.focus()
        printWin.print()
        printWin.close()
      }, 300)
    }
    // Fallback if onload doesn't fire (some browsers)
    setTimeout(() => {
      if (!printWin.closed) {
        printWin.focus()
        printWin.print()
        printWin.close()
      }
    }, 1500)
  }

  return (
    <div className="space-y-5">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-sm text-slate-400">
        <span>Sales</span><span>/</span>
        <span>Customer Files</span><span>/</span>
        <span className="text-slate-700 font-medium">New Customer File</span>
      </div>

      {/* Page title + actions */}
      <div className="flex items-start justify-between">
        <div>
          <h2 className="text-xl font-bold text-slate-800">Customer File Generation</h2>
          <p className="text-sm text-slate-500 mt-0.5">
            Enter details once — all 5 NovaNest forms are populated automatically.
          </p>
        </div>
        <div className="flex items-center gap-2">
          {preview && savedFileRef && (
            <div className="flex items-center gap-1.5 px-3 py-1.5 bg-green-50 border border-green-200 rounded-lg">
              <CheckCircle2 size={14} className="text-green-600" />
              <span className="text-xs font-semibold text-green-700">Saved — {savedFileRef}</span>
            </div>
          )}
          <button
            onClick={() => setPreview(p => !p)}
            className={cn(
              'flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium border transition-colors',
              preview ? 'bg-slate-800 text-white border-slate-800' : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50',
            )}
          >
            {preview ? <EyeOff size={15} /> : <Eye size={15} />}
            {preview ? 'Edit Mode' : 'Preview Forms'}
          </button>
          {preview && (
            <button
              onClick={handlePrint}
              className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium bg-blue-600 text-white hover:bg-blue-700 transition-colors"
            >
              <Printer size={15} /> Print / Save PDF
            </button>
          )}
        </div>
      </div>

      {!preview ? (
        /* ── WIZARD MODE ─────────────────────────────────────────── */
        <div className="bg-white rounded-2xl shadow-card border border-slate-100 overflow-hidden">
          {/* Step tabs */}
          <div className="border-b border-slate-100 px-6 pt-5 pb-0">
            <div className="flex gap-0">
              {STEPS.map((s, i) => (
                <button key={s.id} onClick={() => { if (i < step) { setStep(i) } }}
                  className={cn(
                    'flex items-center gap-2 px-4 pb-3 text-sm font-medium border-b-2 transition-colors mr-2',
                    step === i ? 'border-blue-600 text-blue-700'
                      : i < step ? 'border-slate-300 text-slate-500 hover:text-slate-700 cursor-pointer'
                      : 'border-transparent text-slate-400 cursor-default',
                  )}
                >
                  <span className={cn(
                    'w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold shrink-0',
                    step === i ? 'bg-blue-600 text-white'
                      : i < step ? 'bg-green-500 text-white'
                      : 'bg-slate-100 text-slate-400',
                  )}>
                    {i < step ? '✓' : i + 1}
                  </span>
                  {s.label}
                </button>
              ))}
            </div>
          </div>

          {/* Step content */}
          <div className="p-6">
            {step === 0 && <StepCustomer  data={data} onChange={update} />}
            {step === 1 && <StepProperty  data={data} onChange={update} />}
            {step === 2 && <StepPayment   data={data} onChange={update} />}
            {step === 3 && <StepChecklist data={data} onChange={update} />}
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-between px-6 pb-6 pt-2 border-t border-slate-100">
            <button
              onClick={goBack}
              disabled={step === 0}
              className={cn(
                'flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium border transition-colors',
                step === 0 ? 'border-slate-100 text-slate-300 cursor-not-allowed' : 'border-slate-200 text-slate-700 hover:bg-slate-50',
              )}
            >
              <ChevronLeft size={15} /> Back
            </button>

            {step < STEPS.length - 1 ? (
              <button
                onClick={goNext}
                className="flex items-center gap-2 px-5 py-2 rounded-lg text-sm font-medium bg-blue-600 text-white hover:bg-blue-700 transition-colors"
              >
                Next <ChevronRight size={15} />
              </button>
            ) : (
              <button
                onClick={() => saveMutation.mutate()}
                disabled={saveMutation.isPending}
                className={cn(
                  'flex items-center gap-2 px-5 py-2 rounded-lg text-sm font-medium transition-colors',
                  saveMutation.isPending
                    ? 'bg-green-400 text-white cursor-not-allowed'
                    : 'bg-green-600 text-white hover:bg-green-700',
                )}
              >
                {saveMutation.isPending
                  ? <><Loader2 size={15} className="animate-spin" /> Saving…</>
                  : <><Save size={15} /> Save &amp; Generate Forms</>
                }
              </button>
            )}
          </div>
        </div>
      ) : (
        /* ── PREVIEW MODE ────────────────────────────────────────── */
        <div className="space-y-4">
          {/* Saved banner */}
          {savedFileId && (
            <div className="flex items-center gap-3 px-4 py-3 bg-green-50 border border-green-200 rounded-xl text-sm text-green-800">
              <CheckCircle2 size={16} className="text-green-600 shrink-0" />
              <div>
                <span className="font-semibold">Customer file saved to database.</span>
                <span className="text-green-600 ml-2">Reference: {savedFileRef}</span>
              </div>
            </div>
          )}

          {/* Form tabs */}
          <div className="bg-white rounded-xl shadow-card border border-slate-100 p-1 flex gap-1">
            {FORM_TABS.map(t => {
              if (t.id === 'fm004' && !hasDiscount) return null
              return (
                <button key={t.id} onClick={() => setActiveForm(t.id)}
                  className={cn(
                    'flex-1 py-2 px-3 text-xs font-semibold rounded-lg transition-colors',
                    activeForm === t.id ? 'bg-blue-600 text-white shadow-sm' : 'text-slate-600 hover:bg-slate-50',
                  )}
                >
                  {t.label}
                </button>
              )
            })}
          </div>

          {/* Active form preview */}
          <div className="bg-white rounded-xl shadow-card border border-slate-100 overflow-auto p-4">
            <div style={{ minWidth: '210mm' }}>
              {activeForm === 'fm001' && <FM001_Checklist data={data} />}
              {activeForm === 'fm002' && <FM002_KYC data={data} />}
              {activeForm === 'fm003' && <FM003_SalesApplication data={data} />}
              {activeForm === 'fm004' && hasDiscount && <FM004_DiscountApproval data={data} />}
              {activeForm === 'fm005' && <FM005_InstructionSheet data={data} />}
            </div>
          </div>
        </div>
      )}

      {/* Hidden print container */}
      <div className="hidden">
        <div ref={printRef}>
          <FM001_Checklist data={data} />
          <div style={{ pageBreakBefore: 'always' }}><FM002_KYC data={data} /></div>
          <div style={{ pageBreakBefore: 'always' }}><FM003_SalesApplication data={data} /></div>
          {hasDiscount && <div style={{ pageBreakBefore: 'always' }}><FM004_DiscountApproval data={data} /></div>}
          <div style={{ pageBreakBefore: 'always' }}><FM005_InstructionSheet data={data} /></div>
        </div>
      </div>
    </div>
  )
}
