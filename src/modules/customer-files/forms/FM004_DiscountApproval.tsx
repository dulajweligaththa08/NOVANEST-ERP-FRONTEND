// NN-CR-FM-004 — Discount Approval Form
// Pixel-accurate to the provided template PDF.
import { FormShell } from './FormShell'
import { type CustomerFileData } from '../types'

interface Props { data: CustomerFileData }

// ── Reusable inline styles (no Tailwind — these render identically in
//    both the browser preview and the print window) ──────────────────────────
const s = {
  fieldTable: {
    width: '100%',
    borderCollapse: 'collapse' as const,
    fontSize: 10,
    marginBottom: 14,
  },
  labelCell: {
    border: '1px solid black',
    padding: '3px 6px',
    fontWeight: 700,
    backgroundColor: '#f9f9f9',
    width: 220,
    verticalAlign: 'middle' as const,
  },
  valueCell: {
    border: '1px solid black',
    padding: '3px 6px',
    verticalAlign: 'middle' as const,
  },
  sectionHeader: {
    backgroundColor: '#d6e4f0',
    border: '1px solid black',
    padding: '3px 6px',
    fontWeight: 700,
    fontSize: 11,
    letterSpacing: 0.3,
    marginTop: 14,
    marginBottom: 0,
  },
  // Outer wrapper for a boxed signature / recommendation section
  box: {
    border: '1px solid black',
    borderTop: 'none',
  },
  // Inner row that sits at the BOTTOM of the box (label + date line)
  sigFooter: {
    borderTop: '1px solid black',
    padding: '4px 8px 6px 8px',
    fontSize: 10,
  },
  // Split box: two columns side by side (REQUESTED BY)
  splitBox: {
    display: 'flex' as const,
    border: '1px solid black',
    borderTop: 'none',
  },
  splitCol: {
    flex: 1,
    minHeight: 70,
    display: 'flex' as const,
    flexDirection: 'column' as const,
    justifyContent: 'flex-end' as const,
  },
  splitColBorder: {
    flex: 1,
    minHeight: 70,
    display: 'flex' as const,
    flexDirection: 'column' as const,
    justifyContent: 'flex-end' as const,
    borderRight: '1px solid black',
  },
  // Full-width single box (RECOMMENDATION, APPROVAL)
  fullBox: {
    border: '1px solid black',
    borderTop: 'none',
    minHeight: 80,
    display: 'flex' as const,
    flexDirection: 'column' as const,
    justifyContent: 'flex-end' as const,
  },
}

export function FM004_DiscountApproval({ data }: Props) {
  const lsp  = data.listedSellingPrice || ''
  const disc = data.discountAmount && data.discountAmount !== '0' ? data.discountAmount : ''
  const nsp  = data.netSellingPrice || ''
  const pct  = (lsp && disc)
    ? `${((parseFloat(disc.replace(/,/g, '')) / parseFloat(lsp.replace(/,/g, ''))) * 100).toFixed(2)}%`
    : ''

  return (
    <FormShell formNo="NN-CR-FM-004" title="DISCOUNT APPROVAL FORM">

      {/* Policy note — italic, matches template */}
      <p style={{ fontSize: 10, fontStyle: 'italic', marginBottom: 12 }}>
        Approval from the Chief Executive Officer is required for any discount exceeding LKR 1,000,000 from the Listed Selling Price.
      </p>

      {/* ── Main field table ─────────────────────────────────────────── */}
      <table style={s.fieldTable}>
        <tbody>
          {[
            ['Date of Request',                  data.requestDate],
            ['Customer Name',                    data.fullName],
            ['Project Name',                     data.projectName],
            ['Unit / Lot No.',                   data.unitLotNo],
            ['Listed Selling Price (LSP)',        lsp ? `LKR ${lsp}` : ''],
            ['Requested Discount Amount (LKR)',   disc ? `LKR ${disc}` : ''],
            ['Requested Discount (%)',            pct],
            ['Net Selling Price After Discount',  nsp ? `LKR ${nsp}` : ''],
          ].map(([label, value]) => (
            <tr key={label}>
              <td style={s.labelCell}>{label}</td>
              <td style={s.valueCell}>{value || '\u00A0'}</td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* ── REQUESTED BY ─────────────────────────────────────────────── */}
      <div style={s.sectionHeader}>REQUESTED BY</div>
      <div style={s.splitBox}>
        {/* Sales Executive */}
        <div style={s.splitColBorder}>
          <div style={s.sigFooter}>
            <div>Sales Executive</div>
            <div style={{ marginTop: 2 }}>Date: _____________________</div>
          </div>
        </div>
        {/* Head of Sales */}
        <div style={s.splitCol}>
          <div style={s.sigFooter}>
            <div>Head of Sales</div>
            <div style={{ marginTop: 2 }}>Date: _____________________</div>
          </div>
        </div>
      </div>

      {/* ── RECOMMENDATION ───────────────────────────────────────────── */}
      <div style={{ ...s.sectionHeader, marginTop: 14 }}>RECOMMENDATION</div>
      <div style={s.fullBox}>
        <div style={s.sigFooter}>
          <div>Recommended by – GM-Sales</div>
          <div style={{ marginTop: 2 }}>Date: _____________________</div>
        </div>
      </div>

      {/* ── APPROVAL ─────────────────────────────────────────────────── */}
      <div style={{ ...s.sectionHeader, marginTop: 14 }}>
        APPROVAL (DISCOUNTS EXCEEDING LKR 1,000,000 REQUIRE CEO APPROVAL)
      </div>
      <div style={s.fullBox}>
        <div style={s.sigFooter}>
          <div>Chief Executive Officer</div>
          <div style={{ marginTop: 2 }}>Date: _____________________</div>
        </div>
      </div>

    </FormShell>
  )
}
