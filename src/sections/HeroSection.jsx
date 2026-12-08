import { motion } from 'framer-motion'
import { ArrowRight, ChevronDown, Mail, Sparkles } from 'lucide-react'
import { Button } from '../components/Button'
import { Container } from '../components/Container'
import { SkylineCanvas } from '../components/SkylineCanvas'

const AMBIENT_ORBS = [
  {
    id: 'cyan-top',
    className:
      'right-[14%] top-[22%] h-64 w-64 bg-cyan-400/12 blur-[90px]',
    yRange: [-12, 12],
    duration: 7,
  },
  {
    id: 'gold-horizon',
    className:
      'left-[8%] bottom-[18%] h-56 w-56 bg-amber-400/10 blur-[95px]',
    yRange: [10, -10],
    duration: 9,
  },
]

const FLOATING_LIGHTS = [
  { id: 1, left: '12%', top: '28%', color: 'bg-cyan-300', delay: 0 },
  { id: 2, left: '24%', top: '72%', color: 'bg-amber-300', delay: 1.1 },
  { id: 3, left: '62%', top: '24%', color: 'bg-cyan-200', delay: 0.6 },
  { id: 4, left: '78%', top: '42%', color: 'bg-amber-200', delay: 1.8 },
  { id: 5, left: '88%', top: '28%', color: 'bg-cyan-400', delay: 0.9 },
  { id: 6, left: '70%', top: '66%', color: 'bg-cyan-300', delay: 2.2 },
]

const HEADLINE_LINES = [
  { text: 'Learning with curiosity.', accent: false },
  { text: 'Building with purpose.', accent: true },
]

/**
 * Hero section featuring the SURYA SKYLINE night-city backdrop,
 * introduction, animated headline, action buttons, and scroll indicator.
 */
export function HeroSection({ onNavigate }) {
  return (
    <section
      id="home"
      className="relative flex min-h-screen flex-col justify-between overflow-hidden bg-midnight-950 pt-24 pb-8 sm:pt-28 sm:pb-10"
    >
      <SkylineCanvas />

      {/* Subtle ambient glow orbs and floating city lights */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        {AMBIENT_ORBS.map((orb) => (
          <motion.div
            key={orb.id}
            animate={{ y: orb.yRange }}
            transition={{
              duration: orb.duration,
              repeat: Infinity,
              repeatType: 'reverse',
              ease: 'easeInOut',
            }}
            className={`absolute rounded-full ${orb.className}`}
          />
        ))}

        {FLOATING_LIGHTS.map((light) => (
          <motion.span
            key={light.id}
            style={{ left: light.left, top: light.top }}
            animate={{
              y: [0, -14, 0],
              opacity: [0.25, 0.85, 0.25],
              scale: [0.9, 1.25, 0.9],
            }}
            transition={{
              duration: 4.5 + light.id * 0.4,
              delay: light.delay,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            className={`absolute h-1.5 w-1.5 rounded-full shadow-[0_0_12px_currentColor] ${light.color}`}
          />
        ))}
      </div>

      {/* Main hero content */}
      <Container className="relative z-10 my-auto py-8 sm:py-12">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            className="inline-flex items-center gap-2 rounded-full border border-cyan-400/25 bg-midnight-900/80 px-4 py-1.5 text-xs font-medium tracking-[0.2em] text-cyan-300 uppercase shadow-[0_0_24px_rgba(34,211,238,0.12)] backdrop-blur-md"
          >
            <Sparkles className="h-3.5 w-3.5 text-amber-300" aria-hidden="true" />
            SURYA SKYLINE &middot; The Personal Developer City
          </motion.div>

          {/* Professional introduction */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.1, ease: 'easeOut' }}
            className="mt-6 space-y-1.5"
          >
            <p className="text-lg font-medium text-slate-100 sm:text-xl">
              Hi, I&apos;m <span className="text-cyan-300">Surya</span>.
            </p>
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm font-medium tracking-wide text-slate-300 sm:text-base">
              <span>AI &amp; Machine Learning Student.</span>
              <span
                className="hidden h-1 w-1 rounded-full bg-amber-300/80 sm:inline-block"
                aria-hidden="true"
              />
              <span className="text-amber-200/90">
                Aspiring Software Engineer.
              </span>
            </div>
          </motion.div>

          {/* Animated headline */}
          <h1 className="mt-6 text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl lg:leading-[1.1]">
            {HEADLINE_LINES.map((line, index) => (
              <motion.span
                key={line.text}
                initial={{ opacity: 0, y: 22 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.6,
                  delay: 0.22 + index * 0.14,
                  ease: 'easeOut',
                }}
                className={`block ${
                  line.accent
                    ? 'bg-gradient-to-r from-cyan-300 via-slate-100 to-amber-300 bg-clip-text text-transparent'
                    : 'text-slate-100'
                }`}
              >
                {line.text}
              </motion.span>
            ))}
          </h1>

          {/* Short authentic introduction */}
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.45, ease: 'easeOut' }}
            className="mt-6 max-w-2xl text-base leading-relaxed text-slate-300/90 sm:text-lg"
          >
            I am exploring artificial intelligence, machine learning, and modern
            software development—turning ideas into thoughtful, reliable,
            real-world projects one step at a time.
          </motion.p>

          {/* Action buttons */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.58, ease: 'easeOut' }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <Button
              href="#projects"
              onClick={(event) => onNavigate?.(event, 'projects')}
            >
              Explore My Projects
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>

            <Button
              href="#contact"
              variant="secondary"
              onClick={(event) => onNavigate?.(event, 'contact')}
            >
              <Mail className="h-4 w-4 text-amber-300" aria-hidden="true" />
              Contact Me
            </Button>
          </motion.div>
        </div>
      </Container>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.8 }}
        className="relative z-10 flex justify-center pt-4"
      >
        <a
          href="#about"
          onClick={(event) => onNavigate?.(event, 'about')}
          aria-label="Scroll to explore"
          className="group inline-flex flex-col items-center gap-2 text-[11px] font-medium tracking-[0.24em] text-slate-400 uppercase transition-colors hover:text-cyan-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-400"
        >
          <span>Scroll</span>
          <span className="flex h-8 w-5 items-start justify-center rounded-full border border-slate-600/80 p-1 transition-colors group-hover:border-cyan-400/60">
            <motion.span
              animate={{ y: [0, 10, 0], opacity: [0.9, 0.3, 0.9] }}
              transition={{
                duration: 1.8,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              className="h-1.5 w-1.5 rounded-full bg-cyan-300"
            />
          </span>
          <ChevronDown
            className="h-3.5 w-3.5 text-slate-500 transition-colors group-hover:text-cyan-300"
            aria-hidden="true"
          />
        </a>
      </motion.div>
    </section>
  )
}
