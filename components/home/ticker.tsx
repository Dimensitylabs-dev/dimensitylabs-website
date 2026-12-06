import { STACK } from '@/content/services'

/* The stack as a slow band of glass chips. Pauses on hover. */
export function Ticker() {
  const row = (hidden: boolean) => (
    <ul aria-hidden={hidden || undefined}>
      {STACK.map(([category, tech]) => (
        <li key={tech}>
          <span className="mono">{category}</span>
          <strong>{tech}</strong>
        </li>
      ))}
    </ul>
  )
  return (
    <section className="ticker" aria-label="Technologies we build with">
      <div className="ticker-track">
        {row(false)}
        {row(true)}
      </div>
    </section>
  )
}
