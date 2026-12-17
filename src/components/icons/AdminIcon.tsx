// Admin & Settings — shield with a key inside
export function AdminIcon({ size = 64 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Shield body */}
      <path
        d="M32 6L10 16v14c0 12.5 9.3 24.2 22 27 12.7-2.8 22-14.5 22-27V16L32 6z"
        fill="#DBEAFE"
        stroke="#93C5FD"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      {/* Key circle */}
      <circle cx="28" cy="30" r="6" fill="#3B82F6" />
      <circle cx="28" cy="30" r="3" fill="#DBEAFE" />
      {/* Key shaft */}
      <line x1="34" y1="30" x2="44" y2="30" stroke="#3B82F6" strokeWidth="2.5" strokeLinecap="round" />
      {/* Key teeth */}
      <line x1="40" y1="30" x2="40" y2="34" stroke="#3B82F6" strokeWidth="2" strokeLinecap="round" />
      <line x1="44" y1="30" x2="44" y2="34" stroke="#3B82F6" strokeWidth="2" strokeLinecap="round" />
      {/* Shield check mark accent */}
      <path d="M24 42l5 5 11-11" stroke="#2563EB" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}
