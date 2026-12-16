/**
 * FormShell — NovaNest letterhead used by all 5 forms.
 * Uses ONLY inline styles so layout is identical in browser preview
 * and in the print window (which re-injects stylesheets but may differ).
 */

interface FormShellProps {
  formNo: string
  revNo?: string
  issuedDate?: string
  revDate?: string
  title: string
  children: React.ReactNode
  /** Tighter page padding — use for FM-001 which has 29 table rows */
  compact?: boolean
}

export function FormShell({
  formNo, revNo = '00', issuedDate = '02.09.2026', revDate = 'N/A',
  title, children, compact = false,
}: FormShellProps) {
  const pad = compact ? '7mm 10mm' : '12mm 14mm'
  return (
    <div style={{
      backgroundColor: '#fff',
      fontFamily: 'Arial, sans-serif',
      fontSize: 11,
      color: '#000',
      width: '210mm',
      minHeight: '297mm',
      padding: pad,
      boxSizing: 'border-box',
    }}>
      {/* ── Letterhead ──────────────────────────────────────────────── */}
      <div style={{ display: 'flex', border: '1px solid black', marginBottom: 12 }}>
        {/* Logo */}
        <div style={{
          width: 110, padding: '6px 10px', borderRight: '1px solid black',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          <img
            src="/logo.png"
            alt="NovaNest Properties"
            style={{ maxWidth: 90, maxHeight: 52, objectFit: 'contain', display: 'block' }}
          />
        </div>
        {/* Title */}
        <div style={{
          flex: 1, borderRight: '1px solid black', padding: '6px 10px',
          display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
        }}>
          <div style={{ color: '#c9922a', fontWeight: 800, fontSize: 11, letterSpacing: 0.5 }}>{formNo}</div>
          {title.split('\n').map((line, i) => (
            <div key={i} style={{ fontWeight: 900, fontSize: i === 0 ? 14 : 13, letterSpacing: 0.3, lineHeight: 1.3, textAlign: 'center' }}>
              {line}
            </div>
          ))}
        </div>
        {/* Meta */}
        <div style={{ padding: '4px 10px', minWidth: 170, fontSize: 10, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
          <div><strong>Form No.:</strong> {formNo}</div>
          <div><strong>Rev. No.:</strong> {revNo}</div>
          <div><strong>Issued Date:</strong> {issuedDate}</div>
          <div><strong>Rev. Date:</strong> {revDate}</div>
        </div>
      </div>

      {children}
    </div>
  )
}

// ── Section header bar (blue tint, bold) ──────────────────────────────────
export function SectionHeader({ children }: { children: React.ReactNode }) {
  return (
    <div style={{
      backgroundColor: '#d6e4f0',
      border: '1px solid black',
      padding: '3px 6px',
      fontWeight: 700,
      fontSize: 11,
      letterSpacing: 0.3,
      marginTop: 14,
      marginBottom: 0,
    }}>
      {children}
    </div>
  )
}

// ── Single labelled field row ─────────────────────────────────────────────
export function FieldRow({
  label, value, labelWidth = 220,
}: { label: string; value?: string; labelWidth?: number }) {
  return (
    <div style={{ display: 'flex', borderBottom: '1px solid black', borderLeft: '1px solid black', borderRight: '1px solid black', minHeight: 20 }}>
      <div style={{
        width: labelWidth, padding: '3px 6px', fontWeight: 700, fontSize: 10,
        backgroundColor: '#f9f9f9', borderRight: '1px solid black',
        display: 'flex', alignItems: 'center', flexShrink: 0,
      }}>
        {label}
      </div>
      <div style={{ flex: 1, padding: '3px 6px', fontSize: 10, display: 'flex', alignItems: 'center' }}>
        {value || '\u00A0'}
      </div>
    </div>
  )
}

// ── Signature block: N columns, each with space + label + date ────────────
export function SignatureBlock({ signers }: { signers: { label: string; date?: string }[] }) {
  return (
    <div style={{ display: 'flex', border: '1px solid black', borderTop: 'none' }}>
      {signers.map((s, i) => (
        <div key={i} style={{
          flex: 1,
          borderRight: i < signers.length - 1 ? '1px solid black' : undefined,
          padding: '20px 8px 6px 8px',
          minHeight: 60,
          display: 'flex', flexDirection: 'column', justifyContent: 'flex-end',
        }}>
          <div style={{ fontSize: 10 }}>{s.label}</div>
          <div style={{ fontSize: 10, marginTop: 2 }}>Date: {s.date || '_____________________'}</div>
        </div>
      ))}
    </div>
  )
}

// ── Table style tokens (used by FM001, FM003) ─────────────────────────────
export const tbl = {
  table: { width: '100%', borderCollapse: 'collapse' as const, fontSize: 10 },
  th: {
    border: '1px solid black', backgroundColor: '#e5e7eb', fontWeight: 700,
    textAlign: 'center' as const, padding: '3px 4px',
  },
  td: { border: '1px solid black', padding: '3px 4px' },
  tdCenter: { border: '1px solid black', padding: '3px 4px', textAlign: 'center' as const },
  section: {
    backgroundColor: '#e5e7eb', fontWeight: 700, padding: '3px 4px',
    border: '1px solid black',
  },
}
