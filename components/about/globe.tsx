'use client'

import type { PointerEvent } from 'react'
import { useState } from 'react'

/* Delivery-model globe: gentle pointer parallax and the "Overlap by agreement" tooltip. */
export function Globe() {
  const [tip, setTip] = useState(false)
  const show = () => setTip(true)
  const hide = () => setTip(false)

  const move = (e: PointerEvent<HTMLElement>) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    if (!window.matchMedia('(pointer: fine)').matches) return
    const el = e.currentTarget
    const box = el.getBoundingClientRect()
    el.style.setProperty('--gx', (((e.clientX - box.left) / box.width - 0.5) * 2).toFixed(3))
    el.style.setProperty('--gy', (((e.clientY - box.top) / box.height - 0.5) * 2).toFixed(3))
  }
  const leave = (e: PointerEvent<HTMLElement>) => {
    e.currentTarget.style.setProperty('--gx', '0')
    e.currentTarget.style.setProperty('--gy', '0')
  }

  return (
    <figure className="globe-fig" id="globe-fig" data-reveal onPointerMove={move} onPointerLeave={leave}>
      <svg className="globe" viewBox="0 0 520 520" role="img"
               aria-label="Illustration: one origin point in India with lines to client time zones. Overlap is agreed with each client.">
            <defs>
              <pattern id="globe-dots" width="12" height="12" patternUnits="userSpaceOnUse">
                <circle cx="2" cy="2" r="1.1" className="dots"/>
              </pattern>
              <radialGradient id="globe-glow" cx="62%" cy="48%" r="55%">
                <stop offset="0" stopColor="var(--violet)" stopOpacity=".55"/>
                <stop offset="0.6" stopColor="var(--blue)" stopOpacity=".18"/>
                <stop offset="1" stopColor="var(--blue)" stopOpacity="0"/>
              </radialGradient>
              <clipPath id="globe-clip"><circle cx="260" cy="260" r="220"/></clipPath>
            </defs>
            <circle className="sphere" cx="260" cy="260" r="220"/>
            <g clipPath="url(#globe-clip)">
              <rect className="glow" x="40" y="40" width="440" height="440"/>
              <rect x="40" y="40" width="440" height="440" fill="url(#globe-dots)"/>
              <g className="graticule">
                <ellipse cx="260" cy="260" rx="70" ry="220"/>
                <ellipse cx="260" cy="260" rx="140" ry="220"/>
                <ellipse cx="260" cy="260" rx="200" ry="220"/>
                <line x1="260" y1="40" x2="260" y2="480"/>
                <ellipse cx="260" cy="260" rx="220" ry="40"/>
                <ellipse cx="260" cy="160" rx="198" ry="30"/>
                <ellipse cx="260" cy="360" rx="198" ry="30"/>
                <ellipse cx="260" cy="95" rx="150" ry="20"/>
                <ellipse cx="260" cy="425" rx="150" ry="20"/>
              </g>
            </g>
            <circle cx="260" cy="260" r="220" fill="none" stroke="var(--text)" strokeOpacity=".5"/>
            <g className="arcs" id="globe-arcs" role="group" tabIndex={0} onPointerEnter={show} onPointerLeave={hide} onFocus={show} onBlur={hide} aria-label="Connection lines. Overlap by agreement.">
          <path className="arc" d="M318 246 Q234 150 150 190"/>
          <path className="arc" d="M318 246 Q259 228 200 330"/>
          <path className="arc" d="M318 246 Q219 190 120 270"/>
          <path className="arc" d="M318 246 Q349 130 380 150"/>
          <path className="arc" d="M318 246 Q359 235 400 340"/>
          <path className="arc" d="M318 246 Q294 110 270 110"/>
          <circle className="target" cx="150" cy="190" r="4"/>
          <circle className="target" cx="200" cy="330" r="4"/>
          <circle className="target" cx="120" cy="270" r="4"/>
          <circle className="target" cx="380" cy="150" r="4"/>
          <circle className="target" cx="400" cy="340" r="4"/>
          <circle className="target" cx="270" cy="110" r="4"/>
            </g>
            <circle className="pulse" cx="318" cy="246" r="7"/>
            <circle className="pulse pulse-2" cx="318" cy="246" r="7"/>
            <circle className="origin" cx="318" cy="246" r="6"/>
            <path d="M324 241 L356 205 H404" fill="none" stroke="var(--text)" strokeWidth="1"/>
            <text className="globe-label" x="408" y="209">India</text>
          </svg>
      <div className={`globe-tip mono${tip ? ' is-visible' : ''}`} id="globe-tip" role="status">
        Overlap by agreement
      </div>
      <figcaption className="mono">One studio, many time zones. Hover, tap or focus the lines.</figcaption>
    </figure>
  )
}
