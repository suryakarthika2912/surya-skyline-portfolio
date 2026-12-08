import { motion } from 'framer-motion'

const CHIP_ACCENTS = {
  cyan: 'border-cyan-400/20 hover:border-cyan-300/50 hover:bg-cyan-400/10 hover:text-cyan-200',
  gold: 'border-amber-300/20 hover:border-amber-300/50 hover:bg-amber-300/10 hover:text-amber-200',
  silver:
    'border-slate-500/25 hover:border-slate-300/50 hover:bg-slate-400/10 hover:text-slate-100',
}

const DOT_ACCENTS = {
  cyan: 'bg-cyan-400 shadow-[0_0_8px_rgba(34,211,238,0.85)]',
  gold: 'bg-amber-300 shadow-[0_0_8px_rgba(229,185,92,0.85)]',
  silver: 'bg-slate-300 shadow-[0_0_8px_rgba(203,213,225,0.75)]',
}

/**
 * Reusable interactive skill pill with subtle glow indicator and hover motion.
 */
export function SkillChip({ label, accent = 'cyan' }) {
  const chipStyle = CHIP_ACCENTS[accent] ?? CHIP_ACCENTS.cyan
  const dotStyle = DOT_ACCENTS[accent] ?? DOT_ACCENTS.cyan

  return (
    <motion.li
      whileHover={{ y: -2, scale: 1.02 }}
      transition={{ duration: 0.18, ease: 'easeOut' }}
      className={`inline-flex items-center gap-2 rounded-lg border bg-midnight-950/80 px-3 py-1.5 text-xs font-medium text-slate-200 transition-colors duration-200 ${chipStyle}`}
    >
      <span
        className={`h-1.5 w-1.5 shrink-0 rounded-full ${dotStyle}`}
        aria-hidden="true"
      />
      <span>{label}</span>
    </motion.li>
  )
}
