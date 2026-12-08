import { TESTIMONIALS } from '@/content/testimonials'
import { Words } from './split-text'

/* Appears only once real client quotes are added to content/testimonials.ts. */
export function Testimonials() {
  if (TESTIMONIALS.length === 0) return null
  return (
    <section className="wrap section founders" aria-labelledby="voices-title">
      <div className="section-head">
        <div>
          <p className="kicker mono">Testimonials</p>
          <h2 id="voices-title" data-split>
            <Words text="What clients say." />
          </h2>
        </div>
      </div>
      <ul className="founder-grid">
        {TESTIMONIALS.map((t, i) => (
          <li key={t.name + i} className="founder" data-reveal style={{ ['--delay' as string]: `${i * 0.1}s` }}>
            <blockquote>{t.quote}</blockquote>
            <p className="founder-by-text">
              <strong>{t.name}</strong>
              <span>
                {t.role}, {t.company}
              </span>
            </p>
          </li>
        ))}
      </ul>
    </section>
  )
}
