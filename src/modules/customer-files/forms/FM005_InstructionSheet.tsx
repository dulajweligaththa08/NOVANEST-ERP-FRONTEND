// NN-CR-FM-005 — Instruction Sheet
import { FormShell, SectionHeader, FieldRow, SignatureBlock, tbl } from './FormShell'
import { type CustomerFileData } from '../types'

interface Props { data: CustomerFileData }

export function FM005_InstructionSheet({ data }: Props) {
  const lsp  = data.listedSellingPrice || ''
  const disc = data.discountAmount && data.discountAmount !== '0' ? data.discountAmount : ''
  const nsp  = data.netSellingPrice || ''

  return (
    <FormShell formNo="NN-CR-FM-005" title="INSTRUCTION SHEET">

      {/* Header fields */}
      <div style={{ border: '1px solid black', marginBottom: 12 }}>
        <FieldRow label="Customer Name"                      value={data.fullName} />
        <FieldRow label="NIC / Passport No."                 value={data.nicPassport} />
        <FieldRow label="Project Name"                       value={data.projectName} />
        <FieldRow label="Unit / Lot No."                     value={data.unitLotNo} />
        <FieldRow label="Sales and Purchase Agreement No."   value={data.spAgreementNo} />
        <FieldRow label="Date of Agreement"                  value={data.dateOfAgreement} />
      </div>

      <SectionHeader>FINANCIAL SUMMARY</SectionHeader>
      <div style={{ borderBottom: '1px solid black', borderLeft: '1px solid black', borderRight: '1px solid black' }}>
        <FieldRow label="Listed Selling Price (LSP)"                      value={lsp ? `LKR ${lsp}` : ''} />
        <FieldRow label="Discount Approved (Ref. Discount Form No.)"      value={disc ? `LKR ${disc}  Ref: ${data.discountFormRef || '—'}` : ''} />
        <FieldRow label="Net Selling Price"                               value={nsp ? `LKR ${nsp}` : ''} />
        <FieldRow label="Financial Institution (if loan)"                 value={data.financialInstitution} />
        <FieldRow label="Loan Amount Approved"                            value={data.loanAmountApproved ? `LKR ${data.loanAmountApproved}` : ''} />
      </div>

      <SectionHeader>PAYMENT SCHEDULE</SectionHeader>
      <table style={tbl.table}>
        <thead>
          <tr>
            <th style={{ ...tbl.th, width: 30 }}>Installment</th>
            <th style={tbl.th}>Description</th>
            <th style={{ ...tbl.th, width: 110 }}>Amount (LKR)</th>
            <th style={{ ...tbl.th, width: 90 }}>Due Date</th>
          </tr>
        </thead>
        <tbody>
          {[
            {
              no: '1', desc: 'Reservation',
              amt: data.reservationAmount,
              due: data.reservationDate,
            },
            {
              no: '2', desc: '10% - within 30 days of reservation',
              amt: data.is10Mode === 'attached' ? 'Payment schedule attached' : data.is10Amount,
              due: data.is10Mode === 'attached' ? '' : data.is10Date,
            },
            {
              no: '3', desc: '20% - within 90 days of reservation',
              amt: data.is20Mode === 'attached' ? 'Payment schedule attached' : data.is20Amount,
              due: data.is20Mode === 'attached' ? '' : data.is20Date,
            },
            {
              no: '4', desc: 'Balance 70% - per approved schedule',
              amt: data.is70Mode === 'attached' ? 'Payment schedule attached' : data.is70Amount,
              due: data.is70Mode === 'attached' ? '' : data.is70Date,
            },
          ].map(({ no, desc, amt, due }) => (
            <tr key={no}>
              <td style={tbl.tdCenter}>{no}</td>
              <td style={tbl.td}>{desc}</td>
              <td style={{ ...tbl.td, textAlign: 'right' }}>{amt}</td>
              <td style={tbl.td}>{due}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <SectionHeader>SPECIAL INSTRUCTIONS / REMARKS</SectionHeader>
      <div style={{ border: '1px solid black', borderTop: 'none', minHeight: 50 }} />

      <SignatureBlock signers={[
        { label: 'Customer Signature' },
        { label: 'Prepared by (Sales Executive)' },
        { label: 'Checked by (Head of Sales)' },
      ]} />
      <SignatureBlock signers={[
        { label: 'Approved by (GM-Sales)' },
        { label: 'Approved by Finance Manager' },
        { label: 'Approved by Chief Executive Officer' },
      ]} />

    </FormShell>
  )
}
