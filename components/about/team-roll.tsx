'use client'

import Image from 'next/image'
import { useRef, useState } from 'react'
import { useDrift } from '@/components/site/use-drift'
import { PEOPLE, TEAM } from '@/content/about'

const BIOS = Object.fromEntries(PEOPLE.map((p) => [p.name, p.bio]))

/* One line of people rolling across the page without stopping. Leaders flip over to show their
   details when clicked; everyone else is a name and title only. */
export function TeamRoll() {
  const [open, setOpen] = useState<string | null>(null)
  const win = useRef<HTMLDivElement>(null)

  useDrift(win)

  const row = (copy: number) =>
    TEAM.map((m) => {
      const hidden = copy > 0
      const front = (
        <span className="roll-front">
          {m.photo ? (
            <Image src={m.photo} alt="" fill sizes="(max-width: 700px) 200px, 232px" quality={70} />
          ) : (
            <span className="roll-initials" aria-hidden="true">
              {m.name.split(' ').map((w) => w[0]).join('')}
            </span>
          )}
          <span className="roll-label">
            <strong>{m.name}</strong>
            <span>{m.role}</span>
          </span>
        </span>
      )

      if (!m.lead && m.href) {
        return (
          <li key={m.name + copy}>
            <a
              className="roll-item is-link"
              href={m.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${m.name}, ${m.role}. Opens their profile in a new tab`}
              tabIndex={hidden ? -1 : 0}
            >
              <span className="roll-flip">{front}</span>
            </a>
          </li>
        )
      }

      if (!m.lead) {
        return (
          <li key={m.name + copy}>
            <div className="roll-item">
              <span className="roll-flip">{front}</span>
            </div>
          </li>
        )
      }

      const flipped = open === m.name
      return (
        <li key={m.name + copy}>
          <button
            type="button"
            className={`roll-item is-lead${m.exact ? ' is-exact' : ''}${flipped ? ' is-open' : ''}`}
            aria-pressed={flipped}
            tabIndex={hidden ? -1 : 0}
            onClick={() => setOpen(flipped ? null : m.name)}
          >
            <span className="roll-flip">
              {front}
              <span className="roll-back">
                <strong>{m.name}</strong>
                <em className="mono">{m.role}</em>
                <span>{BIOS[m.name]}</span>
              </span>
            </span>
          </button>
        </li>
      )
    })

  return (
    <div className="team-roll">
      <div className="roll-window" ref={win}>
        <div className="roll-track">
          <ul className="roll-group" aria-label="Team">
            {row(0)}
          </ul>
          <ul className="roll-group" aria-hidden="true">
            {row(1)}
          </ul>
        </div>
      </div>
    </div>
  )
}
