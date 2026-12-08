import { motion } from 'framer-motion'
import {
  Compass,
  Cpu,
  GraduationCap,
  Layers,
  MapPin,
  Rocket,
  Sparkles,
  Target,
  User,
} from 'lucide-react'
import { Container } from '../components/Container'
import { GlassCard } from '../components/GlassCard'
import { JourneyTimeline } from '../components/JourneyTimeline'
import { SectionHeader } from '../components/SectionHeader'

const INTERESTS = [
  'Artificial Intelligence',
  'Machine Learning',
  'Data Science',
  'Software Development',
]

const JOURNEY_MILESTONES = [
  {
    id: 'curiosity',
    phase: 'Foundation',
    title: 'Curiosity for Computing & Problem Solving',
    description:
      'Built an early drive to understand how software works beneath the surface and how logical thinking turns ideas into working solutions.',
    icon: Sparkles,
    accent: 'cyan',
  },
  {
    id: 'education',
    phase: 'Academic Track',
    title: 'B.E. Artificial Intelligence and Machine Learning',
    description:
      'Pursuing undergraduate engineering studies at KGiSL Institute of Technology in Coimbatore, Tamil Nadu, strengthening core fundamentals.',
    icon: GraduationCap,
    accent: 'silver',
  },
  {
    id: 'domains',
    phase: 'Core Focus',
    title: 'Exploring AI, Data & Software Craft',
    description:
      'Developing fluency across Artificial Intelligence, Machine Learning, Data Science, and Software Development through hands-on learning.',
    icon: Layers,
    accent: 'cyan',
  },
  {
    id: 'horizon',
    phase: 'Horizon',
    title: 'Aspiring Software Engineer',
    description:
      'Focused on becoming a successful software engineer and building meaningful real-world applications with clarity and purpose.',
    icon: Rocket,
    accent: 'gold',
  },
]

/**
 * About Me section ("Beyond the Code") detailing Surya's education,
 * career goals, technical interests, and confirmed journey milestones.
 */
export function AboutSection() {
  return (
    <section
      id="about"
      className="relative scroll-mt-18 overflow-hidden border-t border-slate-800/80 bg-midnight-950 py-20 sm:py-28"
    >
      {/* Subtle midnight-navy ambient glow */}
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_65%_45%_at_18%_20%,rgba(34,211,238,0.09),transparent_65%),radial-gradient(ellipse_55%_40%_at_85%_75%,rgba(229,185,92,0.07),transparent_65%)]"
        aria-hidden="true"
      />

      <Container className="relative z-10">
        <SectionHeader
          eyebrow="About Me"
          icon={User}
          title="Beyond the Code"
          description="I'm Surya, an AI & Machine Learning student at KGiSL Institute of Technology in Coimbatore, Tamil Nadu. Guided by steady curiosity and disciplined engineering, I enjoy bridging intelligent systems with practical software development to create useful real-world applications."
        />

        {/* Three core identity cards */}
        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <GlassCard
            eyebrow="Academic Foundation"
            title="Education"
            icon={GraduationCap}
            accent="cyan"
            delay={0.05}
          >
            <p className="text-base font-medium text-slate-100">
              B.E. Artificial Intelligence and Machine Learning
            </p>
            <p className="mt-2 text-slate-300">
              KGiSL Institute of Technology
            </p>
            <div className="mt-5 inline-flex items-center gap-2 rounded-lg border border-slate-700/80 bg-midnight-950/70 px-3 py-1.5 text-xs text-slate-300">
              <MapPin className="h-3.5 w-3.5 text-cyan-300" aria-hidden="true" />
              <span>Coimbatore, Tamil Nadu</span>
            </div>
          </GlassCard>

          <GlassCard
            eyebrow="Direction & Purpose"
            title="Career Goals"
            icon={Target}
            accent="gold"
            delay={0.12}
          >
            <p className="text-base font-medium text-slate-100">
              Aspiring Software Engineer
            </p>
            <p className="mt-2 text-slate-300/90">
              My goal is to become a successful software engineer and build
              meaningful real-world applications that solve genuine problems
              with clean, dependable design.
            </p>
          </GlassCard>

          <GlassCard
            eyebrow="Focus Domains"
            title="Interests"
            icon={Cpu}
            accent="silver"
            delay={0.19}
            className="md:col-span-2 lg:col-span-1"
          >
            <p className="text-slate-300/90">
              Core areas shaping my learning and technical exploration:
            </p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {INTERESTS.map((interest) => (
                <li
                  key={interest}
                  className="rounded-lg border border-cyan-400/25 bg-midnight-950/75 px-3 py-1.5 text-xs font-medium text-cyan-200 transition-colors hover:border-amber-300/45 hover:text-amber-200"
                >
                  {interest}
                </li>
              ))}
            </ul>
          </GlassCard>
        </div>

        {/* Developer journey timeline */}
        <div className="mt-16 sm:mt-20">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            className="mb-8 flex flex-wrap items-center justify-between gap-4"
          >
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-amber-300/30 bg-amber-300/10 text-amber-300">
                <Compass className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <p className="text-[11px] font-semibold tracking-[0.2em] text-slate-400 uppercase">
                  Skyline Progression
                </p>
                <h3 className="text-xl font-semibold text-slate-100 sm:text-2xl">
                  Developer Journey
                </h3>
              </div>
            </div>
          </motion.div>

          <JourneyTimeline items={JOURNEY_MILESTONES} />
        </div>
      </Container>
    </section>
  )
}
