import Link from 'next/link'
import { Words } from './split-text'

const CARDS = [
  {
    n: '01',
    title: 'Web & Mobile Development',
    body: 'Native iOS, Android, and responsive web apps, from local hospitality websites to complete product platforms with clean architecture.',
    art: (
      <>
        <rect className="art-stroke" x="20" y="18" width="140" height="88" rx="6" />
        <path className="art-stroke" d="M20 36h140" />
        <g className="a-front">
          <rect className="art-stroke" x="124" y="30" width="50" height="84" rx="9" style={{ fill: 'var(--surface)' }} />
          <circle className="art-fill" cx="149" cy="104" r="3" />
        </g>
      </>
    ),
  },
  {
    n: '02',
    title: 'AI Integration & Automation',
    body: 'Production RAG systems, AI agents and intelligent automation with guardrails, citations, refusal behaviour and evaluations.',
    art: (
      <>
        <path className="art-stroke" d="M40 60L100 24M40 60L100 96M100 24L170 60M100 96L170 60M170 60L214 60" />
        {[
          [40, 60],
          [100, 24],
          [100, 96],
          [170, 60],
          [214, 60],
        ].map(([x, y]) => (
          <circle key={`${x}${y}`} className="a-node art-fill" cx={x} cy={y} r="6" />
        ))}
      </>
    ),
  },
  {
    n: '03',
    title: 'Design & UX Strategy',
    body: 'User research, prototypes and design systems connected to conversion, clarity and engineering.',
    art: (
      <>
        <path className="art-stroke" opacity=".3" d="M20 108h200M20 84h200M20 60h200M20 36h200" />
        <path className="art-stroke" d="M20 96C70 96 70 24 120 24S170 96 220 40" />
        <g className="a-handle">
          <circle className="art-fill" cx="120" cy="24" r="6" />
        </g>
      </>
    ),
  },
  {
    n: '04',
    title: 'Digital Transformation',
    body: 'Legacy modernisation, cloud migration, API architecture and platform modernisation.',
    art: (
      <>
        <g className="a-layer a-layer-1">
          <path className="art-stroke" d="M120 10l86 26-86 26-86-26z" />
        </g>
        <g className="a-layer a-layer-2">
          <path className="art-stroke" d="M34 56l86 26 86-26" />
        </g>
        <g className="a-layer a-layer-3">
          <path className="art-stroke" d="M34 76l86 26 86-26" />
        </g>
      </>
    ),
  },
]

export function Capabilities() {
  return (
    <section className="wrap section" id="capabilities" aria-labelledby="cap-title">
      <div className="section-head">
        <div>
          <p className="kicker mono">Capabilities</p>
          <h2 id="cap-title" data-split>
            <Words text="What we build." />
          </h2>
        </div>
        <p data-reveal>
          Full-spectrum digital product work, from first wireframe to production. Founders and leads on every
          project, no handoffs to a black box.
        </p>
      </div>

      <div className="card-grid">
        {CARDS.map((c, i) => (
          <article
            key={c.n}
            className="card"
            data-tilt
            data-reveal
            style={i ? ({ ['--delay' as string]: `${i * 0.08}s` }) : undefined}
          >
            <span className="card-num mono">{c.n}</span>
            <div className="card-art">
              <svg viewBox="0 0 240 120" aria-hidden="true">
                {c.art}
              </svg>
            </div>
            <h3>{c.title}</h3>
            <p>{c.body}</p>
            <Link className="card-link" href="/services">
              Explore →
            </Link>
          </article>
        ))}
      </div>
    </section>
  )
}
