import { motion } from 'framer-motion'
import { Award, BadgeCheck, Calendar, ExternalLink } from 'lucide-react'
import { Button } from './Button'
import { GlassCard } from './GlassCard'

const NODE_COLORS = {
  cyan: 'border-cyan-300 bg-cyan-400 shadow-[0_0_12px_rgba(34,211,238,0.8)]',
  gold: 'border-amber-200 bg-amber-300 shadow-[0_0_12px_rgba(229,185,92,0.8)]',
  silver:
    'border-slate-200 bg-slate-300 shadow-[0_0_10px_rgba(203,213,225,0.65)]',
}

function LinkedInIcon({ className = '' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
    </svg>
  )
}

function CertificateEntry({ entry }) {
  const metrics = [
    { label: 'Consolidated Score', value: entry.score },
    { label: 'Online Assignments', value: entry.assignmentsScore },
    { label: 'Proctored Exam', value: entry.examScore },
    { label: 'Duration', value: entry.duration },
    { label: 'Session', value: entry.session },
    { label: 'Credits', value: entry.credits },
  ]

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center gap-2.5">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-300/45 bg-amber-300/15 px-3 py-1 text-[11px] font-semibold tracking-wider text-amber-200 uppercase shadow-[0_0_16px_rgba(229,185,92,0.18)]">
          <Award className="h-3.5 w-3.5" aria-hidden="true" />
          {entry.grade} Grade
        </span>
        <span className="inline-flex items-center rounded-full border border-cyan-400/35 bg-cyan-400/12 px-3 py-1 text-[11px] font-semibold text-cyan-200">
          Consolidated Score: {entry.score}
        </span>
      </div>

      <div className="space-y-1">
        <h4 className="text-sm font-semibold text-slate-100 sm:text-base">
          {entry.title}
        </h4>
        <p className="text-xs font-medium text-cyan-300/90">
          {entry.provider} &ndash; IIT Mandi
        </p>
      </div>

      <dl className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {metrics.map((metric) => (
          <div
            key={metric.label}
            className="rounded-lg border border-slate-800/90 bg-midnight-900/70 px-3 py-2.5"
          >
            <dt className="text-[10px] font-medium tracking-wider text-slate-400 uppercase">
              {metric.label}
            </dt>
            <dd className="mt-1 text-xs font-semibold text-slate-100">
              {metric.value}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  )
}

function EventEntry({ entry }) {
  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-2">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-400/35 bg-cyan-400/12 px-3 py-1 text-[11px] font-semibold tracking-wider text-cyan-200 uppercase">
          <BadgeCheck className="h-3.5 w-3.5" aria-hidden="true" />
          {entry.recognition}
        </span>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-700 bg-midnight-900/80 px-3 py-1 text-[11px] font-medium text-slate-300">
          <Calendar className="h-3 w-3 text-amber-300" aria-hidden="true" />
          {entry.date}
        </span>
      </div>

      <div>
        <h4 className="text-sm font-semibold text-slate-100 sm:text-base">
          {entry.title}
        </h4>
        <dl className="mt-3 space-y-1.5 text-xs">
          <div className="flex flex-wrap gap-x-2">
            <dt className="text-slate-400">Organizer:</dt>
            <dd className="font-medium text-cyan-300/95">{entry.organizer}</dd>
          </div>
          <div className="flex flex-wrap gap-x-2">
            <dt className="text-slate-400">In collaboration with:</dt>
            <dd className="font-medium text-amber-200/95">
              {entry.collaboration}
            </dd>
          </div>
        </dl>
      </div>

      {entry.linkedInUrl ? (
        <div className="pt-1">
          <Button
            variant="secondary"
            href={entry.linkedInUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="px-4 py-2 text-xs"
          >
            <LinkedInIcon className="h-4 w-4 text-cyan-300" />
            <span>View on LinkedIn</span>
            <ExternalLink
              className="h-3.5 w-3.5 text-slate-400"
              aria-hidden="true"
            />
          </Button>
        </div>
      ) : null}
    </div>
  )
}

function StandardEntry({ entry }) {
  return (
    <>
      <h4 className="text-sm font-semibold text-slate-100">{entry.title}</h4>

      {entry.context ? (
        <p className="mt-1 text-xs font-medium text-cyan-300/90">
          {entry.context}
        </p>
      ) : null}

      {entry.detail ? (
        <p className="mt-2 text-xs leading-relaxed text-slate-400">
          {entry.detail}
        </p>
      ) : null}
    </>
  )
}

/**
 * Reusable milestone card for the Achievements tower, featuring decorative
 * timeline nodes and rich renderers for standard, certificate, and event items.
 */
export function MilestoneTowerCard({
  category,
  icon,
  index,
  centerTimeline = false,
  className = '',
}) {
  const nodeColor = NODE_COLORS[category.accent] ?? NODE_COLORS.cyan
  const hasEntries = category.entries.length > 0

  return (
    <GlassCard
      eyebrow={`${category.tier} · ${category.eyebrow}`}
      title={category.title}
      icon={icon}
      accent={category.accent}
      delay={index * 0.08}
      className={`h-full hover:-translate-y-1 ${className}`.trim()}
    >
      <div className="flex flex-1 flex-col gap-5">
        <p className="text-slate-300/90">{category.summary}</p>

        {hasEntries ? (
          <div
            className={
              centerTimeline ? 'flex flex-1 items-center' : ''
            }
          >
            <div className="relative w-full pl-6">
              {/* Decorative vertical tower rail */}
              <div
                className="pointer-events-none absolute top-2 bottom-2 left-1.5 w-px bg-gradient-to-b from-cyan-400/70 via-slate-400/40 to-amber-300/70"
                aria-hidden="true"
              />

              <ol className="space-y-4">
                {category.entries.map((entry, entryIndex) => (
                  <motion.li
                    key={entry.id}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.05 }}
                    transition={{
                      duration: 0.4,
                      delay: entryIndex * 0.07,
                      ease: 'easeOut',
                    }}
                    className="relative rounded-xl border border-slate-800/90 bg-midnight-950/75 p-4 sm:p-5"
                  >
                    <span
                      className={`absolute top-5 -left-[22px] h-2.5 w-2.5 rounded-full border ${nodeColor}`}
                      aria-hidden="true"
                    />

                    {entry.type === 'certificate' ? (
                      <CertificateEntry entry={entry} />
                    ) : entry.type === 'event' ? (
                      <EventEntry entry={entry} />
                    ) : (
                      <StandardEntry entry={entry} />
                    )}
                  </motion.li>
                ))}
              </ol>
            </div>
          </div>
        ) : (
          <div className="relative flex flex-1 items-center rounded-xl border border-dashed border-slate-700/80 bg-midnight-950/55 p-5">
            <div className="flex items-start gap-3">
              <span
                className={`mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full border opacity-80 ${nodeColor}`}
                aria-hidden="true"
              />
              <div>
                <p className="text-xs font-semibold tracking-[0.16em] text-amber-200/90 uppercase">
                  Awaiting Verified Entries
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                  {category.emptyMessage}
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </GlassCard>
  )
}
