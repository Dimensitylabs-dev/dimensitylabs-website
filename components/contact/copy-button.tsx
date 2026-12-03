'use client'

import { useEffect, useRef, useState } from 'react'

export function CopyButton({ text, label }: { text: string; label: string }) {
  const [done, setDone] = useState(false)
  const timer = useRef<number | undefined>(undefined)
  useEffect(() => () => window.clearTimeout(timer.current), [])

  return (
    <button
      className={`copy${done ? ' is-done' : ''}`}
      type="button"
      aria-label={label}
      onClick={() => {
        navigator.clipboard?.writeText(text).then(
          () => {
            setDone(true)
            window.clearTimeout(timer.current)
            timer.current = window.setTimeout(() => setDone(false), 1600)
          },
          () => {},
        )
      }}
    >
      {done ? 'Copied' : 'Copy'}
    </button>
  )
}
