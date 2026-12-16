// NN-CR-FM-001 — Customer Master File Document Checklist
// Layout pixel-matched to the provided reference image.
// Auto-scales to fit A4 (297mm) using CSS transform — no content is clipped.
import { useRef, useLayoutEffect, useState } from 'react'
import { CHECKLIST_ITEMS, SECTION_LABELS, type CustomerFileData } from '../types'

interface Props { data: CustomerFileData }
const SECTIONS = ['A', 'B', 'C', 'D', 'E', 'F'] as const

// ─── Auto-fit A4 wrapper ──────────────────────────────────────────────────
// Measures the natural height of the inner content and applies a uniform
// CSS scale so it fits exactly within one A4 page (297mm × 210mm).
function A4Page({ children }: { children: React.ReactNode }) {
  const outerRef  = useRef<HTMLDivElement>(null)
  const innerRef  = useRef<HTMLDivElement>(null)
  const [scale, setScale] = useState(1)

  useLayoutEffect(() => {
    const outer = outerRef.current
    const inner = innerRef.current
    if (!outer || !inner) return

    // Measure at scale = 1
    inner.style.transform       = 'scale(1)'
    inner.style.transformOrigin = 'top left'
    const naturalH = inner.scrollHeight
    const availH   = outer.clientHeight

    if (naturalH > availH && naturalH > 0) {
      setScale(availH / naturalH)
    } else {
      setScale(1)
    }
  })

  return (
    <div ref={outerRef} style={{
      width: '210mm', height: '297mm',
      overflow: 'hidden', position: 'relative',
      backgroundColor: '#fff',
    }}>
      <div ref={innerRef} style={{
        position: 'absolute', top: 0, left: 0,
        width: '210mm',
        transform: `scale(${scale})`,
        transformOrigin: 'top left',
      }}>
        {children}
      </div>
    </div>
  )
}

// ─── Colour / size constants ──────────────────────────────────────────────
const GREY  = '#d1d5db'   // section header background
const LGREY = '#f3f4f6'   // label cell background
const BLACK = '1px solid #000'
const F     = 9           // base font size (pt equivalent in px)

// ─── Inline style objects ─────────────────────────────────────────────────
const st = {
  // Page wrapper
  page: {
    fontFamily: 'Arial, sans-serif',
    fontSize: F,
    color: '#000',
    padding: '7mm 9mm 6mm 9mm',
    boxSizing: 'border-box' as const,
    width: '210mm',
    backgroundColor: '#fff',
  },

  // ── Letterhead ────────────────────────────────────────────────────────
  letterhead: {
    display: 'flex' as const,
    border: BLACK,
    marginBottom: 7,
  },
  logoCell: {
    width: 108, flexShrink: 0,
    borderRight: BLACK,
    display: 'flex' as const,
    alignItems: 'center' as const,
    justifyContent: 'center' as const,
    padding: '5px 8px',
  },
  titleCell: {
    flex: 1,
    borderRight: BLACK,
    display: 'flex' as const,
    flexDirection: 'column' as const,
    alignItems: 'center' as const,
    justifyContent: 'center' as const,
    padding: '5px 8px',
  },
  metaCell: {
    width: 155, flexShrink: 0,
    padding: '4px 8px',
    display: 'flex' as const,
    flexDirection: 'column' as const,
    justifyContent: 'center' as const,
    gap: 1,
    fontSize: 8.5,
  },

  // ── Customer info rows ────────────────────────────────────────────────
  infoTable: {
    width: '100%',
    borderCollapse: 'collapse' as const,
    marginBottom: 5,
    fontSize: F,
  },
  infoLabel: {
    border: BLACK,
    backgroundColor: LGREY,
    fontWeight: 700,
    padding: '2px 5px',
    width: 140,
  },
  infoValue: {
    border: BLACK,
    padding: '2px 5px',
  },

  // ── Checklist table ───────────────────────────────────────────────────
  table: {
    width: '100%',
    borderCollapse: 'collapse' as const,
    fontSize: F,
  },
  th: {
    border: BLACK,
    backgroundColor: GREY,
    fontWeight: 700,
    padding: '2px 3px',
    fontSize: F,
    textAlign: 'center' as const,
  },
  td: {
    border: BLACK,
    padding: '1px 3px',
    fontSize: F,
  },
  tdC: {
    border: BLACK,
    padding: '1px 3px',
    fontSize: F,
    textAlign: 'center' as const,
  },
  sectionRow: {
    backgroundColor: GREY,
    border: BLACK,
    fontWeight: 700,
    padding: '1.5px 4px',
    fontSize: F,
  },

  // ── Note ──────────────────────────────────────────────────────────────
  note: {
    marginTop: 4,
    fontSize: 7.5,
    fontStyle: 'italic' as const,
    lineHeight: 1.3,
  },

  // ── Signature block ───────────────────────────────────────────────────
  sigOuter: {
    display: 'flex' as const,
    marginTop: 5,
    border: BLACK,
  },
  sigLeft: {
    flex: 1,
    borderRight: BLACK,
    padding: '8px 8px 6px 8px',
    minHeight: 52,
    display: 'flex' as const,
    flexDirection: 'column' as const,
    justifyContent: 'flex-end' as const,
  },
  sigRight: {
    flex: 1,
    padding: '8px 8px 6px 8px',
    minHeight: 52,
    display: 'flex' as const,
    flexDirection: 'column' as const,
    justifyContent: 'flex-end' as const,
  },
  sigLabel: { fontSize: 8.5 },
  sigDate:  { fontSize: 8.5, marginTop: 3 },
}

// ─── Component ────────────────────────────────────────────────────────────
export function FM001_Checklist({ data }: Props) {
  const getItem = (no: number) => data.checklistItems.find(i => i.no === no)

  return (
    <A4Page>
      <div style={st.page}>

        {/* ── Letterhead ──────────────────────────────────────── */}
        <div style={st.letterhead}>
          <div style={st.logoCell}>
            <img src="/logo.png" alt="NovaNest Properties"
              style={{ maxWidth: 88, maxHeight: 46, objectFit: 'contain', display: 'block' }} />
          </div>
          <div style={st.titleCell}>
            <div style={{ color: '#c9922a', fontWeight: 800, fontSize: 9.5, letterSpacing: 0.4 }}>
              NN-CR-FM-001
            </div>
            <div style={{ fontWeight: 900, fontSize: 16, lineHeight: 1.25, textAlign: 'center' }}>
              CUSTOMER MASTER FILE
            </div>
            <div style={{ fontWeight: 900, fontSize: 15, lineHeight: 1.25, textAlign: 'center' }}>
              DOCUMENT CHECKLIST
            </div>
          </div>
          <div style={st.metaCell}>
            <div><strong>Form No.:</strong> NN-CR-FM-001</div>
            <div><strong>Rev. No.:</strong> 00</div>
            <div><strong>Issued Date:</strong> 02.09.2026</div>
            <div><strong>Rev. Date:</strong> N/A</div>
          </div>
        </div>

        {/* ── Customer info ────────────────────────────────────── */}
        <table style={st.infoTable}>
          <tbody>
            {[
              ['Customer Name',      data.fullName],
              ['Project / Unit No.', `${data.projectName}${data.unitLotNo ? ' / ' + data.unitLotNo : ''}`],
              ['File Reference No.', data.fileReferenceNo],
            ].map(([label, value]) => (
              <tr key={label}>
                <td style={st.infoLabel}>{label}</td>
                <td style={st.infoValue}>{value || '\u00A0'}</td>
              </tr>
            ))}
          </tbody>
        </table>

        {/* ── Checklist table ──────────────────────────────────── */}
        <table style={st.table}>
          <thead>
            <tr>
              <th style={{ ...st.th, width: 24 }}>No.</th>
              <th style={st.th}>Document</th>
              <th style={{ ...st.th, width: 95 }}>Applicable To</th>
              <th style={{ ...st.th, width: 70 }}>Received (Y/N)</th>
              <th style={{ ...st.th, width: 68 }}>Date<br />Received</th>
            </tr>
          </thead>
          <tbody>
            {SECTIONS.map(sec => {
              const items = CHECKLIST_ITEMS.filter(i => i.section === sec)
              return [
                <tr key={`hdr-${sec}`}>
                  <td colSpan={5} style={st.sectionRow}>
                    {sec}. {SECTION_LABELS[sec]}
                  </td>
                </tr>,
                ...items.map(item => {
                  const status = getItem(item.no)
                  return (
                    <tr key={item.no}>
                      <td style={st.tdC}>{item.no}</td>
                      <td style={st.td}>{item.label}</td>
                      <td style={st.td}>{item.applicableTo}</td>
                      <td style={st.tdC}>{status?.received || ''}</td>
                      <td style={st.td}>{status?.dateReceived || ''}</td>
                    </tr>
                  )
                }),
              ]
            })}
          </tbody>
        </table>

        {/* ── Footnote ─────────────────────────────────────────── */}
        <p style={st.note}>
          Note: Items 15-20 are technical/legal documents received from the relevant department
          (Engineering, QS, Legal) and filed by Customer Relations; they are not generated by
          Customer Relations directly.
        </p>

        {/* ── Signature block ──────────────────────────────────── */}
        <div style={st.sigOuter}>
          <div style={st.sigLeft}>
            <div style={st.sigLabel}>Compiled by (Customer Relations Officer)</div>
            <div style={st.sigDate}>Date: ______________________</div>
          </div>
          <div style={st.sigRight}>
            <div style={st.sigLabel}>Verified by (GM-Sales)</div>
            <div style={st.sigDate}>Date: ______________________</div>
          </div>
        </div>

      </div>
    </A4Page>
  )
}
