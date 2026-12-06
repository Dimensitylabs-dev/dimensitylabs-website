'use client'

import { useEffect, useState } from 'react'
import { glideTo } from '@/components/site/smooth-scroll'
import { SERVICES } from '@/content/services'

/* Where the page should rest once row n is open. Rows above it are about to close,
   so their open height is taken off now and the page can travel there in one move. */
function restingTop(n: number) {
  const trigger = document.getElementById(`t${n + 1}`)
  if (!trigger) return null
  let top = 0
  for (let el: HTMLElement | null = trigger; el; el = el.offsetParent as HTMLElement | null) top += el.offsetTop
  for (let i = 1; i <= n; i++) top -= document.getElementById(`p${i}`)?.offsetHeight ?? 0
  return Math.max(0, top - (parseFloat(getComputedStyle(trigger).scrollMarginTop) || 0))
}

export function ServicesAccordion() {
  const [open, setOpen] = useState<number | null>(0) // first service starts open

  /* Open the service named by the address (/services#t3) or picked in the header menu. */
  useEffect(() => {
    const go = (id: string) => {
      const n = Number(/^t(\d)$/.exec(id)?.[1])
      if (!n || n > SERVICES.length) return
      window.clearTimeout(timer)
      // A short wait lets a newly opened page lay out before measuring.
      timer = window.setTimeout(() => {
        const target = restingTop(n - 1)
        setOpen(n - 1)
        if (target !== null) glideTo(target)
      }, 120)
    }
    let timer = 0
    go(window.location.hash.slice(1))
    const onPick = (e: Event) => go((e as CustomEvent<string>).detail)
    window.addEventListener('dl:service', onPick)
    return () => {
      window.clearTimeout(timer)
      window.removeEventListener('dl:service', onPick)
    }
  }, [])

  return (
    <>
    <h2 className="sr-only">All services</h2>
    <div className="acc">
      {SERVICES.map((s, i) => {
        const isOpen = open === i || false
        return (
          <div key={s.title} className={`acc-item${isOpen ? ' is-open' : ''}`}>
            <h3>
              <button
                className="acc-trigger"
                id={`t${i + 1}`}
                type="button"
                aria-expanded={isOpen}
                aria-controls={`p${i + 1}`}
                onClick={() => setOpen(isOpen ? null : i)}
              >
                <span className="num mono">{String(i + 1).padStart(2, '0')}</span>
                <span className="title">{s.title}</span>
                <span className="acc-icon" aria-hidden="true" />
              </button>
            </h3>
            <div className="acc-panel" id={`p${i + 1}`} role="region" aria-labelledby={`t${i + 1}`}>
              <div className="acc-inner">
                <div className="acc-body">
                  <p>{s.body}</p>
                  <ul className="covers">
                    {s.covers.map((c) => (
                      <li key={c}>{c}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        )
      })}
    </div>
    </>
  )
}
