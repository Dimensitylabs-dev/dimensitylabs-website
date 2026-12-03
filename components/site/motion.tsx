'use client'

import { usePathname } from 'next/navigation'
import { useEffect } from 'react'

/* Motion: scroll reveals, counters, magnetic buttons, card tilt, custom cursor.
   Content is visible without JavaScript or with reduced motion. Pointer effects use
   event delegation so they survive client-side navigation. */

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
  const duration = 1400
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
        { threshold: 0.15, rootMargin: '0px 0px -6% 0px' },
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
        m.style.transform = `translate(${dx * 0.22}px,${dy * 0.3}px)`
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
        t.style.setProperty('--tx', (-y * 7).toFixed(2) + 'deg')
        t.style.setProperty('--ty', (x * 7).toFixed(2) + 'deg')
      }

      const hot = target?.closest('a, button, [data-tilt], input, textarea, select, summary')
      ring?.classList.toggle('is-hover', !!hot)
    }

    if (dot && ring) {
      root.classList.add('has-cursor')
      const follow = () => {
        pos.x += (mouse.x - pos.x) * 0.16
        pos.y += (mouse.y - pos.y) * 0.16
        ring.style.transform = `translate(${pos.x}px,${pos.y}px)`
        raf = requestAnimationFrame(follow)
      }
      follow()
    }

    window.addEventListener('pointermove', onMove, { passive: true })
    return () => {
      window.removeEventListener('pointermove', onMove)
      cancelAnimationFrame(raf)
      root.classList.remove('has-cursor')
    }
  }, [])
}

export function Motion() {
  useScrollEffects()
  usePointerEffects()
  return (
    <>
      <div className="cursor-dot" aria-hidden="true" />
      <div className="cursor-ring" aria-hidden="true" />
    </>
  )
}
