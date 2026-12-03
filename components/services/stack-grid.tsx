'use client'

import type { CSSProperties, FocusEvent, PointerEvent } from 'react'
import { STACK } from '@/content/services'

/* Light follows the pointer inside each cell. */
export function StackGrid() {
  const move = (e: PointerEvent<HTMLLIElement>) => {
    const box = e.currentTarget.getBoundingClientRect()
    e.currentTarget.style.setProperty('--mx', e.clientX - box.left + 'px')
    e.currentTarget.style.setProperty('--my', e.clientY - box.top + 'px')
  }
  const focus = (e: FocusEvent<HTMLLIElement>) => {
    e.currentTarget.style.setProperty('--mx', '50%')
    e.currentTarget.style.setProperty('--my', '50%')
  }
  return (
    <ul className="stack-grid" style={{ margin: 0, padding: 0, listStyle: 'none' } as CSSProperties}>
      {STACK.map(([cat, tech]) => (
        <li key={tech} className="stack-cell" tabIndex={0} onPointerMove={move} onFocus={focus}>
          <span className="cat mono">{cat}</span>
          <span className="tech">{tech}</span>
        </li>
      ))}
    </ul>
  )
}
