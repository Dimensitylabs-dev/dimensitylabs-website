'use client'

import { useEffect, useRef, useState } from 'react'
import { PROCESS } from '@/content/services'

/* The line fills as the section scrolls through the viewport. */
export function Timeline() {
  const ref = useRef<HTMLOListElement>(null)
  const [active, setActive] = useState(0)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let ticking = false

    const update = () => {
      const box = el.getBoundingClientRect()
      const anchor = window.innerHeight * 0.62
      const progress = reduced ? 1 : Math.min(Math.max((anchor - box.top) / box.height, 0), 1)
      el.style.setProperty('--p', progress.toFixed(3))
      let n = 0
      PROCESS.forEach((_, i) => {
        if (progress > i / PROCESS.length + 0.02 || reduced) n = i + 1
      })
      setActive(n)
    }
    const onScroll = () => {
      if (ticking) return
      ticking = true
      requestAnimationFrame(() => {
        update()
        ticking = false
      })
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    update()
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  return (
    <ol className="timeline" ref={ref}>
      {PROCESS.map((p, i) => (
        <li key={p.title} className={`step${i < active ? ' is-active' : ''}`}>
          <span className="num mono">{String(i + 1).padStart(2, '0')}</span>
          <h3>{p.title}</h3>
          <ul>
            {p.points.map((pt) => (
              <li key={pt}>{pt}</li>
            ))}
          </ul>
        </li>
      ))}
    </ol>
  )
}
