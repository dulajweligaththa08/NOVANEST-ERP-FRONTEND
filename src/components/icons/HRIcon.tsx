// HR & Employee Management — green people with a star badge
export function HRIcon({ size = 64 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Left person */}
      <circle cx="18" cy="24" r="8" fill="#86EFAC" />
      <path d="M4 52c0-7.732 6.268-14 14-14 2.09 0 4.07.457 5.847 1.277C21.675 41.09 20 43.864 20 47v5H4z" fill="#86EFAC" />
      {/* Right person */}
      <circle cx="46" cy="24" r="8" fill="#86EFAC" />
      <path d="M60 52H44v-5c0-3.136-1.675-5.91-4.153-7.447A13.945 13.945 0 0 1 46 38c7.732 0 14 6.268 14 14z" fill="#86EFAC" />
      {/* Centre person */}
      <circle cx="32" cy="22" r="10" fill="#16A34A" />
      <path d="M14 56c0-9.941 8.059-18 18-18s18 8.059 18 18H14z" fill="#16A34A" />
      {/* Star badge top-right */}
      <circle cx="50" cy="12" r="9" fill="#22C55E" />
      <path d="M50 7l1.545 3.13 3.455.503-2.5 2.437.59 3.44L50 14.87l-3.09 1.64.59-3.44-2.5-2.437 3.455-.502z"
        fill="white" />
    </svg>
  )
}
