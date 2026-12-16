// ─── Core data model for a Customer File ─────────────────────────────────────
// All 5 forms (FM-001 through FM-005) are populated from this single record.

export type PaymentMethod =
  | 'SMART_PAYMENT_PLAN'
  | 'INTEREST_FREE_PAYMENT_PLAN'
  | 'HYBRID_PAYMENT_PLAN'
  | 'INVESTMENT_PLAN'

export const PAYMENT_METHOD_LABELS: Record<PaymentMethod, string> = {
  SMART_PAYMENT_PLAN:          'Smart Payment Plan',
  INTEREST_FREE_PAYMENT_PLAN:  'Interest-Free Payment Plan',
  HYBRID_PAYMENT_PLAN:         'Hybrid Payment Plan',
  INVESTMENT_PLAN:             'Investment Plan',
}

export interface CoApplicant {
  fullName: string
  nicPassport: string
  dob: string
  nationality: string
  address: string
  contactNo: string
  email: string
  occupation: string
}

export interface CustomerFileData {
  // ── Identity
  fullName: string
  nicPassport: string
  dob: string
  nationality: string
  maritalStatus: string

  // ── Contact
  permanentAddress: string
  correspondenceAddress: string
  mobileNo: string
  email: string

  // ── Employment / Income
  occupation: string
  employerBusiness: string
  businessAddress: string
  monthlyIncome: string
  sourceOfFunds: string

  // ── Next of Kin
  kinName: string
  kinRelationship: string
  kinContact: string

  // ── Co-applicant (optional)
  hasCoApplicant: boolean
  coApplicant: CoApplicant

  // ── Project / Unit
  projectName: string
  unitLotNo: string
  unitType: string
  grossFloorArea: string
  listedSellingPrice: string       // display string e.g. "12,500,000"
  discountAmount: string           // "0" if none
  netSellingPrice: string          // computed = LSP - discount
  discountFormRef: string          // ref to FM-004 if applicable

  // ── Payment
  paymentMethod: PaymentMethod
  financialInstitution: string
  loanAmountApproved: string

  // ── Reservation & schedule
  reservationAmount: string
  reservationDate: string
  // FM-003 payment schedule rows — date or "attached"
  payment10Mode: 'date' | 'attached'
  payment10Date: string
  payment20Mode: 'date' | 'attached'
  payment20Date: string
  payment70Mode: 'date' | 'attached'
  payment70Date: string
  // FM-005 instruction sheet schedule rows — manual amount+date or "attached"
  is10Mode: 'manual' | 'attached'
  is10Amount: string
  is10Date: string
  is20Mode: 'manual' | 'attached'
  is20Amount: string
  is20Date: string
  is70Mode: 'manual' | 'attached'
  is70Amount: string
  is70Date: string
  spAgreementNo: string
  dateOfAgreement: string

  // ── Admin
  salesExecutiveName: string
  compiledByName: string          // Customer Relations Officer
  fileReferenceNo: string
  requestDate: string             // for FM-004

  // ── Additional terms (FM-003 page 2, optional)
  additionalTermsHeading: string
  additionalTermsBody: string

  // ── FM-001 checklist — per-item received status
  checklistItems: ChecklistItemStatus[]
}

export interface ChecklistItemStatus {
  no: number
  received: 'Y' | 'N' | ''
  dateReceived: string
}

// ─── Default / empty state ────────────────────────────────────────────────────
export function emptyCoApplicant(): CoApplicant {
  return {
    fullName: '', nicPassport: '', dob: '', nationality: '',
    address: '', contactNo: '', email: '', occupation: '',
  }
}

// 29 checklist items for FM-001
export const CHECKLIST_ITEMS = [
  // A. SALES & ONBOARDING DOCUMENTS
  { no: 1,  label: 'Signed Sales Application',                              section: 'A', applicableTo: 'All customers' },
  { no: 2,  label: 'Customer Information / KYC Form',                       section: 'A', applicableTo: 'All customers' },
  { no: 3,  label: 'Copy of Customer NIC / Passport',                       section: 'A', applicableTo: 'All customers' },
  { no: 4,  label: 'Power of Attorney (if applicable)',                      section: 'A', applicableTo: 'Where applicable' },
  { no: 5,  label: 'Customer Transfer Form (CTF) - Sales to CS handover',   section: 'A', applicableTo: 'All customers' },
  { no: 6,  label: 'Extra Work Request Form',                                section: 'A', applicableTo: 'Where applicable' },
  // B. LEGAL & AGREEMENT DOCUMENTS
  { no: 7,  label: 'Sales and Purchase Agreement (signed)',                  section: 'B', applicableTo: 'All customers' },
  { no: 8,  label: 'Instruction Sheet',                                      section: 'B', applicableTo: 'All customers' },
  { no: 9,  label: 'Discount Approval Form / Memo',                          section: 'B', applicableTo: 'Where discount given' },
  { no: 10, label: 'Deed of Transfer (draft & final / registered)',          section: 'B', applicableTo: 'All customers' },
  { no: 11, label: 'Deed of Assignment',                                     section: 'B', applicableTo: 'As Applicable' },
  // C. FINANCIAL & LOAN DOCUMENTS
  { no: 12, label: 'Proof of income / salary slips (last 6 months)',        section: 'C', applicableTo: 'Loan customers' },
  { no: 13, label: 'Business registration cert. / tax slips / audited F/S', section: 'C', applicableTo: 'Self-employed' },
  { no: 14, label: 'Bank statements (last 6 months)',                        section: 'C', applicableTo: 'Loan customers' },
  { no: 15, label: 'Bank Offer Letter',                                      section: 'C', applicableTo: 'Loan customers' },
  { no: 16, label: 'Copies of payment / loan disbursement receipts',        section: 'C', applicableTo: 'All customers' },
  // D. TECHNICAL & PROPERTY DOCUMENTS
  { no: 17, label: 'Specification Sheet',                                    section: 'D', applicableTo: 'All customers' },
  { no: 18, label: 'Survey Plan',                                            section: 'D', applicableTo: 'All customers' },
  { no: 19, label: 'Building Plan/Apartment Layout',                         section: 'D', applicableTo: 'All customers' },
  { no: 20, label: 'Non-Vesting Certificate & Street Line Certificate',      section: 'D', applicableTo: 'All customers' },
  { no: 21, label: 'Certificate of Conformity Copy',                         section: 'D', applicableTo: 'All customers' },
  { no: 22, label: 'As-Built Drawings',                                      section: 'D', applicableTo: 'All customers' },
  // E. HANDOVER DOCUMENTS
  { no: 23, label: 'Inventory List with Warranties & Guarantees',           section: 'E', applicableTo: 'All customers' },
  { no: 24, label: 'Handing-Over Sheet (signed confirmation)',               section: 'E', applicableTo: 'All customers' },
  { no: 25, label: 'Snag Rectification Sheet',                               section: 'E', applicableTo: 'All customers' },
  // F. ONGOING CORRESPONDENCE & RECORDS
  { no: 26, label: 'Copies of letters & emails sent / received',            section: 'F', applicableTo: 'All customers' },
  { no: 27, label: 'Progress Report',                                        section: 'F', applicableTo: 'All customers' },
  { no: 28, label: 'Customer Complaint Log / Correspondence',                section: 'F', applicableTo: 'Where applicable' },
  { no: 29, label: 'Payment Plan',                                           section: 'F', applicableTo: 'All customers' },
] as const

export const SECTION_LABELS: Record<string, string> = {
  A: 'SALES & ONBOARDING DOCUMENTS',
  B: 'LEGAL & AGREEMENT DOCUMENTS',
  C: 'FINANCIAL & LOAN DOCUMENTS (LOAN CUSTOMERS)',
  D: 'TECHNICAL & PROPERTY DOCUMENTS',
  E: 'HANDOVER DOCUMENTS',
  F: 'ONGOING CORRESPONDENCE & RECORDS',
}

export function emptyCustomerFileData(): CustomerFileData {
  return {
    fullName: '', nicPassport: '', dob: '', nationality: '', maritalStatus: '',
    permanentAddress: '', correspondenceAddress: '', mobileNo: '', email: '',
    occupation: '', employerBusiness: '', businessAddress: '', monthlyIncome: '', sourceOfFunds: '',
    kinName: '', kinRelationship: '', kinContact: '',
    hasCoApplicant: false, coApplicant: emptyCoApplicant(),
    projectName: '', unitLotNo: '', unitType: '', grossFloorArea: '',
    listedSellingPrice: '', discountAmount: '0', netSellingPrice: '', discountFormRef: '',
    paymentMethod: 'SMART_PAYMENT_PLAN' as PaymentMethod, financialInstitution: '', loanAmountApproved: '',
    reservationAmount: '', reservationDate: '',
    payment10Mode: 'date' as const, payment10Date: '',
    payment20Mode: 'date' as const, payment20Date: '',
    payment70Mode: 'date' as const, payment70Date: '',
    is10Mode: 'manual' as const, is10Amount: '', is10Date: '',
    is20Mode: 'manual' as const, is20Amount: '', is20Date: '',
    is70Mode: 'manual' as const, is70Amount: '', is70Date: '',
    spAgreementNo: '', dateOfAgreement: '',
    salesExecutiveName: '', compiledByName: '', fileReferenceNo: '',
    requestDate: new Date().toISOString().slice(0, 10),
    additionalTermsHeading: '', additionalTermsBody: '',
    checklistItems: CHECKLIST_ITEMS.map(i => ({ no: i.no, received: '', dateReceived: '' })),
  }
}
