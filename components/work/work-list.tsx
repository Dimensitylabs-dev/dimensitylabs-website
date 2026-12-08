'use client'

import Image from 'next/image'
import { useState } from 'react'
import { WORK, type Tier } from '@/content/work'

const FILTERS: { tier: Tier | 'all'; label: string }[] = [
  { tier: 'all', label: 'All' },
  { tier: 'live', label: 'Live client' },
  { tier: 'reference', label: 'Reference build' },
  { tier: 'rd', label: 'Internal R&D' },
]

export function WorkList() {
  const [tier, setTier] = useState<Tier | 'all'>('all')
  const [epoch, setEpoch] = useState(0)
  const [open, setOpen] = useState<Set<string>>(new Set())

  const shown = WORK.filter((w) => tier === 'all' || w.tier === tier)
  const touched = epoch > 0

  const choose = (t: Tier | 'all') => {
    setTier(t)
    setEpoch((e) => e + 1)
  }
  const toggle = (id: string) =>
    setOpen((prev) => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })

  return (
    <>
      <div className="filters">
        <div className="wrap filters-inner">
          <div className="filter-group" role="group" aria-label="Filter projects by type">
            {FILTERS.map((f) => (
              <button
                key={f.tier}
                className="filter"
                type="button"
                aria-pressed={tier === f.tier}
                onClick={() => choose(f.tier)}
              >
                {f.label}
              </button>
            ))}
          </div>
          <p className="count mono" aria-live="polite">
            {shown.length} {shown.length === 1 ? 'project' : 'projects'}
          </p>
        </div>
      </div>

      <section className="wrap" aria-label="Projects">
        <h2 className="sr-only">Projects</h2>
        <ul className="work-list">
          {shown.map((w, i) => {
            const isOpen = open.has(w.id)
            return (
              <li
                key={`${w.id}-${epoch}`}
                className={`work-item${w.featured ? ' is-featured' : ''}${touched ? ' is-in is-showing' : ''}`}
                data-tier={w.tier}
                data-reveal
                style={{ ['--delay' as string]: `${(i % 2) * 0.05}s` }}
              >
                <article className="wk">
                  <div className="wk-media" data-cursor="Look">
                    <div
                      className="wk-art"
                      style={{
                        ['--x1' as string]: `${w.art[0]}%`,
                        ['--y1' as string]: `${w.art[1]}%`,
                        ['--x2' as string]: `${w.art[2]}%`,
                        ['--y2' as string]: `${w.art[3]}%`,
                      }}
                    />
                    {w.image ? (
                      <Image
                        className="wk-shot"
                        src={w.image}
                        alt={`${w.title} home page`}
                        fill
                        sizes="(max-width: 860px) 100vw, 640px"
                        quality={72}
                        priority={i < 2}
                      />
                    ) : (
                      <span className="wk-label mono">[Screenshot]</span>
                    )}
                    <span className="wk-tier mono">{w.tierLabel}</span>
                  </div>
                  <div className="wk-info">
                    <p className="wk-meta mono">{w.meta}</p>
                    <h3>{w.title}</h3>
                    <p className="wk-sub">{w.sub}</p>
                    <p className="wk-desc">{w.desc}</p>
                    <ul className="chips" aria-label="Technology">
                      {w.chips.map((c) => (
                        <li key={c}>{c}</li>
                      ))}
                    </ul>
                    {w.url && (
                      <a className="wk-visit" href={w.url} target="_blank" rel="noopener noreferrer">
                        Visit {w.url.replace(/^https?:\/\//, '').replace(/\/$/, '')} <span aria-hidden="true">↗</span>
                      </a>
                    )}
                    <button
                      className="wk-toggle"
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={`cs-${w.id}`}
                      onClick={() => toggle(w.id)}
                    >
                      <span className="label">{isOpen ? 'Hide Case Study' : 'View Case Study'}</span>{' '}
                      <span className="arr" aria-hidden="true">
                        ↓
                      </span>
                    </button>
                    <div className={`wk-panel${isOpen ? ' is-open' : ''}`} id={`cs-${w.id}`}>
                      <div className="wk-panel-inner">
                        <dl>
                          <div>
                            <dt>Overview</dt>
                            <dd>{w.desc}</dd>
                          </div>
                          <div>
                            <dt>Services delivered</dt>
                            <dd>{w.services}</dd>
                          </div>
                          <div>
                            <dt>Technology</dt>
                            <dd>{w.chips.join(', ')}</dd>
                          </div>
                          <div>
                            <dt>About this label</dt>
                            <dd>{w.label}</dd>
                          </div>
                        </dl>
                        <p className="note">A full case-study write-up is not published yet.</p>
                      </div>
                    </div>
                  </div>
                </article>
              </li>
            )
          })}
        </ul>
        <p className={`empty${shown.length === 0 ? ' is-visible' : ''}`}>No projects in this category yet.</p>
      </section>
    </>
  )
}
