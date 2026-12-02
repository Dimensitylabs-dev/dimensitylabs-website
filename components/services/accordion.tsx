'use client'

import { useState } from 'react'
import { SERVICES } from '@/content/services'

export function ServicesAccordion() {
  const [open, setOpen] = useState<number | null>(0) // first service starts open

  return (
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
  )
}
