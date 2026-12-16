// Reports & Analytics — green bar chart with upward trend arrow
export function ReportsIcon({ size = 64 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Chart base line */}
      <line x1="8" y1="52" x2="58" y2="52" stroke="#BBF7D0" strokeWidth="2" strokeLinecap="round" />
      {/* Bar 1 */}
      <rect x="10" y="38" width="10" height="14" rx="2" fill="#86EFAC" />
      {/* Bar 2 */}
      <rect x="24" y="30" width="10" height="22" rx="2" fill="#4ADE80" />
      {/* Bar 3 */}
      <rect x="38" y="20" width="10" height="32" rx="2" fill="#16A34A" />
      {/* Trend line */}
      <polyline points="15,38 29,28 43,16" stroke="#15803D" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      {/* Arrow head at top of trend */}
      <path d="M43 16l-5 1 1-5z" fill="#15803D" />
      {/* Trend dots */}
      <circle cx="15" cy="38" r="3" fill="#15803D" />
      <circle cx="29" cy="28" r="3" fill="#15803D" />
      <circle cx="43" cy="16" r="3" fill="#15803D" />
    </svg>
  )
}
