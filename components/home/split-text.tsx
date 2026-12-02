import type { ReactNode } from 'react'

/* Renders text as per-word spans so headings can rise in word by word (see .word in site.css).
   `start` continues the stagger index across several spans of one heading. */
export function Words({ text, start = 0 }: { text: string; start?: number }): ReactNode {
  const words = text.split(/\s+/).filter(Boolean)
  return words.map((w, i) => (
    <span key={i}>
      <span className="word">
        <span style={{ ['--i' as string]: start + i }}>{w}</span>
      </span>
      {i < words.length - 1 ? ' ' : null}
    </span>
  ))
}

export const wordCount = (text: string) => text.split(/\s+/).filter(Boolean).length
