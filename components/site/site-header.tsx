'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useCallback, useEffect, useRef, useState } from 'react'
import { openCommandMenu } from './command-menu'
import { LogoMark } from './logo-mark'
import { ServicesMenu } from './mega-menu'
import { ThemeToggle } from './theme-toggle'

const LINKS = [
  { href: '/', label: 'Home' },
  { href: '/services', label: 'Services' },
  { href: '/projects', label: 'Work' },
  { href: '/about', label: 'About' },
  { href: '/careers', label: 'Careers', narrowOnly: true },
]

export function Brand() {
  return (
    <Link className="brand" href="/">
      <LogoMark className="brand-mark" />
      <span className="wordmark">
        DIMENSITY<span>LABS</span>
        <sup className="tm">™</sup>
      </span>
    </Link>
  )
}

export function SiteHeader() {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)

  const navRef = useRef<HTMLElement>(null)
  const pillRef = useRef<HTMLSpanElement>(null)

  const [scrolled, setScrolled] = useState(false)

  useEffect(() => setOpen(false), [pathname])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  /* The glass pill rests under the current page and slides to whatever is hovered. */
  const movePill = useCallback((link?: HTMLElement | null) => {
    const pill = pillRef.current
    if (!pill) return
    const el = link ?? navRef.current?.querySelector<HTMLElement>('a[aria-current="page"]:not(.nav-cta)')
    if (!el || !el.offsetWidth) {
      pill.style.opacity = '0'
      return
    }
    pill.style.opacity = '1'
    pill.style.width = el.offsetWidth + 28 + 'px'
    pill.style.transform = `translateX(${el.offsetLeft - 14}px)`
  }, [])

  useEffect(() => {
    movePill()
    document.fonts?.ready.then(() => movePill())
    const onResize = () => movePill()
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [pathname, movePill])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    const onResize = () => window.innerWidth > 1060 && setOpen(false)
    document.addEventListener('keydown', onKey)
    window.addEventListener('resize', onResize)
    return () => {
      document.removeEventListener('keydown', onKey)
      window.removeEventListener('resize', onResize)
    }
  }, [])

  useEffect(() => {
    const t = window.setTimeout(() => movePill(), 750)
    return () => window.clearTimeout(t)
  }, [scrolled, movePill])

  const current = (href: string) =>
    (href === '/' ? pathname === '/' : pathname.startsWith(href)) ? 'page' : undefined

  return (
    <header className={`site-header${open ? ' menu-open' : ''}${scrolled ? ' is-scrolled' : ''}`} id="site-header">
      <div className="wrap header-inner">
        <Brand />
        <nav className="nav" id="site-nav" aria-label="Main" ref={navRef} onPointerLeave={() => movePill()}>
          <span className="nav-pill" ref={pillRef} aria-hidden="true" />
          {LINKS.map((l) => {
            const link = (
              <Link
                key={l.href}
                href={l.href}
                className={l.narrowOnly ? 'nav-narrow' : undefined}
                aria-current={current(l.href)}
                onPointerEnter={(e) => movePill(e.currentTarget)}
                onFocus={(e) => movePill(e.currentTarget)}
              >
                {l.label}
              </Link>
            )
            return l.href === '/services' ? <ServicesMenu key={l.href}>{link}</ServicesMenu> : link
          })}
          <Link className="nav-cta" href="/contact" aria-current={current('/contact')}>
            Contact
          </Link>
          <Link className="nav-cta nav-cta-solid" href="/contact">
            Start a Project
          </Link>
        </nav>
        <div className="header-actions">
          <Link className="btn btn-outline" href="/contact" data-magnetic>
            Contact <span aria-hidden="true">↗</span>
          </Link>
          <Link className="btn btn-solid" href="/contact" data-magnetic>
            Start a Project
          </Link>
          <button className="search-toggle" type="button" aria-label="Open quick menu" onClick={openCommandMenu}>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <circle cx="11" cy="11" r="6" fill="none" stroke="currentColor" strokeWidth="1.5" />
              <path d="M15.5 15.5L20 20" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          </button>
          <ThemeToggle />
          <button
            className="menu-toggle"
            type="button"
            aria-expanded={open}
            aria-controls="site-nav"
            aria-label="Menu"
            onClick={() => setOpen((o) => !o)}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </div>
    </header>
  )
}
