'use client'

import Image from 'next/image'
import { useRef } from 'react'
import { FOUNDER_NOTES, TEAM_VOICES } from '@/content/about'
import { useDrift } from '@/components/site/use-drift'
import { Words } from './split-text'

/* Leadership first, then the rest of the team, rolling on its own. Drag, swipe or scroll to move it by hand. */
const VOICES = [
  ...FOUNDER_NOTES.map((f) => ({ name: f.name, role: f.role, photo: f.photo, quote: f.thought })),
  ...TEAM_VOICES,
]

export function FoundersNote() {
  const strip = useRef<HTMLDivElement>(null)
  useDrift(strip, 0.04)

  const row = (hidden: boolean) => (
    <ul className="voices-row" aria-hidden={hidden || undefined}>
      {VOICES.map((v) => (
        <li key={v.name} className="founder voice">
          <blockquote>{v.quote}</blockquote>
          <div className="founder-by">
            <Image src={v.photo} alt="" width={104} height={104} quality={70} />
            <p>
              <strong>{v.name}</strong>
              <span>{v.role}</span>
            </p>
          </div>
        </li>
      ))}
    </ul>
  )

  return (
    <section className="section founders voices" aria-labelledby="founders-title">
      <div className="wrap section-head">
        <div>
          <p className="kicker mono">From our team</p>
          <h2 id="founders-title" data-split>
            <Words text="Straight from the people building it." />
          </h2>
        </div>
      </div>
      <div className="voices-strip" ref={strip} data-cursor="Drag">
        {row(false)}
        {row(true)}
      </div>
    </section>
  )
}
