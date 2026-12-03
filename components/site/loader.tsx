'use client'

import Image from 'next/image'
import { useEffect, useRef } from 'react'

/* First-visit logo loader. Shown once per session, skippable, never blocks content. */
export function Loader() {
  const ref = useRef<HTMLDivElement>(null)
  const finishRef = useRef<() => void>(() => {})

  useEffect(() => {
    const root = document.documentElement
    if (!root.classList.contains('has-loader')) return

    let finished = false
    const timers: number[] = []
    const finish = () => {
      if (finished) return
      finished = true
      try {
        sessionStorage.setItem('dimensity-loaded', '1')
      } catch {}
      ref.current?.classList.add('is-done')
      timers.push(
        window.setTimeout(() => {
          root.classList.remove('has-loader')
          document.dispatchEvent(new CustomEvent('dl:ready'))
        }, 520),
      )
    }

    finishRef.current = finish
    timers.push(window.setTimeout(finish, 1300), window.setTimeout(finish, 4000))
    document.addEventListener('keydown', finish, { once: true })
    return () => {
      timers.forEach(window.clearTimeout)
      document.removeEventListener('keydown', finish)
    }
  }, [])

  return (
    <div className="loader" id="loader" aria-hidden="true" ref={ref} onClick={() => finishRef.current()}>
      <div className="loader-mark">
        <Image src="/dimensity-mark.png" alt="" width={76} height={76} priority />
        <span className="loader-line" />
      </div>
    </div>
  )
}
