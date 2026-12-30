"use client"

// Plain hash link with a smooth scroll through the site's Lenis instance.
export default function ScrollToRegistration({ targetId, className, children }) {
  const handleClick = (event) => {
    const target = document.getElementById(targetId)
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches

    if (!target || !window.__lenis || reduceMotion) return

    event.preventDefault()
    window.__lenis.scrollTo(target)
    target.focus({ preventScroll: true })
  }

  return (
    <a href={`#${targetId}`} onClick={handleClick} className={className}>
      {children}
    </a>
  )
}
