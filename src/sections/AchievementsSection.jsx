import {
  Award,
  CalendarCheck2,
  Compass,
  GraduationCap,
  Trophy,
} from 'lucide-react'
import { Container } from '../components/Container'
import { MilestoneTowerCard } from '../components/MilestoneTowerCard'
import { SectionHeader } from '../components/SectionHeader'
import { ACHIEVEMENT_CATEGORIES } from '../data/achievements'

const CATEGORY_ICONS = {
  'academic-achievements': GraduationCap,
  certifications: Award,
  'technical-events-workshops': CalendarCheck2,
  'learning-milestones': Compass,
}

const CENTERED_TIMELINE_IDS = new Set([
  'academic-achievements',
  'technical-events-workshops',
])

/**
 * Achievements section ("Achievements – The Milestone Tower") presenting
 * confirmed academic milestones, certifications, technical events, and builder progression.
 */
export function AchievementsSection() {
  return (
    <section
      id="achievements"
      className="relative scroll-mt-18 overflow-hidden border-t border-slate-800/80 bg-midnight-950 py-20 sm:py-28"
    >
      {/* Subtle midnight-navy tower glow & decorative vertical spire axis */}
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_45%_at_78%_20%,rgba(229,185,92,0.09),transparent_65%),radial-gradient(ellipse_55%_40%_at_20%_80%,rgba(34,211,238,0.09),transparent_65%)]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-y-0 left-1/2 hidden w-px -translate-x-1/2 bg-gradient-to-b from-transparent via-cyan-400/20 to-transparent lg:block"
        aria-hidden="true"
      />

      <Container className="relative z-10">
        <SectionHeader
          eyebrow="05 · Milestones"
          icon={Trophy}
          title="Achievements – The Milestone Tower"
          description="A structured tower of confirmed academic milestones, certifications, technical events, and hands-on learning progress—designed to grow cleanly as new verified credentials are earned."
        />

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {ACHIEVEMENT_CATEGORIES.map((category, index) => (
            <MilestoneTowerCard
              key={category.id}
              category={category}
              icon={CATEGORY_ICONS[category.id] ?? Trophy}
              index={index}
              centerTimeline={CENTERED_TIMELINE_IDS.has(category.id)}
            />
          ))}
        </div>
      </Container>
    </section>
  )
}
