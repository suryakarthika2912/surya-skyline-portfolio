import { motion } from 'framer-motion'

const ACCENT_STYLES = {
  cyan: {
    border: 'border-cyan-400/20 hover:border-cyan-300/45',
    glow: 'hover:shadow-[0_12px_40px_rgba(34,211,238,0.12)]',
    topLine: 'from-cyan-400/70 via-cyan-300/20 to-transparent',
    iconBox:
      'border-cyan-400/30 bg-cyan-400/10 text-cyan-300 shadow-[0_0_20px_rgba(34,211,238,0.15)]',
  },
  gold: {
    border: 'border-amber-300/20 hover:border-amber-300/45',
    glow: 'hover:shadow-[0_12px_40px_rgba(229,185,92,0.12)]',
    topLine: 'from-amber-300/70 via-amber-200/20 to-transparent',
    iconBox:
      'border-amber-300/30 bg-amber-300/10 text-amber-300 shadow-[0_0_20px_rgba(229,185,92,0.15)]',
  },
  silver: {
    border: 'border-slate-500/25 hover:border-slate-300/45',
    glow: 'hover:shadow-[0_12px_40px_rgba(203,213,225,0.1)]',
    topLine: 'from-slate-300/60 via-cyan-300/20 to-transparent',
    iconBox:
      'border-slate-400/30 bg-slate-400/10 text-slate-200 shadow-[0_0_20px_rgba(203,213,225,0.12)]',
  },
}

/**
 * Reusable glassmorphic card with subtle neon/metallic accent and entrance motion.
 */
export function GlassCard({
  title,
  eyebrow,
  icon: Icon,
  accent = 'cyan',
  delay = 0,
  children,
  className = '',
}) {
  const styles = ACCENT_STYLES[accent] ?? ACCENT_STYLES.cyan

  return (
    <motion.article
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.55, delay, ease: 'easeOut' }}
      className={`group relative flex flex-col overflow-hidden rounded-2xl border bg-midnight-900/75 p-6 backdrop-blur-xl transition-all duration-300 sm:p-7 ${styles.border} ${styles.glow} ${className}`.trim()}
    >
      <div
        className={`pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r ${styles.topLine}`}
        aria-hidden="true"
      />

      <div className="flex items-start justify-between gap-4">
        <div>
          {eyebrow ? (
            <p className="text-[11px] font-semibold tracking-[0.2em] text-slate-400 uppercase">
              {eyebrow}
            </p>
          ) : null}
          <h3 className="mt-1 text-lg font-semibold text-slate-100 sm:text-xl">
            {title}
          </h3>
        </div>

        {Icon ? (
          <span
            className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border transition-transform duration-300 group-hover:scale-105 ${styles.iconBox}`}
          >
            <Icon className="h-5 w-5" aria-hidden="true" />
          </span>
        ) : null}
      </div>

      <div className="mt-5 flex flex-1 flex-col text-sm leading-relaxed text-slate-300">
        {children}
      </div>
    </motion.article>
  )
}
