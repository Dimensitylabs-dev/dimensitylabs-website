'use client'

import { useEffect, useRef, useState } from 'react'
import { Words } from '@/components/home/split-text'

const STAGES = [
  { name: 'Idea', note: 'A clear problem becomes a product direction.', mark: '01' },
  { name: 'Wireframe', note: 'The core flow takes shape before the detail.', mark: '02' },
  { name: 'Interface', note: 'A considered system makes each interaction feel clear.', mark: '03' },
  { name: 'Live', note: 'A working product is ready to meet its users.', mark: '04' },
] as const

export function Journey() {
  const [stage, setStage] = useState(0)
  const [auto, setAuto] = useState(false)
  const interacted = useRef(false)
  const root = useRef<HTMLElement>(null)

  /* Plays by itself only while on screen, and stops for good once the visitor takes over. */
  useEffect(() => {
    const el = root.current
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const seen = new IntersectionObserver(([entry]) => setAuto(entry.isIntersecting && !interacted.current), {
      threshold: 0.35,
    })
    seen.observe(el)
    return () => seen.disconnect()
  }, [])

  useEffect(() => {
    if (!auto) return
    const timer = window.setTimeout(() => setStage((current) => (current + 1) % STAGES.length), 6200)
    return () => window.clearTimeout(timer)
  }, [auto, stage])

  function takeOver() {
    interacted.current = true
    setAuto(false)
  }

  function chooseStage(next: number) {
    takeOver()
    setStage(next)
  }

  return (
    <section ref={root} className={`wrap dl-journey${auto ? ' is-auto' : ''}`} aria-labelledby="journey-title">
      <div className="dl-journey-copy">
        <p className="kicker mono">The product journey</p>
        <h2 id="journey-title" data-split>
          <span className="light">
            <Words text="From idea to" />
          </span>{' '}
          <Words text="shipped product." start={3} />
        </h2>
        <p className="dl-journey-intro">Good products take shape one clear decision at a time. Move through the stages and see one product evolve.</p>
        <div className="dl-journey-controls">
          <div className="dl-journey-tabs" role="tablist" aria-label="Product stages">
            {STAGES.map((item, index) => (
              <button
                key={item.name}
                type="button"
                role="tab"
                id={`journey-tab-${index}`}
                aria-selected={stage === index}
                aria-controls="journey-panel"
                tabIndex={stage === index ? 0 : -1}
                onClick={() => chooseStage(index)}
                onKeyDown={(event) => {
                  if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
                    event.preventDefault()
                    const direction = event.key === 'ArrowRight' ? 1 : -1
                    const next = (stage + direction + STAGES.length) % STAGES.length
                    chooseStage(next)
                    document.getElementById(`journey-tab-${next}`)?.focus()
                  }
                }}
              >
                <span className="mono">{item.mark}</span>{item.name}
              </button>
            ))}
          </div>
          <label className="dl-journey-range-label mono" htmlFor="journey-range">Explore the process</label>
          <input
            id="journey-range"
            className="dl-journey-range"
            type="range"
            min="0"
            max="3"
            step="1"
            value={stage}
            aria-label="Choose a product stage"
            aria-valuetext={STAGES[stage].name}
            onChange={(event) => chooseStage(Number(event.currentTarget.value))}
            onPointerDown={takeOver}
            onKeyDown={takeOver}
          />
          <div className="dl-journey-range-ends mono"><span>Idea</span><span>Live</span></div>
        </div>
      </div>

      <div
        className="dl-journey-visual"
        data-stage={stage}
        id="journey-panel"
        role="tabpanel"
        aria-labelledby={`journey-tab-${stage}`}
        data-reveal
      >
        <div className="dl-journey-topline mono"><span>PRODUCT STUDY</span><span>{STAGES[stage].mark} / 04</span></div>
        <div className="dl-product" aria-label={`A product mockup in the ${STAGES[stage].name} stage`}>
          <div className="dl-product-sidebar"><i /><i /><i /><i /></div>
          <div className="dl-product-main">
            <div className="dl-product-toolbar"><em className="mono">Live</em><i /><i /><i /></div>
            <div className="dl-product-heading"><span /><span /></div>
            <div className="dl-product-grid">
              <div className="dl-product-card dl-product-card-large"><span /><i /><i /><b /><div className="dl-product-bars" aria-hidden="true">{[42, 64, 50, 78, 60, 92].map((h, n) => (<u key={n} style={{ ['--h' as string]: `${h}%`, ['--i' as string]: n }} />))}</div></div>
              <div className="dl-product-card"><span /><i /><i /></div>
              <div className="dl-product-card"><span /><i /><i /></div>
              <div className="dl-product-card dl-product-card-wide"><span /><i /><i /><b /></div>
            </div>
          </div>
          <div className="dl-product-note mono"><span>FORM / FUNCTION</span><span>01 / 04</span></div>
        </div>
        <div className="dl-journey-caption"><span className="mono">{STAGES[stage].mark}</span><div><h3>{STAGES[stage].name}</h3><p>{STAGES[stage].note}</p></div><span className="dl-journey-arrow" aria-hidden="true">↗</span></div>
      </div>
    </section>
  )
}
