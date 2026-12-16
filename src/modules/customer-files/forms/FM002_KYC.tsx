// NN-CR-FM-002 — KYC Form
import { FormShell, SectionHeader, FieldRow, SignatureBlock, tbl } from './FormShell'
import { type CustomerFileData } from '../types'

interface Props { data: CustomerFileData }

export function FM002_KYC({ data }: Props) {
  return (
    <FormShell formNo="NN-CR-FM-002" title="KYC FORM">

      <SectionHeader>PERSONAL DETAILS</SectionHeader>
      <div style={{ borderBottom: '1px solid black', borderLeft: '1px solid black', borderRight: '1px solid black' }}>
        <FieldRow label="Full Name (as per NIC/Passport)" value={data.fullName} />
        <FieldRow label="NIC / Passport No."              value={data.nicPassport} />
        <FieldRow label="Date of Birth"                   value={data.dob} />
        <FieldRow label="Nationality"                     value={data.nationality} />
        <FieldRow label="Marital Status"                  value={data.maritalStatus} />
        <FieldRow label="Permanent Address"               value={data.permanentAddress} />
        <FieldRow label="Correspondence Address (if different)" value={data.correspondenceAddress} />
        <FieldRow label="Mobile No."                      value={data.mobileNo} />
        <FieldRow label="Email Address"                   value={data.email} />
      </div>

      <SectionHeader>EMPLOYMENT / INCOME DETAILS</SectionHeader>
      <div style={{ borderBottom: '1px solid black', borderLeft: '1px solid black', borderRight: '1px solid black' }}>
        <FieldRow label="Occupation"               value={data.occupation} />
        <FieldRow label="Employer / Business Name" value={data.employerBusiness} />
        <FieldRow label="Business Address"         value={data.businessAddress} />
        <FieldRow label="Monthly Income (approx.)" value={data.monthlyIncome} />
        <FieldRow label="Source of Funds"          value={data.sourceOfFunds} />
      </div>

      <SectionHeader>NEXT OF KIN / EMERGENCY CONTACT</SectionHeader>
      <div style={{ borderBottom: '1px solid black', borderLeft: '1px solid black', borderRight: '1px solid black' }}>
        <FieldRow label="Name"         value={data.kinName} />
        <FieldRow label="Relationship" value={data.kinRelationship} />
        <FieldRow label="Contact No."  value={data.kinContact} />
      </div>

      <SectionHeader>SUPPORTING DOCUMENTS CHECKLIST</SectionHeader>
      <table style={tbl.table}>
        <thead>
          <tr>
            <th style={{ ...tbl.th, width: 32 }}>No.</th>
            <th style={tbl.th}>Document</th>
            <th style={{ ...tbl.th, width: 90 }}>Received (Y/N)</th>
          </tr>
        </thead>
        <tbody>
          {[
            'Signed Sales Application',
            'Copy of NIC / Passport',
            'Power of Attorney (if applicable)',
            'Proof of Income / Salary Slips (last 6 months) - loan customers',
            'Business Registration Certificate / Tax Slips / Audited F/S - self-employed',
            'Bank Statements (last 6 months) - loan customers',
          ].map((doc, i) => (
            <tr key={i}>
              <td style={tbl.tdCenter}>{i + 1}</td>
              <td style={tbl.td}>{doc}</td>
              <td style={tbl.tdCenter}></td>
            </tr>
          ))}
        </tbody>
      </table>

      <SectionHeader>DECLARATION</SectionHeader>
      <div style={{ border: '1px solid black', borderTop: 'none', padding: '6px 8px', fontSize: 10 }}>
        I confirm that the details provided above are accurate and I consent to NovaNest (Pvt) Limited collecting and processing this
        information for the purpose of this transaction, in accordance with the company's data privacy policy.
      </div>

      <SignatureBlock signers={[
        { label: 'Customer Signature' },
        { label: 'Sales Executive' },
        { label: 'GM-Sales' },
      ]} />
    </FormShell>
  )
}
