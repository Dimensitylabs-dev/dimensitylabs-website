'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'

/* The four pieces of the Dimensity mark, each standing for one service. The shapes are
   the logo's own; the circle cut out of the bottom-left block stays empty. */
const PARTS = [
  {
    name: 'Web and mobile',
    line: 'Apps and websites your customers use.',
    note: 'iOS, Android and responsive web',
    href: '/services/web-development',
    shape: 'M87 77H180V187H63V101Q63 77 87 77Z',
  },
  {
    name: 'AI integration',
    line: 'AI that answers with its sources.',
    note: 'RAG systems, agents and automation',
    href: '/services/ai-integration',
    shape: 'M196 79C248 84 286 130 287 187H196Z',
  },
  {
    name: 'Design and UX',
    line: 'Screens people understand first time.',
    note: 'Research, prototypes and design systems',
    href: '/services#t3',
    shape: 'M63 205H180V323H63ZM123 205a58 58 0 1 0 .1 0Z',
  },
  {
    name: 'Digital change',
    line: 'Old systems moved forward.',
    note: 'Modernisation, cloud and APIs',
    href: '/services#t4',
    shape: 'M196 205H287C286 267 248 316 196 322Z',
  },
]

export function HeroMark() {
  const [at, setAt] = useState(0)
  const [auto, setAuto] = useState(true)
  const part = PARTS[at]

  useEffect(() => {
    if (!auto || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const timer = window.setInterval(() => setAt((i) => (i + 1) % PARTS.length), 2800)
    return () => window.clearInterval(timer)
  }, [auto])

  const pick = (i: number) => {
    setAt(i)
    setAuto(false)
  }

  return (
    <div className="sculpture hxm">
      <span className="plus plus-a" aria-hidden="true">
        +
      </span>
      <span className="plus plus-b" aria-hidden="true">
        +
      </span>
      <div className="coords mono" aria-hidden="true">
        19.0760° N
        <br />
        72.8777° E
      </div>
      <div className="hxm-stage">
        <div className="hxm-mark" role="group" aria-label="Our services, shown on the Dimensity mark">
          <svg viewBox="55 68 290 264" aria-hidden="true">
            {PARTS.map((p, i) => (
              <path
                key={p.name}
                className={`hxm-piece hxm-p${i + 1}${i === at ? ' is-on' : ''}`}
                d={p.shape}
                fillRule="evenodd"
                onClick={() => pick(i)}
                onPointerEnter={() => pick(i)}
              />
            ))}
            <circle className="hxm-stop" cx="308" cy="294" r="28" />
          </svg>
          {PARTS.map((p, i) => (
            <button
              key={p.name}
              type="button"
              className={`hxm-label hxm-l${i + 1}${i === at ? ' is-on' : ''}`}
              aria-pressed={i === at}
              onClick={() => pick(i)}
              onFocus={() => pick(i)}
              onPointerEnter={() => pick(i)}
            >
              {p.name}
            </button>
          ))}
        </div>
        <div className="hxm-say">
          <div className="hxm-swap" key={part.name}>
            <strong>{part.line}</strong>
            <span>{part.note}</span>
          </div>
          <Link href={part.href} aria-label={`Explore ${part.name}`}>
            Explore <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </div>
  )
}
