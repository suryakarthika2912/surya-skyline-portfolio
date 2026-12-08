import { MotionConfig } from 'framer-motion'
import { useCallback, useEffect, useRef, useState } from 'react'
import { NavigationToast } from './components/NavigationToast'
import { NAV_ITEMS } from './constants/navigation'
import { AboutSection } from './sections/AboutSection'
import { AchievementsSection } from './sections/AchievementsSection'
import { ContactSection } from './sections/ContactSection'
import { Footer } from './sections/Footer'
import { HeroSection } from './sections/HeroSection'
import { Navbar } from './sections/Navbar'
import { ProjectsSection } from './sections/ProjectsSection'
import { SkillsSection } from './sections/SkillsSection'

const SECTION_LABELS = Object.fromEntries(
  NAV_ITEMS.map((item) => [item.id, item.label]),
)

/**
 * Root application shell for SURYA SKYLINE.
 */
export function App() {
  const [activeSection, setActiveSection] = useState(() => {
    if (typeof window === 'undefined') return 'home'
    const hashId = window.location.hash.replace('#', '')
    return hashId && SECTION_LABELS[hashId] ? hashId : 'home'
  })
  const [notice, setNotice] = useState(null)
  const timerRef = useRef(null)

  const showPendingNotice = useCallback((sectionId) => {
    const label = SECTION_LABELS[sectionId] ?? 'Section'
    setNotice({
      label: `${label} District`,
      message: `Navigation target #${sectionId} is wired and ready for the next milestone.`,
    })

    if (timerRef.current) {
      clearTimeout(timerRef.current)
    }
    timerRef.current = setTimeout(() => {
      setNotice(null)
    }, 3500)
  }, [])

  const handleNavigate = useCallback(
    (event, sectionId) => {
      event?.preventDefault()
      setActiveSection(sectionId)
      window.history.replaceState(null, '', `#${sectionId}`)

      const target = document.getElementById(sectionId)
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' })
        setNotice(null)
        return
      }

      showPendingNotice(sectionId)
    },
    [showPendingNotice],
  )

  useEffect(() => {
    const syncFromHash = () => {
      const hashId = window.location.hash.replace('#', '')
      if (hashId && SECTION_LABELS[hashId]) {
        setActiveSection(hashId)
        const target = document.getElementById(hashId)
        target?.scrollIntoView({ behavior: 'smooth', block: 'start' })
      }
    }

    const sections = NAV_ITEMS.map((item) =>
      document.getElementById(item.id),
    ).filter(Boolean)

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((entry) => entry.isIntersecting)
        if (visible?.target?.id) {
          setActiveSection(visible.target.id)
        }
      },
      { rootMargin: '-35% 0px -45% 0px', threshold: 0.05 },
    )

    sections.forEach((section) => observer.observe(section))
    window.addEventListener('hashchange', syncFromHash)

    const initialHash = window.location.hash.replace('#', '')
    let rafId = null
    if (initialHash && SECTION_LABELS[initialHash]) {
      rafId = window.requestAnimationFrame(() => {
        const target = document.getElementById(initialHash)
        target?.scrollIntoView({ behavior: 'instant', block: 'start' })
      })
    }

    return () => {
      observer.disconnect()
      window.removeEventListener('hashchange', syncFromHash)
      if (rafId !== null) window.cancelAnimationFrame(rafId)
      if (timerRef.current) clearTimeout(timerRef.current)
    }
  }, [])

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-midnight-950 text-slate-100">
        <Navbar activeSection={activeSection} onNavigate={handleNavigate} />
        <main>
          <HeroSection onNavigate={handleNavigate} />
          <AboutSection />
          <SkillsSection />
          <ProjectsSection />
          <AchievementsSection />
          <ContactSection />
        </main>
        <Footer onNavigate={handleNavigate} />
        <NavigationToast
          notice={notice}
          onDismiss={() => setNotice(null)}
        />
      </div>
    </MotionConfig>
  )
}

export default App
