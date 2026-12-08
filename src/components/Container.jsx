/**
 * Reusable centered layout container with responsive horizontal padding.
 */
export function Container({ children, className = '' }) {
  return (
    <div className={`mx-auto w-full max-w-7xl px-5 sm:px-8 ${className}`.trim()}>
      {children}
    </div>
  )
}
