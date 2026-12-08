import { BookOpen, Bot, FolderKanban, Sparkles } from 'lucide-react'
import { Container } from '../components/Container'
import { ProjectCard } from '../components/ProjectCard'
import { SectionHeader } from '../components/SectionHeader'

const PROJECTS = [
  {
    id: 'university-admission-chatbot',
    title: 'University Admission Chatbot',
    category: 'Deployed Application',
    statusLabel: 'Live Deployed',
    statusTone: 'deployed',
    icon: Bot,
    accent: 'cyan',
    description:
      'A chatbot designed to answer KGiSL Institute of Technology admission-related queries.',
    technologies: ['Flask', 'PostgreSQL', 'SQLAlchemy', 'Google Gemini'],
    liveUrl: 'https://university-admission-chatbot-nmux.onrender.com',
    githubUrl:
      'https://github.com/suryakarthika2912/university-admission-chatbot',
  },
  {
    id: 'smart-study-buddy',
    title: 'Smart Study Buddy',
    category: 'Deployed Application',
    statusLabel: 'Live Deployed',
    statusTone: 'deployed',
    icon: BookOpen,
    accent: 'gold',
    description:
      'A smart study assistance project built with Python and SQLite.',
    technologies: ['Python', 'SQLite'],
    liveUrl: 'https://smart-study-buddy-1-6y28.onrender.com/',
    liveLabel: 'Live Demo',
    githubUrl: 'https://github.com/suryakarthika2912/smart-study-buddy',
  },
  {
    id: 'glowsync-ai',
    title: 'GlowSync AI',
    category: 'Project Build',
    statusLabel: 'In Progress',
    statusTone: 'local',
    icon: Sparkles,
    accent: 'silver',
    description: 'A project built using Python and Flask.',
    technologies: ['Python', 'Flask'],
    githubUrl: 'https://github.com/suryakarthika2912/GlowSync-AI',
    githubLabel: 'View on GitHub',
  },
]

/**
 * Projects section ("Innovation District – Things I've Built") showcasing
 * Surya's verified deployed and source-backed builds.
 */
export function ProjectsSection() {
  return (
    <section
      id="projects"
      className="relative scroll-mt-18 overflow-hidden border-t border-slate-800/80 bg-midnight-950 py-20 sm:py-28"
    >
      {/* Atmospheric midnight-navy cyan & gold spotlight */}
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_65%_45%_at_22%_18%,rgba(34,211,238,0.09),transparent_65%),radial-gradient(ellipse_55%_40%_at_82%_82%,rgba(229,185,92,0.08),transparent_65%)]"
        aria-hidden="true"
      />

      <Container className="relative z-10">
        <SectionHeader
          eyebrow="Featured Work"
          icon={FolderKanban}
          title="Innovation District – Things I've Built"
          description="Selected software and AI-oriented projects, clearly distinguishing live deployed applications from source repositories and active builds."
        />

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {PROJECTS.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={index}
              className={index === 2 ? 'md:col-span-2 lg:col-span-1' : ''}
            />
          ))}
        </div>
      </Container>
    </section>
  )
}
