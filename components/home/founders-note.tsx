import Image from 'next/image'
import { FOUNDER_NOTES } from '@/content/about'
import { Words } from './split-text'

export function FoundersNote() {
  return (
    <section className="wrap section founders" aria-labelledby="founders-title">
      <div className="section-head">
        <div>
          <p className="kicker mono">From our leadership</p>
          <h2 id="founders-title" data-split>
            <Words text="Straight from the people building it." />
          </h2>
        </div>
      </div>
      <ul className="founder-grid">
        {FOUNDER_NOTES.map((f, i) => (
          <li key={f.name} className="founder" data-reveal style={{ ['--delay' as string]: `${i * 0.1}s` }}>
            <blockquote>{f.thought}</blockquote>
            <div className="founder-by">
              <Image src={f.photo} alt="" width={104} height={104} quality={70} />
              <p>
                <strong>{f.name}</strong>
                <span>{f.role}</span>
              </p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}
