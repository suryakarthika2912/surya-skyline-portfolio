import { AnimatePresence, motion } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { BrandMark } from '../components/BrandMark'
import { Container } from '../components/Container'
import { NAV_ITEMS } from '../constants/navigation'

/**
 * Responsive navigation header for SURYA SKYLINE.
 */
export function Navbar({ activeSection, onNavigate }) {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16)
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setMobileOpen(false)
    }

    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('keydown', onKeyDown)

    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [])

  const handleLinkClick = (event, item) => {
    setMobileOpen(false)
    if (onNavigate) {
      onNavigate(event, item.id)
    }
  }

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'border-b border-cyan-400/20 bg-midnight-950/88 shadow-[0_8px_32px_rgba(4,7,20,0.75)] backdrop-blur-xl'
          : 'border-b border-slate-800/60 bg-midnight-950/60 backdrop-blur-md'
      }`}
    >
      <Container className="flex h-16 items-center justify-between sm:h-18">
        <BrandMark
          href="#home"
          onClick={(event) => handleLinkClick(event, NAV_ITEMS[0])}
        />

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-1 md:flex"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id

            return (
              <a
                key={item.id}
                href={item.href}
                onClick={(event) => handleLinkClick(event, item)}
                aria-current={isActive ? 'page' : undefined}
                className={`relative rounded-lg px-3.5 py-2 text-sm font-medium transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400 ${
                  isActive
                    ? 'text-cyan-300'
                    : 'text-slate-300 hover:text-slate-100'
                }`}
              >
                {isActive ? (
                  <motion.span
                    layoutId="navbar-active-pill"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    className="absolute inset-0 -z-10 rounded-lg border border-cyan-400/30 bg-cyan-400/10 shadow-[0_0_18px_rgba(34,211,238,0.14)]"
                  />
                ) : null}
                {item.label}
              </a>
            )
          })}
        </nav>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav-drawer"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-700/80 bg-midnight-900/80 text-slate-200 transition-colors hover:border-cyan-400/40 hover:text-cyan-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400 md:hidden"
        >
          {mobileOpen ? (
            <X className="h-5 w-5" aria-hidden="true" />
          ) : (
            <Menu className="h-5 w-5" aria-hidden="true" />
          )}
        </button>
      </Container>

      <AnimatePresence>
        {mobileOpen ? (
          <motion.nav
            id="mobile-nav-drawer"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.24, ease: 'easeOut' }}
            className="overflow-hidden border-t border-slate-800/80 bg-midnight-950/95 backdrop-blur-xl md:hidden"
          >
            <Container className="flex flex-col gap-1 py-4">
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id

                return (
                  <a
                    key={item.id}
                    href={item.href}
                    onClick={(event) => handleLinkClick(event, item)}
                    aria-current={isActive ? 'page' : undefined}
                    className={`rounded-lg px-4 py-2.5 text-sm font-medium transition-colors ${
                      isActive
                        ? 'border border-cyan-400/30 bg-cyan-400/10 text-cyan-300'
                        : 'text-slate-300 hover:bg-midnight-800/80 hover:text-slate-100'
                    }`}
                  >
                    {item.label}
                  </a>
                )
              })}
            </Container>
          </motion.nav>
        ) : null}
      </AnimatePresence>
    </header>
  )
}
