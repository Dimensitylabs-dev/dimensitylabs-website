'use client'

import { useEffect, useRef } from 'react'

const TEXT =
  'We started Dimensity Labs because sales promises kept outrunning engineering. So founders and engineering leads do the work, and you talk to the people building your product.'

/* Words light up as you scroll through. Fully lit without JavaScript or with reduced motion. */
export function Statement() {
  const ref = useRef<HTMLParagraphElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const words = Array.from(el.querySelectorAll('span'))
    let raf = 0
    const update = () => {
      raf = 0
      const box = el.getBoundingClientRect()
      const p = (window.innerHeight * 0.85 - box.top) / (box.height + window.innerHeight * 0.3)
      words.forEach((w, i) => w.classList.toggle('is-dim', i / words.length > p))
    }
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('scroll', onScroll)
    }
  }, [])

  return (
    <section className="wrap statement" aria-label="Why we started">
      <p ref={ref}>
        {TEXT.split(' ').map((word, i) => (
          <span key={i}>{word} </span>
        ))}
      </p>
    </section>
  )
}
