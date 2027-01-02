'use client'

import { useEffect, useState } from 'react'

/* The footer is prerendered, so a year computed at build time goes stale on 1 January.
   This shows the build year first, then the visitor's current year once the page loads. */
export function CurrentYear() {
  const [year, setYear] = useState(() => new Date().getFullYear())
  useEffect(() => setYear(new Date().getFullYear()), [])
  return <span suppressHydrationWarning>{year}</span>
}
