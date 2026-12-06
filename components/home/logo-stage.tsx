'use client'

import type { PointerEvent } from 'react'
import { LogoMark } from '@/components/site/logo-mark'

function Letters({ text, start }: { text: string; start: number }) {
  return (
    <span className="stage-word">
      {text.split('').map((letter, i) => (
        <span key={i} style={{ ['--i' as string]: start + i }}>
          {letter}
        </span>
      ))}
    </span>
  )
}

/* Home page playground: the mark comes apart around the pointer and the name rises
   letter by letter. */
export function LogoStage() {
  const move = (e: PointerEvent<HTMLDivElement>) => {
    const box = e.currentTarget.getBoundingClientRect()
    e.currentTarget.style.setProperty('--px', (((e.clientX - box.left) / box.width - 0.5) * 2).toFixed(3))
    e.currentTarget.style.setProperty('--py', (((e.clientY - box.top) / box.height - 0.5) * 2).toFixed(3))
  }
  const leave = (e: PointerEvent<HTMLDivElement>) => {
    e.currentTarget.style.setProperty('--px', '0')
    e.currentTarget.style.setProperty('--py', '0')
  }

  return (
    <section className="wrap" aria-label="Dimensity Labs™">
      <div className="logo-stage" onPointerMove={move} onPointerLeave={leave} data-cursor="Play" data-reveal>
        <LogoMark />
        <p className="stage-name" role="img" aria-label="Dimensity Labs™">
          <Letters text="DIMENSITY" start={0} />
          <Letters text="LABS" start={9} />
          <sup className="stage-tm">™</sup>
        </p>
      </div>
    </section>
  )
}
