'use client'

import { useId, useState } from 'react'

/* A list line that opens to show a little more when it is clicked. */
export function ExpandNote({ title, note }: { title: string; note: string }) {
  const [open, setOpen] = useState(false)
  const id = useId()

  return (
    <>
      <button type="button" className="rule-toggle" aria-expanded={open} aria-controls={id} onClick={() => setOpen((o) => !o)}>
        <span>{title}</span>
        <span className="rule-plus" aria-hidden="true" />
      </button>
      <span id={id} className={`rule-panel${open ? ' is-open' : ''}`} role="region">
        <span className="rule-note">{note}</span>
      </span>
    </>
  )
}
