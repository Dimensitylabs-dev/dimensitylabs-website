'use client'

import { useEffect, useState } from 'react'

/* Invented examples of what a client could get, so they are labelled as samples. */
const SAMPLES = [
  {
    kind: 'Hospitality',
    url: 'yourvenue.com',
    brand: 'Venue',
    title: 'Your big day, booked in minutes',
    note: 'Gallery, availability and enquiries',
    action: 'Check a date',
  },
  {
    kind: 'Industrial AI',
    url: 'yourplant.com',
    brand: 'Plant desk',
    title: 'Ask your manuals anything',
    note: 'Answers with the source cited',
    action: 'Ask a question',
  },
  {
    kind: 'Team workspace',
    url: 'yourteam.com',
    brand: 'Workspace',
    title: 'Every task and chat in one place',
    note: 'Boards, messages and documents',
    action: 'Open board',
  },
]

/* Hero art: one product on a desktop and a phone, changing between samples
   until the visitor picks one. */
export function HeroScreens() {
  const [at, setAt] = useState(0)
  const [auto, setAuto] = useState(true)
  const s = SAMPLES[at]

  useEffect(() => {
    if (!auto || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const timer = window.setInterval(() => setAt((i) => (i + 1) % SAMPLES.length), 3200)
    return () => window.clearInterval(timer)
  }, [auto])

  return (
    <div className="sculpture hxs">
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
      <div className="hxs-stage">
        <span className="hxs-orb" aria-hidden="true" />
        <span className="hxs-moon" aria-hidden="true" />
        <span className="hxs-tag mono">Sample designs</span>
        <div className="hxs-window" aria-hidden="true">
          <div className="hxs-bar">
            <i />
            <i />
            <i />
            <span>{s.url}</span>
          </div>
          <div className="hxs-page">
            <div className="hxs-swap" key={s.kind}>
              <b>{s.brand}</b>
              <div className="hxs-title">{s.title}</div>
              <div className="hxs-note">{s.note}</div>
              <span className="hxs-pill">{s.action}</span>
              <div className="hxs-tiles">
                <em />
                <em />
                <em />
              </div>
            </div>
          </div>
        </div>
        <div className="hxs-phone" aria-hidden="true">
          <div className="hxs-swap" key={s.kind}>
            <b>{s.brand}</b>
            <div className="hxs-art" />
            <div className="hxs-small">{s.title}</div>
            <span className="hxs-pill">{s.action}</span>
          </div>
        </div>
        <div className="hxs-picks" role="group" aria-label="Choose a sample design">
          {SAMPLES.map((x, i) => (
            <button
              key={x.kind}
              type="button"
              aria-pressed={i === at}
              onClick={() => {
                setAt(i)
                setAuto(false)
              }}
            >
              {x.kind}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
