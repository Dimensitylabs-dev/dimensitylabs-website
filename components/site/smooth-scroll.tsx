'use client'

import Lenis from 'lenis'
import { usePathname } from 'next/navigation'
import { useEffect, useRef } from 'react'

let glide: Lenis | null = null

/* One owner for scripted scrolls, so they do not fight the eased wheel scrolling. */
export function glideTo(top: number) {
  if (glide) glide.scrollTo(top, { duration: 0.8, easing: (t) => 1 - Math.pow(1 - t, 3) })
  else window.scrollTo({ top, behavior: 'smooth' })
}

/* Eased wheel scrolling for mouse and trackpad. Touch screens keep their own momentum,
   and reduced-motion visitors keep the browser's normal scrolling. */
export function SmoothScroll() {
  const pathname = usePathname()
  const lenis = useRef<Lenis | null>(null)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const instance = new Lenis({
      autoRaf: true,
      lerp: 0.12,
      allowNestedScroll: true,
      stopInertiaOnNavigate: true,
      // Panels that sit over the page handle their own wheel.
      prevent: (node) => node.matches('.cmdk, [role="dialog"], [role="listbox"], .mega'),
    })
    lenis.current = instance
    glide = instance

    // Dialogs lock the page by styling <body>; hold the glide while they do.
    const sync = () => {
      const locked = document.body.style.overflow === 'hidden' || document.body.hasAttribute('data-scroll-locked')
      if (locked) instance.stop()
      else instance.start()
    }
    const watch = new MutationObserver(sync)
    watch.observe(document.body, { attributes: true, attributeFilter: ['style', 'data-scroll-locked'] })

    return () => {
      watch.disconnect()
      instance.destroy()
      lenis.current = null
      glide = null
    }
  }, [])

  // A new page has a new height.
  useEffect(() => lenis.current?.resize(), [pathname])

  return null
}
