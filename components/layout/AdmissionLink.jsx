"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useEffect } from "react"

const ADMISSION_PATH = "/admission"

// Set on click, read once the admission page has opened.
const navigation = { openAtTop: false }

const jumpToTop = () => {
  window.__lenis?.scrollTo(0, { immediate: true, force: true })
  window.scrollTo(0, 0)
}

export default function AdmissionLink({ className, children }) {
  const pathname = usePathname()

  // The home scroll animation can write its position after Next resets scroll,
  // so reset once more when the admission page has opened.
  useEffect(() => {
    if (pathname !== ADMISSION_PATH || !navigation.openAtTop) return

    navigation.openAtTop = false
    jumpToTop()
  }, [pathname])

  const handleNavigate = () => {
    if (pathname === ADMISSION_PATH) {
      jumpToTop()
      return
    }

    navigation.openAtTop = true
  }

  return (
    <Link href={ADMISSION_PATH} onNavigate={handleNavigate} className={className}>
      {children}
    </Link>
  )
}
