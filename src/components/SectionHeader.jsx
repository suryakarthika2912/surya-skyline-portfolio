import { motion } from 'framer-motion'

/**
 * Reusable section heading with futuristic eyebrow badge, title, and lead copy.
 */
export function SectionHeader({
  eyebrow,
  icon: Icon,
  title,
  description,
  className = '',
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.55, ease: 'easeOut' }}
      className={`max-w-3xl ${className}`.trim()}
    >
      {eyebrow ? (
        <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/25 bg-midnight-900/80 px-3.5 py-1 text-xs font-medium tracking-[0.2em] text-cyan-300 uppercase backdrop-blur-md">
          {Icon ? (
            <Icon className="h-3.5 w-3.5 text-amber-300" aria-hidden="true" />
          ) : null}
          <span>{eyebrow}</span>
        </div>
      ) : null}

      <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-100 sm:text-4xl lg:text-[2.65rem]">
        <span className="bg-gradient-to-r from-slate-100 via-cyan-100 to-amber-200 bg-clip-text text-transparent">
          {title}
        </span>
      </h2>

      <div
        className="mt-4 h-px w-24 bg-gradient-to-r from-cyan-400 via-slate-300/60 to-amber-300/60"
        aria-hidden="true"
      />

      {description ? (
        <p className="mt-5 text-base leading-relaxed text-slate-300/90 sm:text-lg">
          {description}
        </p>
      ) : null}
    </motion.div>
  )
}
