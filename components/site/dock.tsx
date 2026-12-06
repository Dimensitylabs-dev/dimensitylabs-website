'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'
import { openCommandMenu } from './command-menu'

/* Scroll progress line plus a floating liquid-glass dock. */
export function Dock() {
  const pathname = usePathname()
  const bar = useRef<HTMLDivElement>(null)
  const ring = useRef<SVGCircleElement>(null)
  const [shown, setShown] = useState(false)

  useEffect(() => {
    let raf = 0
    const update = () => {
      raf = 0
      const max = document.documentElement.scrollHeight - window.innerHeight
      const p = max > 0 ? Math.min(window.scrollY / max, 1) : 0
      if (bar.current) bar.current.style.transform = `scaleX(${p})`
      if (ring.current) ring.current.style.strokeDashoffset = String(1 - p)
      // Appears after the first screenful and steps aside for the footer.
      setShown(window.scrollY > 480 && max - window.scrollY > 220)
    }
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [pathname])

  return (
    <>
      <div className="progress" ref={bar} aria-hidden="true" />
      <div className={`glass-dock${shown ? ' is-shown' : ''}`} inert={!shown}>
        <button
          className="dock-btn dock-top"
          type="button"
          aria-label="Back to top"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        >
          <svg viewBox="0 0 44 44" aria-hidden="true">
            <circle className="track" cx="22" cy="22" r="19" />
            <circle className="fill" cx="22" cy="22" r="19" pathLength="1" ref={ring} />
            <path d="M22 28V16M16.5 21.5L22 16l5.5 5.5" />
          </svg>
        </button>
        <button className="dock-btn dock-search" type="button" onClick={openCommandMenu}>
          Quick menu <kbd>⌘K</kbd>
        </button>
        {pathname !== '/contact' && (
          <Link className="btn btn-solid" href="/contact">
            Start a Project
          </Link>
        )}
      </div>
    </>
  )
}
