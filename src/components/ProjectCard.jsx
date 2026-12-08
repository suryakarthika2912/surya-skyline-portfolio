import { ExternalLink } from 'lucide-react'
import { GlassCard } from './GlassCard'
import { SkillChip } from './SkillChip'

function GitHubIcon({ className = '' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z" />
    </svg>
  )
}

const STATUS_BADGE_STYLES = {
  deployed:
    'border-cyan-400/35 bg-cyan-400/12 text-cyan-200 shadow-[0_0_16px_rgba(34,211,238,0.16)]',
  repository: 'border-amber-300/30 bg-amber-300/10 text-amber-200',
  local: 'border-slate-500/35 bg-slate-400/10 text-slate-300',
}

/**
 * Reusable project showcase card built on GlassCard with status distinction,
 * technology chips, and safe external links.
 */
export function ProjectCard({ project, index, className = '' }) {
  const badgeStyle =
    STATUS_BADGE_STYLES[project.statusTone] ?? STATUS_BADGE_STYLES.local
  const hasLinks = Boolean(project.liveUrl || project.githubUrl)

  return (
    <GlassCard
      eyebrow={project.category}
      title={project.title}
      icon={project.icon}
      accent={project.accent}
      delay={index * 0.08}
      className={`h-full hover:-translate-y-1.5 ${className}`.trim()}
    >
      <div className="flex h-full flex-col justify-between gap-6">
        <div>
          <span
            className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-medium tracking-wider uppercase ${badgeStyle}`}
          >
            <span
              className="h-1.5 w-1.5 rounded-full bg-current"
              aria-hidden="true"
            />
            {project.statusLabel}
          </span>

          <p className="mt-4 text-sm leading-relaxed text-slate-300/90">
            {project.description}
          </p>

          <ul className="mt-5 flex flex-wrap gap-2">
            {project.technologies.map((tech) => (
              <SkillChip key={tech} label={tech} accent={project.accent} />
            ))}
          </ul>
        </div>

        <div className="border-t border-slate-800/80 pt-4">
          {hasLinks ? (
            <div className="flex flex-wrap items-center gap-3">
              {project.liveUrl ? (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-cyan-300/40 bg-cyan-400/15 px-3.5 py-2 text-xs font-semibold text-cyan-200 transition-all duration-200 hover:border-cyan-300/70 hover:bg-cyan-400/25 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-300"
                >
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{project.liveLabel ?? 'Live App'}</span>
                </a>
              ) : null}

              {project.githubUrl ? (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-slate-600/80 bg-midnight-950/80 px-3.5 py-2 text-xs font-medium text-slate-200 transition-all duration-200 hover:border-amber-300/50 hover:text-amber-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-300"
                >
                  <GitHubIcon className="h-3.5 w-3.5" />
                  <span>{project.githubLabel ?? 'GitHub'}</span>
                </a>
              ) : null}
            </div>
          ) : (
            <p className="text-xs text-slate-400">
              Repository and deployment links not published yet.
            </p>
          )}
        </div>
      </div>
    </GlassCard>
  )
}
