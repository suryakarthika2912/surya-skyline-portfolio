/**
 * Reusable SURYA SKYLINE emblem and metallic silver wordmark.
 */
export function BrandMark({ href = '#home', onClick, className = '' }) {
  return (
    <a
      href={href}
      onClick={onClick}
      className={`group inline-flex items-center gap-3 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-neon ${className}`.trim()}
      aria-label="SURYA SKYLINE Home"
    >
      <span className="relative flex h-9 w-9 items-center justify-center rounded-lg border border-cyan-400/30 bg-midnight-800/80 shadow-[0_0_20px_rgba(34,211,238,0.16)] transition-all duration-300 group-hover:border-cyan-300/60 group-hover:shadow-[0_0_24px_rgba(34,211,238,0.3)]">
        <svg
          viewBox="0 0 28 28"
          className="h-5 w-5"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M4 22V14H8V22M10 22V8L14 4L18 8V22M20 22V11H24V22"
            stroke="url(#skyline-stroke)"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="14" cy="4" r="1.4" fill="#e5b95c" />
          <defs>
            <linearGradient
              id="skyline-stroke"
              x1="4"
              y1="4"
              x2="24"
              y2="22"
              gradientUnits="userSpaceOnUse"
            >
              <stop stopColor="#22d3ee" />
              <stop offset="0.65" stopColor="#cbd5e1" />
              <stop offset="1" stopColor="#e5b95c" />
            </linearGradient>
          </defs>
        </svg>
      </span>

      <span className="flex flex-col leading-none">
        <span className="text-sm font-semibold tracking-[0.24em] text-slate-100 uppercase sm:text-[15px]">
          SURYA{' '}
          <span className="bg-gradient-to-r from-cyan-300 via-slate-200 to-amber-300 bg-clip-text text-transparent">
            SKYLINE
          </span>
        </span>
        <span className="mt-1 hidden text-[9px] font-medium tracking-[0.28em] text-slate-400 uppercase sm:block">
          Developer City
        </span>
      </span>
    </a>
  )
}
