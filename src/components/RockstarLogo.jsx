export default function RockstarLogo({ className = "w-40 h-auto", wordmark = true }) {
  return (
    <div className={className} aria-label="Rockstar Karaoke logo">
      <svg viewBox="0 0 700 160" xmlns="http://www.w3.org/2000/svg" className="w-full h-auto">
        <defs>
          <linearGradient id="logoGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopOpacity="1" className="[stop-color:currentColor]" />
            <stop offset="100%" stopOpacity="0.75" className="[stop-color:currentColor]" />
          </linearGradient>
        </defs>
        <g fill="currentColor">
          <path d="M88 8l18.9 57.9H168L120.5 95l18.9 57.9L88 122.1 36.6 152.9 55.5 95 8 65.9h61.1z" fill="url(#logoGrad)" />
        </g>
        <g transform="translate(190,20)" fill="currentColor">
          <rect x="0" y="0" width="22" height="85" rx="11" />
          <circle cx="11" cy="100" r="11" />
          <rect x="-3" y="30" width="28" height="8" rx="4" />
          <rect x="-3" y="45" width="28" height="8" rx="4" />
        </g>
        {wordmark && (
          <g transform="translate(240,120)" className="fill-current">
            <text x="0" y="0" fontFamily="Impact, 'Bebas Neue', sans-serif" fontSize="86" letterSpacing="1" className="[paint-order:stroke] [stroke:#000] [stroke-width:4]">
              ROCKSTAR
            </text>
            <text x="2" y="30" fontFamily="'Inter', system-ui, sans-serif" fontSize="28" className="uppercase tracking-[0.35em]">
              KARAOKE · SAN ANTONIO
            </text>
          </g>
        )}
      </svg>
    </div>
  );
}
