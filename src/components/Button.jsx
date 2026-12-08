const VARIANT_CLASSES = {
  primary:
    'border border-cyan-300/40 bg-gradient-to-r from-cyan-400 to-sky-400 text-slate-950 font-semibold shadow-[0_0_28px_rgba(34,211,238,0.28)] hover:from-cyan-300 hover:to-sky-300 hover:shadow-[0_0_36px_rgba(34,211,238,0.42)] focus-visible:outline-cyan-300',
  secondary:
    'border border-slate-600/70 bg-midnight-800/70 text-slate-100 backdrop-blur-md hover:border-amber-300/50 hover:bg-midnight-800 hover:text-amber-100 hover:shadow-[0_0_24px_rgba(229,185,92,0.14)] focus-visible:outline-amber-300',
}

/**
 * Reusable action button supporting both anchor links and button elements.
 */
export function Button({
  children,
  variant = 'primary',
  className = '',
  href,
  type = 'button',
  ...props
}) {
  const variantStyle = VARIANT_CLASSES[variant] ?? VARIANT_CLASSES.primary
  const baseClass =
    'inline-flex cursor-pointer items-center justify-center gap-2.5 rounded-xl px-6 py-3 text-sm tracking-wide transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 active:scale-[0.98]'
  const classes = `${baseClass} ${variantStyle} ${className}`.trim()

  if (href) {
    return (
      <a href={href} className={classes} {...props}>
        {children}
      </a>
    )
  }

  return (
    <button type={type} className={classes} {...props}>
      {children}
    </button>
  )
}
