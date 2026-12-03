'use client'

import { useEffect, useState } from 'react'
import { useTheme } from 'next-themes'

const MODES = ['system', 'light', 'dark'] as const
const LABELS = { system: 'System', light: 'Light', dark: 'Dark' } as const

export function ThemeToggle() {
  const { theme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)
  useEffect(() => setMounted(true), [])

  const mode = (mounted && theme && theme in LABELS ? theme : 'system') as (typeof MODES)[number]
  const label = `Appearance: ${LABELS[mode]}`

  return (
    <button
      className="theme-toggle"
      type="button"
      aria-label={`${label}. Click to change.`}
      title={label}
      onClick={() => setTheme(MODES[(MODES.indexOf(mode) + 1) % MODES.length])}
    >
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="12" cy="12" r="8" fill="none" stroke="currentColor" strokeWidth="1.5" />
        <path d="M12 4a8 8 0 0 1 0 16z" fill="currentColor" />
      </svg>
    </button>
  )
}
