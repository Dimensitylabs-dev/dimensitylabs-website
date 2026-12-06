import type { Metadata } from 'next'
import Link from 'next/link'
import { Globe } from '@/components/about/globe'
import { Words } from '@/components/home/split-text'
import { FACTS, PEOPLE, PHILOSOPHY, TEAM_POINTS } from '@/content/about'

export const metadata: Metadata = {
  title: 'About Us: Our Story & Values',
  description:
    'Learn about Dimensity Labs. Founded in 2025, we combine world-class design and engineering to build digital products for the AI era.',
  alternates: { canonical: '/about' },
  openGraph: {
    title: 'About Dimensity Labs: Our Story & Values',
    description:
      'Learn about Dimensity Labs. Founded in 2025, we combine design and engineering to build digital products for the AI era.',
    url: '/about',
  },
}

const delay = (i: number, step = 0.08) => ({ ['--delay' as string]: `${(i * step).toFixed(2)}s` })

function Rules({ items }: { items: string[] }) {
  return (
    <ul className="rules">
      {items.map((t, i) => (
        <li key={t} data-reveal style={delay(i)}>
          {t}
        </li>
      ))}
    </ul>
  )
}

export default function AboutPage() {
  return (
    <main id="main-content" className="dl pg-about">
      <section className="wrap page-head" aria-labelledby="page-title">
        <p className="kicker mono">About</p>
        <h1 id="page-title" data-split>
          <span className="light">
            <Words text="Tired of" />
          </span>{' '}
          <Words text="agency theater?" start={2} />
        </h1>
        <p data-reveal>
          We started Dimensity Labs because sales promises kept outrunning engineering. So founders and engineering
          leads do the work, and you talk to the people building your product.
        </p>
      </section>

      <section className="wrap block" aria-labelledby="philosophy-title">
        <div className="philosophy">
          <div>
            <p className="kicker mono">How we work</p>
            <h2 className="block-title" id="philosophy-title" data-split>
              <span className="light">
                <Words text="Founders" />
              </span>{' '}
              <Words text="on the work." start={1} />
            </h2>
          </div>
          <Rules items={PHILOSOPHY} />
        </div>
      </section>

      <section className="wrap block" aria-labelledby="delivery-title">
        <div className="delivery">
          <div>
            <p className="kicker mono">Delivery model</p>
            <h2 className="block-title" id="delivery-title" data-split>
              <Words text="India-based." />{' '}
              <span className="light">
                <Words text="Remote-first." start={1} />
              </span>
            </h2>
            <ul className="facts" data-reveal>
              {FACTS.map((f) => (
                <li key={f}>{f}</li>
              ))}
            </ul>
          </div>
          <Globe />
        </div>
      </section>

      <section className="wrap block" aria-labelledby="team-title">
        <div className="team-intro">
          <div>
            <p className="kicker mono">Team</p>
            <h2 className="block-title" id="team-title" data-split>
              <Words text="Built by makers." />{' '}
              <span className="light">
                <Words text="For makers." start={3} />
              </span>
            </h2>
          </div>
          <Rules items={TEAM_POINTS} />
        </div>
        <ul className="people" aria-label="Team">
          {PEOPLE.map((p, i) => (
            <li key={p.name} className="person" data-reveal style={delay(i, 0.07)}>
              <div className="person-photo" data-tilt role="img" aria-label={`Photo of ${p.name} to be added`}>
                <span className="mono">[Team photo]</span>
              </div>
              <div>
                <h3>{p.name}</h3>
                <p className="role mono">{p.role}</p>
              </div>
              {p.bio && <p>{p.bio}</p>}
            </li>
          ))}
        </ul>
      </section>

      <div className="wrap">
        <section className="cta-block" aria-labelledby="cta-title">
          <h2 id="cta-title" data-split>
            <Words text="Ready to ship something real?" />
          </h2>
          <Link className="btn btn-solid" href="/contact" data-magnetic>
            Start a Project <span aria-hidden="true">↗</span>
          </Link>
        </section>
      </div>
    </main>
  )
}
