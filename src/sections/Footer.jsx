import { BrandMark } from '../components/BrandMark'
import { Container } from '../components/Container'

const CURRENT_YEAR = new Date().getFullYear()

/**
 * Minimal footer for SURYA SKYLINE with dynamic current year.
 */
export function Footer({ onNavigate }) {
  return (
    <footer className="border-t border-slate-800/80 bg-midnight-950 py-8">
      <Container className="flex flex-col items-center justify-between gap-4 sm:flex-row">
        <BrandMark
          href="#home"
          onClick={(event) => onNavigate?.(event, 'home')}
        />
        <p className="text-xs tracking-wide text-slate-400 sm:text-sm">
          Designed &amp; Built by Surya &middot; &copy; {CURRENT_YEAR}
        </p>
      </Container>
    </footer>
  )
}
