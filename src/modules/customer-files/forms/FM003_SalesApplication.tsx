// NN-CR-FM-003 — Sales Application Form (2 pages)
import { FormShell, SectionHeader, FieldRow, SignatureBlock } from './FormShell'
import { type CustomerFileData, PAYMENT_METHOD_LABELS } from '../types'

interface Props { data: CustomerFileData }

function Checkbox({ checked }: { checked: boolean }) {
  return (
    <span style={{
      display: 'inline-block', width: 11, height: 11,
      border: '1px solid black', marginRight: 4,
      textAlign: 'center', lineHeight: '10px', fontSize: 9,
      verticalAlign: 'middle',
    }}>
      {checked ? '✓' : ''}
    </span>
  )
}

export function FM003_SalesApplication({ data }: Props) {
  const lsp  = data.listedSellingPrice || ''
  const disc = data.discountAmount && data.discountAmount !== '0' ? data.discountAmount : ''
  const nsp  = data.netSellingPrice || ''

  return (
    <>
      {/* ── PAGE 1 ─────────────────────────────────────────────────── */}
      <FormShell formNo="NN-CR-FM-003" title="SALES APPLICATION FORM">

        <SectionHeader>APPLICANT DETAILS</SectionHeader>
        <div style={{ borderBottom: '1px solid black', borderLeft: '1px solid black', borderRight: '1px solid black' }}>
          <FieldRow label="Full Name"               value={data.fullName} />
          <FieldRow label="NIC / Passport No."       value={data.nicPassport} />
          <FieldRow label="Date of Birth"            value={data.dob} />
          <FieldRow label="Nationality"              value={data.nationality} />
          <FieldRow label="Residential Address"      value={data.permanentAddress} />
          <FieldRow label="Contact No."              value={data.mobileNo} />
          <FieldRow label="Email Address"            value={data.email} />
          <FieldRow label="Occupation / Employer"    value={`${data.occupation || ''}${data.employerBusiness ? ' / ' + data.employerBusiness : ''}`} />
        </div>

        <SectionHeader>CO-APPLICANT DETAILS (IF ANY)</SectionHeader>
        <div style={{ borderBottom: '1px solid black', borderLeft: '1px solid black', borderRight: '1px solid black' }}>
          <FieldRow label="Full Name"             value={data.hasCoApplicant ? data.coApplicant.fullName : ''} />
          <FieldRow label="NIC / Passport No."    value={data.hasCoApplicant ? data.coApplicant.nicPassport : ''} />
          <FieldRow label="Date of Birth"         value={data.hasCoApplicant ? data.coApplicant.dob : ''} />
          <FieldRow label="Nationality"           value={data.hasCoApplicant ? data.coApplicant.nationality : ''} />
          <FieldRow label="Residential Address"   value={data.hasCoApplicant ? data.coApplicant.address : ''} />
          <FieldRow label="Contact No."           value={data.hasCoApplicant ? data.coApplicant.contactNo : ''} />
          <FieldRow label="Email Address"         value={data.hasCoApplicant ? data.coApplicant.email : ''} />
          <FieldRow label="Occupation / Employer" value={data.hasCoApplicant ? data.coApplicant.occupation : ''} />
        </div>

        <SectionHeader>PROJECT / UNIT DETAILS</SectionHeader>
        <div style={{ borderBottom: '1px solid black', borderLeft: '1px solid black', borderRight: '1px solid black' }}>
          <FieldRow label="Project Name"               value={data.projectName} />
          <FieldRow label="Parcel/Lot No."             value={data.unitLotNo} />
          <FieldRow label="Type"                       value={data.unitType} />
          <FieldRow label="Gross Floor Area"           value={data.grossFloorArea ? `${data.grossFloorArea} sq.ft (Approx.)` : ''} />
          <FieldRow label="Listed Selling Price (LSP)" value={lsp ? `LKR ${lsp}` : ''} />
          <FieldRow label="Discount Approved (if any)" value={disc ? `LKR ${disc}` : ''} />
          <FieldRow label="Net Selling Price"          value={nsp ? `LKR ${nsp}` : ''} />
        </div>

        <SectionHeader>PAYMENT METHOD</SectionHeader>
        <div style={{ border: '1px solid black', borderTop: 'none', padding: '6px 8px', fontSize: 10 }}>
          {(Object.entries(PAYMENT_METHOD_LABELS) as [keyof typeof PAYMENT_METHOD_LABELS, string][]).map(([pm, label]) => (
            <span key={pm} style={{ marginRight: 24 }}>
              <Checkbox checked={data.paymentMethod === pm} />
              {label}
            </span>
          ))}
        </div>

        <SectionHeader>RESERVATION &amp; PAYMENT SCHEDULE</SectionHeader>
        <div style={{ borderBottom: '1px solid black', borderLeft: '1px solid black', borderRight: '1px solid black' }}>
          <FieldRow label="Reservation Amount"                  value={data.reservationAmount ? `LKR ${data.reservationAmount}` : ''} />
          <FieldRow label="Reservation Date"                    value={data.reservationDate} />
          <FieldRow label="10% Payment Due (within 30 days)"
            value={data.payment10Mode === 'attached' ? 'Payment schedule attached' : data.payment10Date} />
          <FieldRow label="20% Payment Due (within 90 days)"
            value={data.payment20Mode === 'attached' ? 'Payment schedule attached' : data.payment20Date} />
          <FieldRow label="Balance 70% - Per Approved Schedule"
            value={data.payment70Mode === 'attached' ? 'Payment schedule attached' : data.payment70Date} />
        </div>

      </FormShell>

      {/* ── PAGE 2 ─────────────────────────────────────────────────── */}
      <div style={{ pageBreakBefore: 'always' }}>
        <FormShell formNo="NN-CR-FM-003" title="SALES APPLICATION FORM">

          <SectionHeader>LEGAL ACKNOWLEDGMENT &amp; RESERVATION TERMS</SectionHeader>
          <div style={{ border: '1px solid black', borderTop: 'none', padding: '8px', fontSize: 10 }}>
            {[
              'In the event of cancellation or failure to agree to the payment plan within sixty (60) days from the date of reservation, the Company shall be entitled to retain the reservation fee, being ten percent (10%) of the Total Selling Price, as liquidated damages.',
              'A reservation fee amounting to ten percent (10%) of the Selling Price shall be payable upon reservation and shall be non-refundable. At the time of payment of the reservation fee, the payment schedule for the balance of the Selling Price shall be determined and finalized by the Developer.',
              'The Purchaser shall agree to execute the Sale & Purchase Agreement ("S&P") within 60 days of reservation.',
              'Failure by the Purchaser to execute the Sale and Purchase Agreement ("S&P") within the stipulated time period shall constitute a default and may result in cancellation of the reservation and forfeiture of the reservation fee.',
              'Upon the due execution of the Sale and Purchase Agreement (S&P), this Sales Application Form shall automatically lapse and cease to have any force or effect, and the S&P shall supersede and prevail over the Sales Application Form in all respects.',
              'All statutory taxes, stamp duty, registration charges, legal fees and any other related payment shall be borne by the Purchaser.',
              'Bank financing is solely the responsibility of the Purchaser and failure to secure financing shall not entitle the Purchaser to a refund.',
              'The developer reserves the right to terminate reservation upon payment default.',
              'Unit assignment or resale prior to deed transfer requires written approval of Developer.',
            ].map((para, i) => (
              <p key={i} style={{ marginBottom: 6 }}>{para}</p>
            ))}
          </div>

          {/* Additional terms — only printed when filled in */}
          {(data.additionalTermsHeading || data.additionalTermsBody) && (
            <>
              <div style={{
                backgroundColor: '#d6e4f0',
                border: '1px solid black',
                padding: '3px 6px',
                fontWeight: 700,
                fontSize: 11,
                marginTop: 10,
              }}>
                {data.additionalTermsHeading || 'Additional Terms'}
              </div>
              <div style={{
                border: '1px solid black',
                borderTop: 'none',
                padding: '6px 8px',
                fontSize: 10,
                whiteSpace: 'pre-wrap',
              }}>
                {data.additionalTermsBody}
              </div>
            </>
          )}

          <SectionHeader>DECLARATION</SectionHeader>
          <div style={{ border: '1px solid black', borderTop: 'none', padding: '6px 8px', fontSize: 10 }}>
            I, the undersigned, having read and understood this application form, and being fully informed of the total cost of the
            property, the payment schedule, the terms and conditions of sale, and any other applicable charges, hereby agree to purchase
            the condominium apartment described herein and accept all obligations associated therewith.
          </div>

          <SignatureBlock signers={[
            { label: 'Applicant Signature' },
            { label: 'Co-Applicant Signature' },
            { label: 'Sales Executive' },
          ]} />
          <SignatureBlock signers={[
            { label: 'Approved by – GM-Sales' },
            { label: 'Approved by – Chief Executive Officer' },
          ]} />

          {/* Additional terms — free text below all signatures, no borders */}
          {(data.additionalTermsHeading || data.additionalTermsBody) && (
            <div style={{ marginTop: 16, fontSize: 10 }}>
              {data.additionalTermsHeading && (
                <div style={{ fontWeight: 700, fontSize: 11, marginBottom: 5 }}>
                  {data.additionalTermsHeading}
                </div>
              )}
              {data.additionalTermsBody && (
                <div style={{ whiteSpace: 'pre-wrap', lineHeight: 1.6 }}>
                  {data.additionalTermsBody}
                </div>
              )}
            </div>
          )}

        </FormShell>
      </div>
    </>
  )
}
