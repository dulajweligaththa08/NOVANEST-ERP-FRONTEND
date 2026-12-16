// Sales & Booking Management — orange calendar with green checkmark overlay
export function SalesIcon({ size = 64 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Calendar body */}
      <rect x="6" y="14" width="44" height="40" rx="4" fill="#FED7AA" />
      <rect x="6" y="14" width="44" height="40" rx="4" fill="url(#sales-cal-grad)" />
      {/* Calendar header bar */}
      <rect x="6" y="14" width="44" height="14" rx="4" fill="#F97316" />
      <rect x="6" y="22" width="44" height="6" fill="#F97316" />
      {/* Ring pegs */}
      <rect x="18" y="10" width="4" height="10" rx="2" fill="#EA580C" />
      <rect x="34" y="10" width="4" height="10" rx="2" fill="#EA580C" />
      {/* Calendar grid lines */}
      <line x1="6" y1="36" x2="50" y2="36" stroke="#FDBA74" strokeWidth="1" />
      <line x1="6" y1="46" x2="50" y2="46" stroke="#FDBA74" strokeWidth="1" />
      <line x1="21" y1="28" x2="21" y2="54" stroke="#FDBA74" strokeWidth="1" />
      <line x1="35" y1="28" x2="35" y2="54" stroke="#FDBA74" strokeWidth="1" />
      {/* Date dots */}
      <circle cx="14" cy="32" r="2" fill="#C2410C" opacity="0.4" />
      <circle cx="28" cy="32" r="2" fill="#C2410C" opacity="0.4" />
      <circle cx="14" cy="41" r="2" fill="#C2410C" opacity="0.4" />
      <circle cx="28" cy="41" r="2" fill="#C2410C" opacity="0.4" />
      <circle cx="43" cy="41" r="2" fill="#C2410C" opacity="0.4" />
      {/* Checkmark badge (green circle, bottom-right overlap) */}
      <circle cx="46" cy="46" r="12" fill="#22C55E" />
      <circle cx="46" cy="46" r="12" stroke="white" strokeWidth="2.5" />
      {/* Checkmark tick */}
      <path d="M40 46l4 4 8-8" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      <defs>
        <linearGradient id="sales-cal-grad" x1="6" y1="14" x2="50" y2="54" gradientUnits="userSpaceOnUse">
          <stop stopColor="#FFEDD5" />
          <stop offset="1" stopColor="#FED7AA" />
        </linearGradient>
      </defs>
    </svg>
  )
}
