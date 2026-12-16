import { apiClient } from './client'
import type { CustomerFileData } from '@/modules/customer-files/types'

// ── Shape the frontend state into the API payload ─────────────────────────────
function toApiPayload(data: CustomerFileData) {
  return {
    // Identity
    fullName:             data.fullName,
    nicPassport:          data.nicPassport,
    dob:                  data.dob             || undefined,
    nationality:          data.nationality     || undefined,
    maritalStatus:        data.maritalStatus   || undefined,
    // Contact
    permanentAddress:     data.permanentAddress      || undefined,
    correspondenceAddress:data.correspondenceAddress || undefined,
    mobileNo:             data.mobileNo,
    email:                data.email           || undefined,
    // Employment
    occupation:           data.occupation        || undefined,
    employerBusiness:     data.employerBusiness  || undefined,
    businessAddress:      data.businessAddress   || undefined,
    monthlyIncome:        data.monthlyIncome     || undefined,
    sourceOfFunds:        data.sourceOfFunds     || undefined,
    // NOK
    kinName:              data.kinName           || undefined,
    kinRelationship:      data.kinRelationship   || undefined,
    kinContact:           data.kinContact        || undefined,
    // Co-applicant
    hasCoApplicant:       data.hasCoApplicant,
    coApplicant:          data.hasCoApplicant ? data.coApplicant : undefined,
    // Property
    projectName:          data.projectName,
    unitLotNo:            data.unitLotNo,
    unitType:             data.unitType          || undefined,
    grossFloorArea:       data.grossFloorArea    || undefined,
    // Pricing
    listedSellingPrice:   data.listedSellingPrice,
    discountAmount:       data.discountAmount    || '0',
    netSellingPrice:      data.netSellingPrice   || undefined,
    discountFormRef:      data.discountFormRef   || undefined,
    // Payment
    paymentMethod:        data.paymentMethod,
    financialInstitution: data.financialInstitution || undefined,
    loanAmountApproved:   data.loanAmountApproved   || undefined,
    // Reservation
    reservationAmount:    data.reservationAmount    || undefined,
    reservationDate:      data.reservationDate      || undefined,
    // FM-003 schedule
    payment10Mode:        data.payment10Mode,
    payment10Date:        data.payment10Date        || undefined,
    payment20Mode:        data.payment20Mode,
    payment20Date:        data.payment20Date        || undefined,
    payment70Mode:        data.payment70Mode,
    payment70Date:        data.payment70Date        || undefined,
    // FM-005 instruction sheet schedule
    is10Mode:             data.is10Mode,
    is10Amount:           data.is10Amount           || undefined,
    is10Date:             data.is10Date             || undefined,
    is20Mode:             data.is20Mode,
    is20Amount:           data.is20Amount           || undefined,
    is20Date:             data.is20Date             || undefined,
    is70Mode:             data.is70Mode,
    is70Amount:           data.is70Amount           || undefined,
    is70Date:             data.is70Date             || undefined,
    // Additional terms
    additionalTermsHeading: data.additionalTermsHeading || undefined,
    additionalTermsBody:    data.additionalTermsBody    || undefined,
    // Agreement / admin
    spAgreementNo:        data.spAgreementNo       || undefined,
    dateOfAgreement:      data.dateOfAgreement     || undefined,
    salesExecutiveName:   data.salesExecutiveName  || undefined,
    compiledByName:       data.compiledByName      || undefined,
    fileReferenceNo:      data.fileReferenceNo     || undefined,
    requestDate:          data.requestDate         || undefined,
    // Checklist
    checklistItems: data.checklistItems
      .filter(i => i.received !== '')
      .map(i => ({
        no:           i.no,
        received:     i.received,
        dateReceived: i.dateReceived || undefined,
      })),
  }
}

// ── API calls ─────────────────────────────────────────────────────────────────

export async function createCustomerFile(data: CustomerFileData) {
  const res = await apiClient.post('/customer-files', toApiPayload(data))
  return res.data.data as { id: string; fileReferenceNo: string }
}

export async function listCustomerFiles(params?: {
  page?: number; pageSize?: number; status?: string; q?: string
}) {
  const res = await apiClient.get('/customer-files', { params })
  return res.data as {
    success: boolean
    data: CustomerFileListItem[]
    meta: { page: number; pageSize: number; total: number }
  }
}

export async function getCustomerFile(id: string) {
  const res = await apiClient.get(`/customer-files/${id}`)
  return res.data.data as CustomerFileDetail
}

export async function getCustomerFileStats() {
  const res = await apiClient.get('/customer-files/stats')
  return res.data.data as CustomerFileStats
}

export async function getCustomerFileAuditLog(params?: {
  page?: number; pageSize?: number; q?: string
}) {
  const res = await apiClient.get('/customer-files/audit-log', { params })
  return res.data as {
    success: boolean
    data: AuditEntry[]
    meta: { page: number; pageSize: number; total: number }
  }
}

export async function updateChecklist(
  id: string,
  items: { no: number; received: 'Y' | 'N' | ''; dateReceived?: string }[],
) {
  const res = await apiClient.patch(`/customer-files/${id}/checklist`, { checklistItems: items })
  return res.data.data
}

export async function updateFileStatus(
  id: string,
  status: 'OPEN' | 'IN_REVIEW' | 'COMPLETE' | 'ARCHIVED',
) {
  const res = await apiClient.patch(`/customer-files/${id}/status`, { status })
  return res.data.data
}

// ── Types ─────────────────────────────────────────────────────────────────────

export interface CustomerFileListItem {
  id:                    string
  fileReferenceNo:       string
  fullName:              string
  nicPassport:           string
  projectName:           string
  unitLotNo:             string
  status:                string
  netSellingPriceDisplay:string | null
  paymentMethod:         string
  createdAt:             string
  _count: { checklistItems: number }
}

export interface CustomerFileStats {
  open:               number
  inReview:           number
  complete:           number
  archived:           number
  total:              number
  completedThisMonth: number
  missingDocs:        number
}

export interface CustomerFileDetail {
  id:                    string
  fileReferenceNo:       string
  fullName:              string
  nicPassport:           string
  projectName:           string
  unitLotNo:             string
  status:                string
  paymentMethod:         string
  netSellingPriceDisplay:string | null
  createdAt:             string
  checklistItems: Array<{
    id:          string
    itemNo:      number
    section:     string
    label:       string
    applicableTo:string
    received:    string
    dateReceived:string | null
    notes:       string | null
  }>
}

export interface AuditEntry {
  id:         string
  action:     string
  entityType: string
  entityId:   string | null
  after:      Record<string, unknown> | null
  ip:         string | null
  createdAt:  string
  user?:      { name: string; email: string } | null
}
