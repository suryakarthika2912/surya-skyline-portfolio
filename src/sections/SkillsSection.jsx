import {
  Binary,
  BrainCircuit,
  Code2,
  Cpu,
  Database,
  Globe,
  Wrench,
} from 'lucide-react'
import { Container } from '../components/Container'
import { GlassCard } from '../components/GlassCard'
import { SectionHeader } from '../components/SectionHeader'
import { SkillChip } from '../components/SkillChip'

const SKILL_CATEGORIES = [
  {
    id: 'programming-languages',
    eyebrow: 'Core Syntax',
    title: 'Programming Languages',
    icon: Code2,
    accent: 'cyan',
    description:
      'Foundational languages used for software logic, scripting, and problem solving.',
    skills: ['Python', 'Java'],
  },
  {
    id: 'cs-fundamentals',
    eyebrow: 'Engineering Base',
    title: 'Computer Science Fundamentals',
    icon: Binary,
    accent: 'silver',
    description:
      'Core analytical concepts that support structured, maintainable code.',
    skills: [
      'Data Structures and Algorithms',
      'Object-Oriented Programming',
      'Problem Solving',
    ],
  },
  {
    id: 'ai-data',
    eyebrow: 'Intelligent Systems',
    title: 'AI & Data',
    icon: BrainCircuit,
    accent: 'gold',
    description:
      'Domains of study focused on data-driven modeling and intelligent applications.',
    skills: [
      'Artificial Intelligence',
      'Machine Learning',
      'Data Science',
      'Statistics',
    ],
  },
  {
    id: 'databases',
    eyebrow: 'Data Storage',
    title: 'Database Technologies',
    icon: Database,
    accent: 'cyan',
    description:
      'Relational data modeling, querying, and persistence technologies.',
    skills: ['SQL', 'PostgreSQL', 'SQLite'],
  },
  {
    id: 'web-development',
    eyebrow: 'Web Stack',
    title: 'Web Development',
    icon: Globe,
    accent: 'silver',
    description:
      'Technologies for building responsive interfaces and backend web services.',
    skills: ['HTML', 'CSS', 'JavaScript', 'Flask'],
  },
  {
    id: 'developer-tools',
    eyebrow: 'Workflow',
    title: 'Developer Tools',
    icon: Wrench,
    accent: 'gold',
    description:
      'Everyday tools for version control, collaboration, and code authoring.',
    skills: ['Git', 'GitHub', 'VS Code'],
  },
]

/**
 * Skills section ("Technology District – Tools Behind My Ideas") presenting
 * categorized technical capabilities using glassmorphic cards.
 */
export function SkillsSection() {
  return (
    <section
      id="skills"
      className="relative scroll-mt-18 overflow-hidden border-t border-slate-800/80 bg-midnight-950 py-20 sm:py-28"
    >
      {/* Subtle midnight-navy ambient glow and horizon grid accent */}
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_45%_at_80%_18%,rgba(34,211,238,0.09),transparent_65%),radial-gradient(ellipse_50%_40%_at_15%_82%,rgba(229,185,92,0.07),transparent_65%)]"
        aria-hidden="true"
      />
      <div
        className="skyline-grid-floor pointer-events-none absolute inset-0 opacity-25 [mask-image:radial-gradient(ellipse_75%_65%_at_50%_50%,rgba(0,0,0,0.7),transparent)]"
        aria-hidden="true"
      />

      <Container className="relative z-10">
        <SectionHeader
          eyebrow="Skills & Stack"
          icon={Cpu}
          title="Technology District – Tools Behind My Ideas"
          description="Languages, computer science fundamentals, AI concepts, databases, web technologies, and developer tools I work with as I learn and build."
        />

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {SKILL_CATEGORIES.map((category, index) => (
            <GlassCard
              key={category.id}
              eyebrow={category.eyebrow}
              title={category.title}
              icon={category.icon}
              accent={category.accent}
              delay={index * 0.06}
              className="hover:-translate-y-1"
            >
              <p className="text-slate-300/90">{category.description}</p>

              <ul className="mt-5 flex flex-wrap gap-2.5">
                {category.skills.map((skill) => (
                  <SkillChip
                    key={skill}
                    label={skill}
                    accent={category.accent}
                  />
                ))}
              </ul>
            </GlassCard>
          ))}
        </div>
      </Container>
    </section>
  )
}
