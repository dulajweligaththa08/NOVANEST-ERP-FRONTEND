// CRM & Customer Management — blue team/people illustrated icon
export function CrmIcon({ size = 64 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Back-left person */}
      <circle cx="18" cy="22" r="8" fill="#93C5FD" />
      <path d="M4 48c0-7.732 6.268-14 14-14h0c2.09 0 4.07.457 5.847 1.277C21.675 37.09 20 39.864 20 43v5H4v-0z" fill="#93C5FD" />
      {/* Back-right person */}
      <circle cx="46" cy="22" r="8" fill="#93C5FD" />
      <path d="M60 48c0 0 0 0 0 0H44v-5c0-3.136-1.675-5.91-4.153-7.447A13.945 13.945 0 0 1 46 34c7.732 0 14 6.268 14 14z" fill="#93C5FD" />
      {/* Centre person (foreground) */}
      <circle cx="32" cy="20" r="10" fill="#2563EB" />
      <path d="M14 52c0-9.941 8.059-18 18-18s18 8.059 18 18H14z" fill="#2563EB" />
      {/* Shine dots */}
      <circle cx="29" cy="17" r="2" fill="#BFDBFE" opacity="0.7" />
    </svg>
  )
}
