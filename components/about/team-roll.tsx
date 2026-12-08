'use client'

import Image from 'next/image'
import { useEffect, useRef, useState } from 'react'
import { PEOPLE, TEAM } from '@/content/about'

const BIOS = Object.fromEntries(PEOPLE.map((p) => [p.name, p.bio]))

/* One line of people rolling across the page without stopping. Leaders flip over to show their
   details when clicked; everyone else is a name and title only. */
export function TeamRoll() {
  const [open, setOpen] = useState<string | null>(null)
  const win = useRef<HTMLDivElement>(null)

  /* Drifts on its own, can be scrolled by hand, pauses while touched/hovered/flipped, then resumes. */
  useEffect(() => {
    const el = win.current
    if (!el) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let paused = false
    let visible = true
    let raf = 0
    let last = 0
    let pos = el.scrollLeft
    let resume: ReturnType<typeof setTimeout> | undefined
    const half = () => el.scrollWidth / 2

    const step = (t: number) => {
      const dt = Math.min(t - last, 64)
      last = t
      if (!paused && visible) {
        pos = el.scrollLeft + dt * 0.045
        if (pos >= half()) pos -= half()
        el.scrollLeft = pos
      }
      raf = requestAnimationFrame(step)
    }
    const hold = () => {
      paused = true
      clearTimeout(resume)
    }
    const release = (delay = 1800) => {
      clearTimeout(resume)
      resume = setTimeout(() => (paused = false), delay)
    }
    const onScroll = () => {
      const h = half()
      if (el.scrollLeft <= 0) el.scrollLeft += h
      else if (el.scrollLeft >= h * 2 - el.clientWidth - 1) el.scrollLeft -= h
    }
    const onEnter = (e: PointerEvent) => e.pointerType === 'mouse' && hold()
    const onLeave = (e: PointerEvent) => e.pointerType === 'mouse' && release(400)
    const onWheel = () => { hold(); release() }

    el.scrollLeft = 1
    raf = requestAnimationFrame(step)
    el.addEventListener('pointerenter', onEnter)
    el.addEventListener('pointerleave', onLeave)
    el.addEventListener('pointerdown', hold)
    el.addEventListener('pointerup', () => release())
    el.addEventListener('touchstart', hold, { passive: true })
    el.addEventListener('touchend', () => release(), { passive: true })
    el.addEventListener('wheel', onWheel, { passive: true })
    el.addEventListener('scroll', onScroll, { passive: true })
    const io = new IntersectionObserver((e) => (visible = e[0].isIntersecting))
    io.observe(el)
    return () => {
      cancelAnimationFrame(raf)
      clearTimeout(resume)
      io.disconnect()
      el.removeEventListener('pointerenter', onEnter)
      el.removeEventListener('pointerleave', onLeave)
      el.removeEventListener('pointerdown', hold)
      el.removeEventListener('wheel', onWheel)
      el.removeEventListener('scroll', onScroll)
    }
  }, [])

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
