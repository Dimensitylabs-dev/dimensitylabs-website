'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import type { FocusEvent, PointerEvent, ReactNode } from 'react'
import { useEffect, useRef, useState } from 'react'

const ITEMS = [
  { href: '/services/web-development', title: 'Web & Mobile Development', note: 'iOS, Android and responsive web apps' },
  { href: '/services/ai-integration', title: 'AI Integration & Automation', note: 'RAG systems, agents and automation' },
  { href: '/services#t3', title: 'Design & UX Strategy', note: 'Research, prototypes and design systems' },
  { href: '/services#t4', title: 'Digital Transformation', note: 'Modernisation, cloud and APIs' },
]

/* The Services link with its drop-down panel. Opens on hover, or from the arrow button
   for touch and keyboard. Hidden on narrow screens, where the slide-down menu is used. */
export function ServicesMenu({ children }: { children: ReactNode }) {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)
  const pointer = useRef('')
  const timer = useRef(0)
  const toggle = useRef<HTMLButtonElement>(null)

  const show = (next: boolean) => {
    window.clearTimeout(timer.current)
    setOpen(next)
  }

  useEffect(() => show(false), [pathname])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return
      setOpen(false)
      toggle.current?.focus()
    }
    const onDown = (e: Event) => !(e.target as Element).closest('.mega-wrap') && setOpen(false)
    document.addEventListener('keydown', onKey)
    document.addEventListener('pointerdown', onDown)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.removeEventListener('pointerdown', onDown)
    }
  }, [open])

  useEffect(() => () => window.clearTimeout(timer.current), [])

  const enter = (e: PointerEvent) => e.pointerType === 'mouse' && show(true)
  const leave = (e: PointerEvent) => {
    if (e.pointerType !== 'mouse') return
    window.clearTimeout(timer.current)
    timer.current = window.setTimeout(() => setOpen(false), 220)
  }
  const blur = (e: FocusEvent) => !e.currentTarget.contains(e.relatedTarget) && e.relatedTarget && show(false)

  /* A same-page link does not remount the accordion, so tell it which service to open. */
  const pick = (href: string) => {
    show(false)
    const id = href.split('#')[1]
    if (id) window.dispatchEvent(new CustomEvent('dl:service', { detail: id }))
  }

  return (
    <span className={`mega-wrap${open ? ' is-open' : ''}`} onPointerEnter={enter} onPointerLeave={leave} onBlur={blur}>
      {children}
      <button
        ref={toggle}
        className="mega-toggle"
        type="button"
        aria-label="Show services"
        aria-expanded={open}
        aria-controls="services-menu"
        onPointerDown={(e) => (pointer.current = e.pointerType)}
        onClick={(e) => show(e.detail > 0 && pointer.current === 'mouse' ? true : !open)}
      >
        <svg viewBox="0 0 12 12" aria-hidden="true">
          <path d="M3 4.5L6 7.5L9 4.5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      </button>
      <div className="mega" id="services-menu">
        <div className="mega-grid">
          {ITEMS.map((item, i) => (
            <Link key={item.href} className="mega-tile" href={item.href} scroll={!(pathname === '/services' && item.href.includes('#'))} onClick={() => pick(item.href)} style={{ ['--i' as string]: i }}>
              <strong>{item.title}</strong>
              <span>{item.note}</span>
            </Link>
          ))}
        </div>
        <Link className="mega-feature" href="/projects/mend-x" onClick={() => show(false)}>
          <span>Featured · Reference build</span>
          <strong>MEND-X</strong>
          <span>Industrial AI and RAG platform</span>
        </Link>
        <div className="mega-foot">
          <Link href="/services" onClick={() => show(false)}>All services →</Link>
          <Link href="/contact" onClick={() => show(false)}>Start a project →</Link>
        </div>
      </div>
    </span>
  )
}
