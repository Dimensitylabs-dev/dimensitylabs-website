'use client'

import { useEffect, useRef } from 'react'
import { INTEGRITY } from '@/content/services'

/* Icons draw in when each card enters the viewport. */
export function Integrity() {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const cards = ref.current?.querySelectorAll<HTMLElement>('.int-card') ?? []
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced || !('IntersectionObserver' in window)) {
      cards.forEach((c) => c.classList.add('is-in'))
      return
    }
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (!e.isIntersecting) return
          e.target.classList.add('is-in')
          io.unobserve(e.target)
        }),
      { threshold: 0.3 },
    )
    cards.forEach((c) => io.observe(c))
    return () => io.disconnect()
  }, [])

  return (
    <div className="integrity" ref={ref}>
      {INTEGRITY.map((c) => (
        <article key={c.title} className="int-card">
          <svg viewBox="0 0 44 44" aria-hidden="true">
            {c.circles?.map(([cx, cy, r]) => (
              <circle key={`${cx}${cy}${r}`} className="draw" cx={cx} cy={cy} r={r} />
            ))}
            {c.paths.map((d) => (
              <path key={d} className="draw" d={d} />
            ))}
          </svg>
          <h3>{c.title}</h3>
        </article>
      ))}
      <article className="int-card" style={{ background: 'transparent', borderStyle: 'dashed' }}>
        <p className="mono" style={{ color: 'var(--dl-muted)' }}>
          Plainly
        </p>
        <h3>We do not claim certifications beyond the practices listed here.</h3>
      </article>
    </div>
  )
}
