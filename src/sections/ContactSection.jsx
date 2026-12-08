import { motion } from 'framer-motion'
import { ArrowUpRight, ExternalLink, Mail, Send, Sparkles } from 'lucide-react'
import { Button } from '../components/Button'
import { Container } from '../components/Container'
import { GlassCard } from '../components/GlassCard'
import { SectionHeader } from '../components/SectionHeader'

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

const CONTACT_CHANNELS = [
  {
    id: 'email',
    eyebrow: 'Direct Inbox',
    title: 'Email',
    displayValue: 'suryakarthika2912@gmail.com',
    description:
      'Reach out directly for software engineering opportunities, internships, or project discussions.',
    href: 'mailto:suryakarthika2912@gmail.com',
    actionLabel: 'Send Email',
    icon: Mail,
    accent: 'cyan',
    external: false,
  },
  {
    id: 'linkedin',
    eyebrow: 'Professional Network',
    title: 'LinkedIn',
    displayValue: 'linkedin.com/in/surya-karthika-487b81377',
    description:
      'Connect professionally and follow updates on my learning journey and technical milestones.',
    href: 'https://www.linkedin.com/in/surya-karthika-487b81377/',
    actionLabel: 'Open LinkedIn',
    icon: LinkedInIcon,
    accent: 'silver',
    external: true,
  },
  {
    id: 'github',
    eyebrow: 'Code & Repositories',
    title: 'GitHub',
    displayValue: 'github.com/suryakarthika2912',
    description:
      'Explore my source code, deployed applications, and ongoing Python and web builds.',
    href: 'https://github.com/suryakarthika2912',
    actionLabel: 'Open GitHub',
    icon: GitHubIcon,
    accent: 'cyan',
    external: true,
  },
]

/**
 * Contact section ("Beyond the Skyline") providing direct email, LinkedIn,
 * and GitHub links alongside a clear email call-to-action.
 */
export function ContactSection() {
  return (
    <section
      id="contact"
      className="relative scroll-mt-18 overflow-hidden border-t border-slate-800/80 bg-midnight-950 py-20 sm:py-28"
    >
      {/* Midnight-blue atmospheric glow and subtle horizon grid */}
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_65%_50%_at_50%_15%,rgba(34,211,238,0.11),transparent_65%),radial-gradient(ellipse_60%_45%_at_80%_85%,rgba(56,189,248,0.08),transparent_65%)]"
        aria-hidden="true"
      />
      <div
        className="skyline-grid-floor pointer-events-none absolute inset-x-0 bottom-0 h-44 opacity-30 [mask-image:linear-gradient(to_top,rgba(0,0,0,0.65),transparent)]"
        aria-hidden="true"
      />

      <Container className="relative z-10">
        <SectionHeader
          eyebrow="06 · Contact"
          icon={Send}
          title="Beyond the Skyline"
        />

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5, delay: 0.08, ease: 'easeOut' }}
          className="mt-4 flex flex-wrap items-center gap-2.5 text-sm font-semibold tracking-[0.22em] text-cyan-300 uppercase sm:text-base"
        >
          <Sparkles className="h-4 w-4 text-sky-300" aria-hidden="true" />
          <span>Connect &bull; Collaborate &bull; Create</span>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5, delay: 0.14, ease: 'easeOut' }}
          className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300/90 sm:text-lg"
        >
          Open to connecting with recruiters, engineers, and fellow builders.
          Whether you want to discuss software development, AI &amp; machine
          learning, or a potential collaboration, feel free to reach out.
        </motion.p>

        {/* Three glassmorphic contact cards */}
        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {CONTACT_CHANNELS.map((channel, index) => (
            <GlassCard
              key={channel.id}
              eyebrow={channel.eyebrow}
              title={channel.title}
              icon={channel.icon}
              accent={channel.accent}
              delay={index * 0.08}
              className={`h-full hover:-translate-y-1 ${
                index === 2 ? 'md:col-span-2 lg:col-span-1' : ''
              }`.trim()}
            >
              <div className="flex flex-1 flex-col justify-between gap-6">
                <div>
                  <p className="text-slate-300/90">{channel.description}</p>
                  <p className="mt-4 break-all rounded-lg border border-slate-800/90 bg-midnight-950/75 px-3 py-2 text-xs font-medium text-cyan-200/95">
                    {channel.displayValue}
                  </p>
                </div>

                <div className="border-t border-slate-800/80 pt-4">
                  <a
                    href={channel.href}
                    target={channel.external ? '_blank' : undefined}
                    rel={channel.external ? 'noopener noreferrer' : undefined}
                    className="inline-flex items-center gap-2 text-xs font-semibold tracking-wide text-cyan-300 transition-colors hover:text-cyan-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-300"
                  >
                    <span>{channel.actionLabel}</span>
                    {channel.external ? (
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    ) : (
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    )}
                  </a>
                </div>
              </div>
            </GlassCard>
          ))}
        </div>

        {/* Direct email call-to-action panel */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, delay: 0.12, ease: 'easeOut' }}
          className="mt-10 flex flex-col items-start justify-between gap-6 rounded-2xl border border-cyan-400/25 bg-midnight-900/75 p-6 backdrop-blur-xl sm:flex-row sm:items-center sm:p-8"
        >
          <div>
            <p className="text-[11px] font-semibold tracking-[0.2em] text-cyan-300 uppercase">
              Ready to Connect
            </p>
            <h3 className="mt-1.5 text-xl font-semibold text-slate-100">
              Start a conversation directly via email
            </h3>
            <p className="mt-1 text-sm text-slate-400">
              suryakarthika2912@gmail.com
            </p>
          </div>

          <Button href="mailto:suryakarthika2912@gmail.com">
            <Mail className="h-4 w-4" aria-hidden="true" />
            <span>Email Surya</span>
          </Button>
        </motion.div>
      </Container>
    </section>
  )
}
