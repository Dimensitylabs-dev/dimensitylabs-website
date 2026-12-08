'use client'

import { useEffect, useState } from 'react'
import { useTheme } from 'next-themes'

/* next-themes writes data-theme a moment after the click; resolve as soon as it lands. */
function themeApplied() {
  return new Promise<void>((resolve) => {
    const done = () => {
      watch.disconnect()
      window.clearTimeout(timer)
      resolve()
    }
    const watch = new MutationObserver(done)
    const timer = window.setTimeout(done, 120)
    watch.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] })
  })
}

const MARK_RATIO = 264 / 290

/* The mark grows to the middle of the screen, holds a beat, then zooms until its
   solid top-left block covers the whole view. */
function growMark() {
  const width = window.innerWidth
  const height = window.innerHeight
  const cx = width / 2
  const cy = height / 2
  const middle = Math.min(340, width * 0.6)
  const end = 290 * Math.max(cx / 46, cy / 40)
  // Places the point (px, py) of the mark, as fractions of its box, at the screen centre.
  const at = (size: number, px: number, py: number) => ({
    maskSize: `${size}px ${size * MARK_RATIO}px`,
    maskPosition: `${cx - px * size}px ${cy - py * size * MARK_RATIO}px`,
  })
  return document.documentElement.animate(
    [
      { offset: 0, easing: 'cubic-bezier(0.2, 0.8, 0.2, 1)', ...at(0, 0.5, 0.5) },
      { offset: 0.42, easing: 'cubic-bezier(0.75, 0, 0.7, 0.6)', ...at(middle, 0.5, 0.5) },
      { offset: 1, ...at(end, 0.235, 0.245) },
    ],
    { duration: 950, fill: 'both', pseudoElement: '::view-transition-new(root)' },
  )
}

/* Reveals the new theme through the logo where the browser supports view transitions. */
export function revealTheme(apply: () => void) {
  const doc = document as Document & {
    startViewTransition?: (cb: () => Promise<void>) => { ready: Promise<void>; finished: Promise<void> }
  }
  const root = document.documentElement
  if (!doc.startViewTransition || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    apply()
    return
  }
  // A second click while the mark is still growing is ignored.
  if (root.classList.contains('theme-switching')) return
  root.classList.add('theme-switching')
  const transition = doc.startViewTransition(() => {
    const applied = themeApplied()
    // Captured without images, so the mark visibly passes over photos and screenshots too.
    root.classList.add('theme-swap')
    apply()
    return applied
  })
  let mark: Animation | undefined
  transition.ready.then(() => (mark = growMark())).catch(() => {})
  transition.finished.finally(() => {
    // A filled animation would otherwise stay attached and affect the next switch.
    mark?.cancel()
    root.classList.remove('theme-switching', 'theme-swap')
    root.classList.add('theme-settle')
    window.setTimeout(() => root.classList.remove('theme-settle'), 500)
  })
}

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)
  useEffect(() => setMounted(true), [])

  // The site follows the device until the first click, which then flips day and night.
  const dark = mounted && resolvedTheme === 'dark'
  const label = dark ? 'Switch to light mode' : 'Switch to dark mode'

  return (
    <button
      className="theme-toggle"
      type="button"
      aria-label={label}
      title={label}
      onClick={() => revealTheme(() => setTheme(dark ? 'light' : 'dark'))}
    >
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="12" cy="12" r="8" fill="none" stroke="currentColor" strokeWidth="1.5" />
        <path d="M12 4a8 8 0 0 1 0 16z" fill="currentColor" />
      </svg>
    </button>
  )
}
