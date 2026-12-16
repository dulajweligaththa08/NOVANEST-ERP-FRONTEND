// Document Management — teal open folder with documents inside
export function DocumentsIcon({ size = 64 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Folder back */}
      <path d="M4 22a4 4 0 0 1 4-4h20l4 6h24a4 4 0 0 1 4 4v22a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4V22z" fill="#BAE6FD" />
      {/* Folder front face */}
      <path d="M4 28h56v22a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4V28z" fill="#0EA5E9" />
      {/* Tab */}
      <path d="M4 22a4 4 0 0 1 4-4h20l4 6H4v-2z" fill="#38BDF8" />
      {/* Document 1 (white sheet) */}
      <rect x="16" y="32" width="14" height="16" rx="1.5" fill="white" opacity="0.9" />
      <line x1="19" y1="37" x2="27" y2="37" stroke="#BAE6FD" strokeWidth="1.5" strokeLinecap="round" />
      <line x1="19" y1="41" x2="27" y2="41" stroke="#BAE6FD" strokeWidth="1.5" strokeLinecap="round" />
      <line x1="19" y1="45" x2="24" y2="45" stroke="#BAE6FD" strokeWidth="1.5" strokeLinecap="round" />
      {/* Document 2 (slightly peeking) */}
      <rect x="34" y="30" width="14" height="18" rx="1.5" fill="white" opacity="0.75" />
      <line x1="37" y1="35" x2="45" y2="35" stroke="#BAE6FD" strokeWidth="1.5" strokeLinecap="round" />
      <line x1="37" y1="39" x2="45" y2="39" stroke="#BAE6FD" strokeWidth="1.5" strokeLinecap="round" />
      <line x1="37" y1="43" x2="41" y2="43" stroke="#BAE6FD" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  )
}
