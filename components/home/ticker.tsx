'use client'

import { useRef } from 'react'
import { STACK } from '@/content/services'
import { useDrift } from '@/components/site/use-drift'

/* The stack as a band of glass chips. Drifts on its own; drag, swipe or scroll it to move it by hand. */
export function Ticker() {
  const track = useRef<HTMLDivElement>(null)
  useDrift(track, 0.06)

  const row = (hidden: boolean) => (
    <ul aria-hidden={hidden || undefined}>
      {STACK.map(([category, tech]) => (
        <li key={tech}>
          <span className="mono">{category}</span>
          <strong>{tech}</strong>
        </li>
      ))}
    </ul>
  )
  return (
    <section className="ticker" aria-label="Technologies we build with">
      <div className="ticker-track" ref={track} data-cursor="Drag">
        {row(false)}
        {row(true)}
      </div>
    </section>
  )
}
