import { Component, Suspense, lazy, useEffect, useRef, useState } from 'react'

const SkylineThreeScene = lazy(() => import('./SkylineThreeScene'))

class SkylineErrorBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false }
  }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  render() {
    if (this.state.hasError) {
      return null
    }
    return this.props.children
  }
}

function FallbackSkylineSvg() {
  return (
    <svg
      viewBox="0 0 1440 420"
      preserveAspectRatio="none"
      className="pointer-events-none absolute inset-x-0 bottom-0 h-[55%] w-full opacity-55"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="city-silhouette" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0e1b3d" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#040714" stopOpacity="1" />
        </linearGradient>
      </defs>
      <path
        d="M0 420V290H48V240H96V300H145V210H195V275H245V185H292V265H350V225H405V285H475V245H530V305H610V235H670V290H740V195H790V270H850V150H902V255H952V120H998V230H1045V85H1095V210H1150V135H1208V245H1268V170H1322V260H1380V195H1440V420Z"
        fill="url(#city-silhouette)"
      />
      <line
        x1="1045"
        y1="85"
        x2="1095"
        y2="85"
        stroke="#22d3ee"
        strokeWidth="2"
      />
      <line
        x1="952"
        y1="120"
        x2="998"
        y2="120"
        stroke="#e5b95c"
        strokeWidth="2"
      />
      <line
        x1="850"
        y1="150"
        x2="902"
        y2="150"
        stroke="#22d3ee"
        strokeWidth="2"
      />
    </svg>
  )
}

/**
 * Layered night-skyline backdrop combining atmospheric gradients with a
 * lazily loaded Three.js / React Three Fiber procedural skyline.
 */
export function SkylineCanvas() {
  const pointerRef = useRef({ x: 0, y: 0 })
  const [reducedMotion, setReducedMotion] = useState(
    () =>
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  )

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    const onMotionChange = (event) => setReducedMotion(event.matches)
    const onPointerMove = (event) => {
      pointerRef.current.x = (event.clientX / window.innerWidth - 0.5) * 2
      pointerRef.current.y = -(event.clientY / window.innerHeight - 0.5) * 2
    }

    mediaQuery.addEventListener('change', onMotionChange)
    window.addEventListener('pointermove', onPointerMove, { passive: true })

    return () => {
      mediaQuery.removeEventListener('change', onMotionChange)
      window.removeEventListener('pointermove', onPointerMove)
    }
  }, [])

  return (
    <div
      className="pointer-events-none absolute inset-0 overflow-hidden bg-midnight-950"
      aria-hidden="true"
    >
      {/* Atmospheric midnight navy + cyan/gold horizon glow */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_55%_at_72%_32%,rgba(34,211,238,0.16),transparent_65%),radial-gradient(ellipse_60%_45%_at_25%_75%,rgba(229,185,92,0.08),transparent_60%)]" />

      {/* Fallback SVG skyline for instant first paint and non-WebGL contexts */}
      <FallbackSkylineSvg />

      {/* Lazily loaded procedural 3D skyline */}
      <SkylineErrorBoundary>
        <Suspense fallback={null}>
          <div className="absolute inset-0 opacity-95">
            <SkylineThreeScene
              pointerRef={pointerRef}
              reducedMotion={reducedMotion}
            />
          </div>
        </Suspense>
      </SkylineErrorBoundary>

      {/* Subtle perspective grid floor + readability vignette */}
      <div className="skyline-grid-floor absolute inset-x-0 bottom-0 h-40 [mask-image:linear-gradient(to_top,rgba(0,0,0,0.55),transparent)]" />
      <div className="absolute inset-0 bg-gradient-to-r from-midnight-950/92 via-midnight-950/65 to-midnight-950/25" />
      <div className="absolute inset-0 bg-gradient-to-t from-midnight-950 via-transparent to-midnight-950/75" />
    </div>
  )
}
