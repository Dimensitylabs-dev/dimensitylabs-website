'use client'

import { useRouter } from 'next/navigation'
import { useCallback, useEffect, useRef, useState } from 'react'

const OPEN_EVENT = 'dl:command-menu'
export const openCommandMenu = () => window.dispatchEvent(new Event(OPEN_EVENT))

/* The search lists these four pages and nothing else. */
const PAGES = [
  { label: 'Services', href: '/services' },
  { label: 'Work', href: '/projects' },
  { label: 'About', href: '/about' },
  { label: 'Careers', href: '/careers' },
]

/* Quick menu (Ctrl or Cmd + K). A plain overlay rather than <dialog>, so the custom cursor stays above it. */
export function CommandMenu() {
  const router = useRouter()
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [index, setIndex] = useState(0)
  const input = useRef<HTMLInputElement>(null)
  const returnTo = useRef<HTMLElement | null>(null)

  const close = useCallback(() => {
    setOpen(false)
    returnTo.current?.focus()
  }, [])

  useEffect(() => {
    const show = () => {
      returnTo.current = document.activeElement as HTMLElement | null
      setQuery('')
      setIndex(0)
      setOpen(true)
    }
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        show()
      }
    }
    window.addEventListener(OPEN_EVENT, show)
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener(OPEN_EVENT, show)
      window.removeEventListener('keydown', onKey)
    }
  }, [])

  useEffect(() => {
    if (!open) return
    input.current?.focus()
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  const commands = PAGES.map(({ label, href }) => ({ label, hint: 'Page', run: () => router.push(href) }))
  const found = commands.filter((c) => c.label.toLowerCase().includes(query.trim().toLowerCase()))

  const run = (i: number) => {
    const command = found[i]
    if (!command) return
    close()
    command.run()
  }

  if (!open) return null

  return (
    <div className="cmdk" onClick={close}>
      <div className="cmdk-panel" role="dialog" aria-modal="true" aria-label="Quick menu" onClick={(e) => e.stopPropagation()}>
        <input
          ref={input}
          className="cmdk-input"
          placeholder="Where to?"
          aria-label="Search pages"
          role="combobox"
          aria-expanded="true"
          aria-controls="cmdk-list"
          aria-activedescendant={found[index] ? `cmdk-${index}` : undefined}
          value={query}
          onChange={(e) => {
            setQuery(e.target.value)
            setIndex(0)
          }}
          onKeyDown={(e) => {
            if (e.key === 'Escape') close()
            else if (e.key === 'Enter') run(index)
            else if (e.key === 'ArrowDown' || (e.key === 'Tab' && !e.shiftKey)) {
              e.preventDefault()
              setIndex((i) => (found.length ? (i + 1) % found.length : 0))
            } else if (e.key === 'ArrowUp' || e.key === 'Tab') {
              e.preventDefault()
              setIndex((i) => (found.length ? (i - 1 + found.length) % found.length : 0))
            }
          }}
        />
        <ul className="cmdk-list" id="cmdk-list" role="listbox">
          {found.map((c, i) => (
            <li
              key={c.label}
              id={`cmdk-${i}`}
              role="option"
              aria-selected={i === index}
              onPointerMove={() => setIndex(i)}
              onClick={() => run(i)}
            >
              <span>{c.label}</span>
              <span className="mono">{c.hint}</span>
            </li>
          ))}
          {!found.length && <li className="cmdk-empty">Nothing matches that.</li>}
        </ul>
      </div>
    </div>
  )
}
