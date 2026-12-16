// Property & Project Management — purple buildings illustrated icon
export function PropertyIcon({ size = 64 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Back building */}
      <rect x="34" y="12" width="22" height="44" rx="2" fill="#C4B5FD" />
      {/* Windows back */}
      <rect x="38" y="17" width="5" height="5" rx="1" fill="#7C3AED" opacity="0.5" />
      <rect x="47" y="17" width="5" height="5" rx="1" fill="#7C3AED" opacity="0.5" />
      <rect x="38" y="26" width="5" height="5" rx="1" fill="#7C3AED" opacity="0.5" />
      <rect x="47" y="26" width="5" height="5" rx="1" fill="#7C3AED" opacity="0.5" />
      <rect x="38" y="35" width="5" height="5" rx="1" fill="#7C3AED" opacity="0.5" />
      <rect x="47" y="35" width="5" height="5" rx="1" fill="#7C3AED" opacity="0.5" />
      {/* Front building */}
      <rect x="8" y="20" width="28" height="36" rx="2" fill="#7C3AED" />
      {/* Windows front */}
      <rect x="12" y="25" width="6" height="6" rx="1" fill="#EDE9FE" />
      <rect x="22" y="25" width="6" height="6" rx="1" fill="#EDE9FE" />
      <rect x="12" y="35" width="6" height="6" rx="1" fill="#EDE9FE" />
      <rect x="22" y="35" width="6" height="6" rx="1" fill="#EDE9FE" />
      {/* Door */}
      <rect x="17" y="45" width="10" height="11" rx="1" fill="#C4B5FD" />
      {/* Roof ridge front */}
      <rect x="8" y="18" width="28" height="4" rx="1" fill="#6D28D9" />
    </svg>
  )
}
