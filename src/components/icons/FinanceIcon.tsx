// Finance & Accounting — teal stacked coins with dollar sign
export function FinanceIcon({ size = 64 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Coin stack — back */}
      <ellipse cx="32" cy="52" rx="20" ry="6" fill="#99F6E4" />
      <rect x="12" y="44" width="40" height="8" fill="#2DD4BF" />
      <ellipse cx="32" cy="44" rx="20" ry="6" fill="#5EEAD4" />
      {/* Coin stack — middle */}
      <ellipse cx="32" cy="40" rx="20" ry="6" fill="#99F6E4" />
      <rect x="12" y="32" width="40" height="8" fill="#14B8A6" />
      <ellipse cx="32" cy="32" rx="20" ry="6" fill="#2DD4BF" />
      {/* Coin stack — top */}
      <ellipse cx="32" cy="28" rx="20" ry="6" fill="#CCFBF1" />
      <rect x="12" y="20" width="40" height="8" fill="#0D9488" />
      <ellipse cx="32" cy="20" rx="20" ry="6" fill="#14B8A6" />
      {/* Dollar sign on top face */}
      <text x="32" y="24" textAnchor="middle" dominantBaseline="middle"
        fill="white" fontSize="10" fontWeight="700" fontFamily="system-ui">$</text>
    </svg>
  )
}
