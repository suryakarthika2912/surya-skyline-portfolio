import { AnimatePresence, motion } from 'framer-motion'
import { Compass, X } from 'lucide-react'

/**
 * Unobtrusive feedback toast when navigating to unbuilt section anchors.
 */
export function NavigationToast({ notice, onDismiss }) {
  return (
    <AnimatePresence>
      {notice ? (
        <motion.div
          role="status"
          aria-live="polite"
          initial={{ opacity: 0, y: 16, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 12, scale: 0.96 }}
          transition={{ duration: 0.25, ease: 'easeOut' }}
          className="fixed right-5 bottom-5 z-50 flex max-w-sm items-center gap-3 rounded-xl border border-cyan-400/30 bg-midnight-900/95 px-4 py-3 text-sm text-slate-200 shadow-[0_12px_40px_rgba(4,7,20,0.75)] backdrop-blur-xl"
        >
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-amber-300/30 bg-amber-300/10 text-amber-300">
            <Compass className="h-4 w-4" aria-hidden="true" />
          </span>
          <div className="min-w-0 flex-1">
            <p className="font-medium text-slate-100">{notice.label}</p>
            <p className="text-xs text-slate-400">{notice.message}</p>
          </div>
          <button
            type="button"
            onClick={onDismiss}
            aria-label="Dismiss notification"
            className="rounded-md p-1 text-slate-400 transition-colors hover:bg-slate-800 hover:text-slate-100"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </motion.div>
      ) : null}
    </AnimatePresence>
  )
}
