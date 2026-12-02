'use client'

import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import { ThemeToggle } from './theme-toggle'

const LINKS = [
  { href: '/', label: 'Home' },
  { href: '/services', label: 'Services' },
  { href: '/projects', label: 'Work' },
  { href: '/about', label: 'About' },
]

export function Brand() {
  return (
    <Link className="brand" href="/" aria-label="Dimensity Labs, home">
      <span className="logo-tile">
        <Image src="/dimensity-mark.png" alt="" width={28} height={28} />
      </span>
      <span className="wordmark">
        DIMENSITY<span>LABS</span>
      </span>
    </Link>
  )
}

export function SiteHeader() {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)

  useEffect(() => setOpen(false), [pathname])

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

  const current = (href: string) =>
    (href === '/' ? pathname === '/' : pathname.startsWith(href)) ? 'page' : undefined

  return (
    <header className={`site-header${open ? ' menu-open' : ''}`} id="site-header">
      <div className="wrap header-inner">
        <Brand />
        <nav className="nav" id="site-nav" aria-label="Main">
          {LINKS.map((l) => (
            <Link key={l.href} href={l.href} aria-current={current(l.href)}>
              {l.label}
            </Link>
          ))}
          <Link className="nav-cta" href="/contact" aria-current={current('/contact')}>
            Contact
          </Link>
          <Link className="nav-cta nav-cta-solid" href="/contact">
            Start a Project
          </Link>
        </nav>
        <div className="header-actions">
          <Link className="btn btn-outline" href="/contact">
            Contact <span aria-hidden="true">↗</span>
          </Link>
          <Link className="btn btn-solid" href="/contact">
            Start a Project
          </Link>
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
