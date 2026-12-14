import type { Metadata } from 'next'
import Link from 'next/link'
import { Globe } from '@/components/about/globe'
import { ExpandNote } from '@/components/site/expand-note'
import { TeamRoll } from '@/components/about/team-roll'
import { Words } from '@/components/home/split-text'
import { LogoStage } from '@/components/home/logo-stage'
import { CONVICTIONS, FACTS, PHILOSOPHY } from '@/content/about'
import { TESTIMONIALS } from '@/content/testimonials'
import { OG_IMAGES, breadcrumbJsonLd } from '@/lib/site'
import { JsonLd } from '@/components/seo/json-ld'

export const metadata: Metadata = {
  title: 'About Us: Our Story & Values',
  description:
    'Learn about Dimensity Labs. Founded in 2025, we combine design and engineering to build digital products for the AI era.',
  alternates: { canonical: '/about' },
  openGraph: {
    title: 'About Dimensity Labs: Our Story & Values',
    description:
      'Learn about Dimensity Labs. Founded in 2025, we combine design and engineering to build digital products for the AI era.',
    url: '/about',
    images: OG_IMAGES,
  },
}

const delay = (i: number, step = 0.08) => ({ ['--delay' as string]: `${(i * step).toFixed(2)}s` })

function Rules({ items }: { items: { t: string; n: string }[] }) {
  return (
    <ul className="rules">
      {items.map((it, i) => (
        <li key={it.t} data-reveal style={delay(i)}>
          <ExpandNote title={it.t} note={it.n} />
        </li>
      ))}
    </ul>
  )
}

export default function AboutPage() {
  return (
    <main id="main-content" className="dl pg-about">
      <JsonLd data={breadcrumbJsonLd([{ name: 'About', path: '/about' }])} />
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
        <p data-reveal>
          <strong>What is Dimensity Labs?</strong> Dimensity Labs is a digital product and AI integration studio. We
          build web and mobile products, integrate AI with source citations and guardrails, and do design and UX. Our
          team is based in India, with Mumbai as home, works remote-first, and serves clients in India and
          internationally.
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

      <section className="wrap block" aria-labelledby="convictions-title">
        <p className="kicker mono">Core convictions</p>
        <h2 className="block-title" id="convictions-title" data-split>
          <Words text="What we" />{' '}
          <span className="light">
            <Words text="stand for." start={2} />
          </span>
        </h2>
        <ol className="convictions">
          {CONVICTIONS.map((c, i) => (
            <li key={c.label} className="conviction" data-reveal data-tilt style={delay(i, 0.1)}>
              <span className="conviction-num mono">{String(i + 1).padStart(2, '0')}</span>
              <p className="conviction-label mono">{c.label}</p>
              <h3>{c.title}</h3>
              <p className="conviction-body">{c.body}</p>
              <span className="conviction-line" aria-hidden="true" />
            </li>
          ))}
        </ol>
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
                <li key={f.t}>
                  <span className="fact-line">
                    <ExpandNote title={f.t} note={f.n} />
                  </span>
                </li>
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
              <Words text="The team behind" />{' '}
              <span className="light">
                <Words text="Dimensity Labs." start={3} />
              </span>
            </h2>
          </div>
        </div>
        <TeamRoll />
      </section>

      {TESTIMONIALS.length > 0 && (
        <section className="wrap block" aria-labelledby="voices-title">
          <p className="kicker mono">Testimonials</p>
          <h2 className="block-title" id="voices-title" data-split>
            <Words text="In their" />{' '}
            <span className="light">
              <Words text="words." start={2} />
            </span>
          </h2>
          <ul className="voices">
            {TESTIMONIALS.map((t, i) => (
              <li key={t.name + i} className="voice" data-reveal data-tilt style={delay(i, 0.1)}>
                <blockquote>{t.quote}</blockquote>
                <p className="voice-by">
                  <strong>{t.name}</strong>
                  <span>
                    {t.role}, {t.company}
                  </span>
                </p>
              </li>
            ))}
          </ul>
        </section>
      )}

      <LogoStage />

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
