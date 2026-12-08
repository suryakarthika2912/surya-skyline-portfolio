import { motion } from 'framer-motion'

const NODE_ACCENTS = {
  cyan: 'border-cyan-300 bg-cyan-400 shadow-[0_0_16px_rgba(34,211,238,0.85)]',
  gold: 'border-amber-200 bg-amber-300 shadow-[0_0_16px_rgba(229,185,92,0.85)]',
  silver:
    'border-slate-200 bg-slate-300 shadow-[0_0_14px_rgba(203,213,225,0.65)]',
}

/**
 * Reusable vertical skyline timeline for developer milestones.
 */
export function JourneyTimeline({ items }) {
  return (
    <div className="relative pl-7 sm:pl-10">
      {/* Vertical glowing city conduit */}
      <div
        className="pointer-events-none absolute top-2 bottom-2 left-2.5 w-px bg-gradient-to-b from-cyan-400/75 via-slate-400/40 to-amber-300/75 sm:left-3.5"
        aria-hidden="true"
      />

      <ol className="space-y-6">
        {items.map((item, index) => {
          const Icon = item.icon
          const nodeStyle = NODE_ACCENTS[item.accent] ?? NODE_ACCENTS.cyan

          return (
            <motion.li
              key={item.id}
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{
                duration: 0.5,
                delay: index * 0.1,
                ease: 'easeOut',
              }}
              className="relative"
            >
              {/* Timeline beacon node */}
              <span
                className={`absolute top-6 -left-[22px] h-3 w-3 rounded-full border sm:-left-[30px] ${nodeStyle}`}
                aria-hidden="true"
              />

              <div className="rounded-2xl border border-slate-700/60 bg-midnight-900/65 p-5 backdrop-blur-xl transition-colors duration-300 hover:border-cyan-400/35 sm:p-6">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    {Icon ? (
                      <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-cyan-400/25 bg-midnight-800/90 text-cyan-300">
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </span>
                    ) : null}
                    <h4 className="text-base font-semibold text-slate-100 sm:text-lg">
                      {item.title}
                    </h4>
                  </div>

                  <span className="rounded-full border border-slate-700 bg-midnight-950/70 px-3 py-1 text-[11px] font-medium tracking-[0.16em] text-amber-200/90 uppercase">
                    {item.phase}
                  </span>
                </div>

                <p className="mt-3 text-sm leading-relaxed text-slate-300/90">
                  {item.description}
                </p>
              </div>
            </motion.li>
          )
        })}
      </ol>
    </div>
  )
}
