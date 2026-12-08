import Link from 'next/link'
import { Words } from './split-text'

/* Every illustration follows one style: outlined product UI, plus small filled dots for the live parts.
   Hovering a card animates the part that matters (.a-front, .a-node, .a-move, .a-pick). */
const CARDS = [
  {
    n: '01',
    title: 'Web & Mobile Development',
    body: 'Native iOS, Android, and responsive web apps, from local hospitality websites to complete product platforms with clean architecture.',
    art: (
      <>
        {/* Browser window */}
        <rect className="art-stroke" x="18" y="14" width="150" height="94" rx="9" />
        <path className="art-stroke" d="M18 30h150" />
        <circle className="art-fill" cx="29" cy="22" r="2.6" />
        <circle className="art-fill" cx="38" cy="22" r="2.6" />
        <circle className="art-fill" cx="47" cy="22" r="2.6" />
        <rect className="art-stroke" x="30" y="42" width="64" height="26" rx="5" />
        <path className="art-stroke" d="M104 46h46M104 56h34M30 80h84M30 90h56" />
        {/* Phone in front */}
        <g className="a-front">
          <rect className="art-stroke art-solid" x="156" y="30" width="56" height="86" rx="11" />
          <path className="art-stroke" d="M176 38h16" />
          <rect className="art-stroke" x="164" y="48" width="40" height="22" rx="4" />
          <path className="art-stroke" d="M164 80h40M164 89h26" />
          <circle className="art-fill" cx="184" cy="105" r="3" />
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
        {/* Question */}
        <rect className="art-stroke" x="116" y="10" width="106" height="24" rx="12" />
        <path className="art-stroke" d="M130 22h60" />
        {/* Answer with sources */}
        <rect className="art-stroke" x="18" y="42" width="160" height="46" rx="14" />
        <path className="art-stroke" d="M32 57h118M32 69h84" />
        <g className="a-move">
          <circle className="art-fill a-node" cx="128" cy="69" r="2.6" />
          <circle className="art-fill a-node" cx="138" cy="69" r="2.6" style={{ animationDelay: '0.15s' }} />
          <circle className="art-fill a-node" cx="148" cy="69" r="2.6" style={{ animationDelay: '0.3s' }} />
        </g>
        <rect className="art-stroke" x="18" y="96" width="58" height="18" rx="9" />
        <circle className="art-fill" cx="30" cy="105" r="3" />
        <path className="art-stroke" d="M38 105h28" />
        <rect className="art-stroke" x="84" y="96" width="58" height="18" rx="9" />
        <circle className="art-fill" cx="96" cy="105" r="3" />
        <path className="art-stroke" d="M104 105h28" />
      </>
    ),
  },
  {
    n: '03',
    title: 'Design & UX Strategy',
    body: 'User research, prototypes and design systems connected to conversion, clarity and engineering.',
    art: (
      <>
        {/* Wireframe */}
        <rect className="art-stroke" x="18" y="14" width="124" height="94" rx="9" />
        <rect className="art-stroke" x="30" y="26" width="100" height="34" rx="5" />
        <path className="art-stroke" opacity=".4" d="M30 26l100 34M130 26L30 60" />
        <path className="art-stroke" d="M30 74h64M30 84h44" />
        <g className="a-pick">
          <rect className="art-stroke art-solid" x="92" y="86" width="38" height="14" rx="7" />
        </g>
        {/* Design system: swatches and type */}
        <circle className="art-stroke" cx="166" cy="30" r="10" />
        <circle className="art-fill" cx="192" cy="30" r="10" />
        <circle className="art-stroke" cx="218" cy="30" r="10" />
        <text className="art-text" x="158" y="80">Aa</text>
        <path className="art-stroke" d="M158 94h62M158 104h40" />
      </>
    ),
  },
  {
    n: '04',
    title: 'Digital Transformation',
    body: 'Legacy modernisation, cloud migration, API architecture and platform modernisation.',
    art: (
      <>
        {/* Legacy servers */}
        <rect className="art-stroke" x="18" y="22" width="64" height="22" rx="6" />
        <rect className="art-stroke" x="18" y="50" width="64" height="22" rx="6" />
        <rect className="art-stroke" x="18" y="78" width="64" height="22" rx="6" />
        <circle className="art-fill" cx="30" cy="33" r="3" />
        <circle className="art-fill" cx="30" cy="61" r="3" />
        <circle className="art-fill" cx="30" cy="89" r="3" />
        <path className="art-stroke" d="M40 33h30M40 61h30M40 89h30" />
        {/* Migration path */}
        <path className="art-stroke" strokeDasharray="4 5" d="M90 61h58" />
        <path className="art-stroke" d="M142 55l7 6-7 6" />
        <g className="a-move">
          <circle className="art-fill" cx="96" cy="61" r="3.4" />
        </g>
        {/* Cloud platform */}
        <path
          className="art-stroke"
          d="M172 92h38a16 16 0 0 0 1-32 22 22 0 0 0-42-6 16 16 0 0 0 3 38z"
        />
        <circle className="art-fill" cx="180" cy="76" r="3" />
        <circle className="art-fill" cx="192" cy="76" r="3" />
        <circle className="art-fill" cx="204" cy="76" r="3" />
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
