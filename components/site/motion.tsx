'use client'

import { usePathname } from 'next/navigation'
import { useEffect } from 'react'

/* Motion: scroll reveals, counters, magnetic buttons, card tilt, custom cursor.
   Content is visible without JavaScript or with reduced motion. Pointer effects use
   event delegation so they survive client-side navigation. */

/* Surfaces that catch a moving glass highlight. */
const GLOW = '.card, .int-card, .form-card, .work-media, .person-photo, .glass-dock, .cmdk-panel, .ticker li, .page-head, .cta-block, .fx-card, .contact, .dl-journey-visual, .conviction'

function whenReady(fn: () => void) {
  const root = document.documentElement
  if (!root.classList.contains('has-loader')) {
    fn()
    return () => {}
  }
  document.addEventListener('dl:ready', fn, { once: true })
  return () => document.removeEventListener('dl:ready', fn)
}

function animateCount(el: HTMLElement) {
  const end = parseFloat(el.dataset.count ?? '')
  const from = parseFloat(el.dataset.from ?? '0')
  const suffix = el.dataset.suffix ?? ''
  if (Number.isNaN(end) || end === from) return
  const duration = 1350
  let start: number | null = null
  const tick = (time: number) => {
    if (start === null) start = time
    const t = Math.min((time - start) / duration, 1)
    const eased = 1 - Math.pow(1 - t, 3)
    el.textContent = Math.round(from + (end - from) * eased) + (t === 1 ? suffix : '')
    if (t < 1) requestAnimationFrame(tick)
  }
  requestAnimationFrame(tick)
}

/* Reveals and counters: re-run on every route change. */
function useScrollEffects() {
  const pathname = usePathname()
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const reveals = document.querySelectorAll<HTMLElement>('[data-reveal], [data-split]')
    const counters = document.querySelectorAll<HTMLElement>('[data-count]')
    let revealObs: IntersectionObserver | undefined
    let countObs: IntersectionObserver | undefined

    const cancel = whenReady(() => {
      if (reduced || !('IntersectionObserver' in window)) {
        reveals.forEach((el) => el.classList.add('is-in'))
        return
      }
      revealObs = new IntersectionObserver(
        (entries) =>
          entries.forEach((e) => {
            if (!e.isIntersecting) return
            e.target.classList.add('is-in')
            revealObs?.unobserve(e.target)
          }),
        { threshold: 0.04, rootMargin: '0px 0px -4% 0px' },
      )
      reveals.forEach((el) => revealObs!.observe(el))
      countObs = new IntersectionObserver(
        (entries) =>
          entries.forEach((e) => {
            if (!e.isIntersecting) return
            animateCount(e.target as HTMLElement)
            countObs?.unobserve(e.target)
          }),
        { threshold: 0.6 },
      )
      counters.forEach((el) => countObs!.observe(el))
    })

    return () => {
      cancel()
      revealObs?.disconnect()
      countObs?.disconnect()
    }
  }, [pathname])
}

/* Pointer effects: delegated, mounted once. */
function usePointerEffects() {
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const fine = window.matchMedia('(pointer: fine) and (hover: hover)').matches
    if (reduced || !fine) return

    const root = document.documentElement
    const dot = document.querySelector<HTMLElement>('.cursor-dot')
    const ring = document.querySelector<HTMLElement>('.cursor-ring')
    const mouse = { x: -100, y: -100 }
    const pos = { x: -100, y: -100 }
    let magnet: HTMLElement | null = null
    let tilt: HTMLElement | null = null
    let raf = 0
    let glowRaf = 0
    let last = 0

    const onMove = (event: PointerEvent) => {
      mouse.x = event.clientX
      mouse.y = event.clientY
      if (dot) dot.style.transform = `translate(${mouse.x}px,${mouse.y}px)`

      const target = event.target as Element | null
      const m = target?.closest<HTMLElement>('[data-magnetic]') ?? null
      if (magnet && magnet !== m) magnet.style.transform = ''
      magnet = m
      if (m) {
        const box = m.getBoundingClientRect()
        const dx = event.clientX - (box.left + box.width / 2)
        const dy = event.clientY - (box.top + box.height / 2)
        m.style.transform = `translate(${dx * 0.1}px,${dy * 0.14}px)`
      }

      const t = target?.closest<HTMLElement>('[data-tilt]') ?? null
      if (tilt && tilt !== t) {
        tilt.style.setProperty('--tx', '0deg')
        tilt.style.setProperty('--ty', '0deg')
      }
      tilt = t
      if (t) {
        const box = t.getBoundingClientRect()
        const x = (event.clientX - box.left) / box.width - 0.5
        const y = (event.clientY - box.top) / box.height - 0.5
        t.style.setProperty('--tx', (-y * 3).toFixed(2) + 'deg')
        t.style.setProperty('--ty', (x * 3).toFixed(2) + 'deg')
      }

      const glow = target?.closest<HTMLElement>(GLOW)
      if (glow) {
        cancelAnimationFrame(glowRaf)
        glowRaf = requestAnimationFrame(() => {
          const box = glow.getBoundingClientRect()
          glow.style.setProperty('--sx', mouse.x - box.left + 'px')
          glow.style.setProperty('--sy', mouse.y - box.top + 'px')
        })
      }

      const hot = target?.closest(
        'a[href], button:not(:disabled), [role="button"], [role="link"], [role="tab"], [role="option"], [role="menuitem"], label, select, summary, [onclick], input[type="checkbox"], input[type="radio"], input[type="submit"], input[type="range"]',
      )
      const label = target?.closest<HTMLElement>('[data-cursor]')?.dataset.cursor ?? ''
      // Text fields keep the system I-beam, so hide the arrow there instead of showing two cursors.
      const typing = target?.closest(
        'input:not([type="checkbox"], [type="radio"], [type="submit"], [type="button"], [type="range"], [type="file"]), textarea, [contenteditable="true"]',
      )
      dot?.classList.toggle('is-text', !!typing)
      dot?.classList.toggle('is-hover', !!hot && !typing)
      if (ring) {
        if (ring.textContent !== label) ring.textContent = label
        ring.classList.toggle('has-label', !!label)
        ring.classList.toggle('is-hover', !!hot && !label)
      }

      // The system pointer is hidden only once the custom one is on screen.
      if (dot && ring) {
        root.classList.add('has-cursor')
        root.classList.remove('cursor-out')
      }
    }

    const onDown = () => ring?.classList.add('is-down')
    const onUp = () => ring?.classList.remove('is-down')
    const onLeave = () => root.classList.add('cursor-out')
    // Scrolling moves the page under a still pointer, so drop any stale hover label.
    const onScroll = () => {
      dot?.classList.remove('is-hover')
      if (!ring) return
      ring.textContent = ''
      ring.classList.remove('has-label', 'is-hover')
    }

    if (dot && ring) {
      const follow = (time = 0) => {
        // Same speed on 60Hz and 120Hz screens, and no jump after a dropped frame.
        const step = last ? Math.min((time - last) / 16.67, 3) : 1
        last = time
        const k = 1 - Math.pow(1 - 0.26, step)
        const dx = mouse.x - pos.x
        const dy = mouse.y - pos.y
        pos.x += dx * k
        pos.y += dy * k
        // The resting dot stretches along its path; the lens and labels stay level.
        const plain = !ring.classList.contains('is-hover') && !ring.classList.contains('has-label')
        const pull = plain ? Math.min(Math.hypot(dx, dy) / 110, 1) : 0
        const angle = pull > 0.01 ? Math.atan2(dy, dx) : 0
        ring.style.transform = `translate(${pos.x}px,${pos.y}px) rotate(${angle}rad) scale(${1 + pull * 1.4},${1 - pull * 0.45})`
        raf = requestAnimationFrame(follow)
      }
      follow()
    }

    window.addEventListener('pointermove', onMove, { passive: true })
    window.addEventListener('pointerdown', onDown, { passive: true })
    window.addEventListener('pointerup', onUp, { passive: true })
    root.addEventListener('pointerleave', onLeave)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerdown', onDown)
      window.removeEventListener('pointerup', onUp)
      root.removeEventListener('pointerleave', onLeave)
      window.removeEventListener('scroll', onScroll)
      cancelAnimationFrame(raf)
      cancelAnimationFrame(glowRaf)
      root.classList.remove('has-cursor')
    }
  }, [])
}

/* Liquid ripple from the press point, on touch and mouse alike. */
function useRipple() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const onDown = (e: PointerEvent) => {
      const el = (e.target as Element | null)?.closest<HTMLElement>('.btn, .filter, .copy, .dock-btn')
      if (!el) return
      const box = el.getBoundingClientRect()
      const drop = document.createElement('span')
      drop.className = 'ripple'
      drop.setAttribute('aria-hidden', 'true')
      drop.style.left = e.clientX - box.left + 'px'
      drop.style.top = e.clientY - box.top + 'px'
      el.appendChild(drop)
      window.setTimeout(() => drop.remove(), 950)
    }
    window.addEventListener('pointerdown', onDown, { passive: true })
    return () => window.removeEventListener('pointerdown', onDown)
  }, [])
}

export function Motion() {
  useScrollEffects()
  usePointerEffects()
  useRipple()
  return (
    <>
      <div className="cursor-dot" aria-hidden="true" />
      <div className="cursor-ring" aria-hidden="true" />
    </>
  )
}
