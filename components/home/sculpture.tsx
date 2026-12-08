'use client'

import { useEffect, useRef } from 'react'

/* Hero glass sculpture: eased pointer parallax. Float and glow are pure CSS. */
export function Sculpture() {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    if (!window.matchMedia('(pointer: fine)').matches) return

    const target = { x: 0, y: 0 }
    const current = { x: 0, y: 0 }
    let visible = true
    let running = false
    let raf = 0

    const step = () => {
      current.x += (target.x - current.x) * 0.07
      current.y += (target.y - current.y) * 0.07
      el.style.setProperty('--rx', (current.x * 9).toFixed(3))
      el.style.setProperty('--ry', (current.y * 7).toFixed(3))
      const settled = Math.abs(target.x - current.x) < 0.001 && Math.abs(target.y - current.y) < 0.001
      if (settled || !visible) {
        running = false
        return
      }
      raf = requestAnimationFrame(step)
    }
    const start = () => {
      if (running || !visible) return
      running = true
      raf = requestAnimationFrame(step)
    }
    const onMove = (e: PointerEvent) => {
      target.x = (e.clientX / window.innerWidth - 0.5) * 2
      target.y = (e.clientY / window.innerHeight - 0.5) * 2
      start()
    }

    window.addEventListener('pointermove', onMove, { passive: true })
    const io = new IntersectionObserver((entries) => {
      visible = entries[0].isIntersecting
      if (visible) start()
    })
    io.observe(el)
    return () => {
      window.removeEventListener('pointermove', onMove)
      io.disconnect()
      cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <div className="sculpture" id="sculpture" ref={ref}>
      <div className="sc-float" aria-hidden="true">
        <div className="sc-stage">
          <div className="glass glass-3" />
          <div className="glass glass-2" />
          <div className="glass glass-1">
            <span className="glow" />
          </div>
          <svg className="orbit" viewBox="0 0 600 600">
            <g>
              <ellipse cx="300" cy="300" rx="285" ry="110" transform="rotate(-18 300 300)" />
            </g>
          </svg>
        </div>
      </div>
      <p className="hero-fact hero-fact-a">
        <i aria-hidden="true" />
        Founders on every project
      </p>
      <p className="hero-fact hero-fact-b">
        <i aria-hidden="true" />
        India-based · Remote-first
      </p>
      <div className="coords mono" aria-hidden="true">
        Mumbai, India
        <br />
        19.0760° N · 72.8777° E
      </div>
    </div>
  )
}
