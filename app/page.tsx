import Image from 'next/image'
import Link from 'next/link'
import { Capabilities } from '@/components/home/capabilities'
import { FoundersNote } from '@/components/home/founders-note'
import { Testimonials } from '@/components/home/testimonials'
import { Journey } from '@/components/home/journey'
import { ExpandNote } from '@/components/site/expand-note'
import { ProductBuilder } from '@/components/home/product-builder'
import { Odometer } from '@/components/home/odometer'
import { Sculpture } from '@/components/home/sculpture'
import { Statement } from '@/components/home/statement'
import { Ticker } from '@/components/home/ticker'
import { Words, wordCount } from '@/components/home/split-text'

const LINE_1 = 'We Build Digital Products'
const LINE_2 = 'That Move Business Forward.'

export default function Home() {
  return (
    <main id="main-content" className="dl">
      {/* Hero */}
      <section className="wrap hero" aria-labelledby="hero-title">
        <div className="scale mono" aria-hidden="true">
          <span>01</span>
          <span className="scale-line" />
          <span className="scale-ticks">
            <i />
            <i />
            <i />
            <i />
            <i />
          </span>
          <span className="scale-line" />
          <span>04</span>
        </div>

        <div className="hero-copy">
          <p className="hero-eyebrow mono">
            <span>
              <strong>Step 01</strong> / Digital product studio
            </span>
            <span className="signal" aria-hidden="true">
              <i />
              <i />
              <i />
              <i />
            </span>
          </p>
          <div className="eyebrow-rule" aria-hidden="true" />

          <h1 className="hero-title" id="hero-title" data-split>
            <span className="light">
              <Words text={LINE_1} />
            </span>{' '}
            <span className="bold">
              <Words text={LINE_2} start={wordCount(LINE_1)} />
            </span>
          </h1>

          <p className="hero-lead" data-reveal style={{ ['--delay' as string]: '0.5s' }}>
            Founders and engineers ship real products with honest timelines and no middle layers. From industrial
            AI systems to polished digital products.
          </p>

          <div className="cta-row" data-reveal style={{ ['--delay' as string]: '0.65s' }}>
            <Link className="btn btn-solid" href="/contact" data-magnetic>
              Start a Project <span aria-hidden="true">↗</span>
            </Link>
            <Link className="link-underline" href="/projects">
              View Our Work
            </Link>
          </div>
        </div>

        <Sculpture />

        <ul className="hero-tags mono" aria-hidden="true">
          <li>Web</li>
          <li>Mobile</li>
          <li>AI</li>
          <li>Product</li>
        </ul>

        <div className="metrics">
          <div className="metrics-brand">
            <span className="logo-tile">
              <Image src="/dimensity-mark.png" alt="" width={28} height={28} />
            </span>
            <span>
              DIMENSITY
              <br />
              LABS™
            </span>
          </div>
          <div className="metric">
            <Odometer value="10" suffix="+" />
            <span>Founding clients</span>
          </div>
          <div className="metric">
            <Odometer value="2025" />
            <span>Founded</span>
          </div>
        </div>
      </section>

      <Ticker />

      <Capabilities />

      <Journey />

      <Statement />

      <FoundersNote />

      {/* Agency theater */}
      <div className="wrap">
        <section className="split" aria-labelledby="theater-title">
          <div>
            <p className="kicker mono">Why Dimensity Labs™</p>
            <h2 className="display" id="theater-title" data-split>
              <span className="light">
                <Words text="Tired of" />
              </span>{' '}
              <Words text="agency theater?" start={2} />
            </h2>
          </div>
          <div data-reveal>
            <ul className="points">
              <li data-n="01">
                <ExpandNote title="Founders and engineering leads work directly on your project." note="The people who scope your product are the people who build it." />
              </li>
              <li data-n="02">
                <ExpandNote title="No account-manager layers, no outsourcing, no junior-only delivery." note="You deal with the engineers, not a chain of go-betweens." />
              </li>
              <li data-n="03">
                <ExpandNote title="Honest timelines and transparent communication, with quality over artificial speed." note="Clear estimates, trade-offs named early, and no rushed releases." />
              </li>
            </ul>
            <Link className="link-underline split-link" href="/about">
              Read how we work →
            </Link>
          </div>
        </section>
      </div>

      {/* Featured work */}
      <section className="wrap section" aria-labelledby="work-title" style={{ paddingTop: 0 }}>
        <div className="section-head">
          <div>
            <p className="kicker mono">Selected work</p>
            <h2 id="work-title" data-split>
              <Words text="Built for real." />
            </h2>
          </div>
          <p data-reveal>Live client projects and reference builds, labelled honestly.</p>
        </div>
        <div className="work-grid">
          <Link className="work-card" href="/projects" data-reveal>
            <div className="work-media" data-tilt data-cursor="View">
              <Image className="work-shot" src="/images/projects/up-n-roll.jpg" alt="Up &apos;n Roll home page" fill sizes="(max-width: 860px) 100vw, 380px" quality={72} />
            </div>
            <div className="work-meta">
              <div>
                <h3>Up &apos;n Roll</h3>
                <p>Grappling tournament platform · 2026</p>
              </div>
              <span className="tier mono">Live client</span>
            </div>
          </Link>
          <Link className="work-card" href="/projects" data-reveal style={{ ['--delay' as string]: '0.1s' }}>
            <div className="work-media" data-tilt data-cursor="View">
              <Image className="work-shot" src="/images/projects/mend-x.jpg" alt="MEND-X home page" fill sizes="(max-width: 860px) 100vw, 380px" quality={72} />
            </div>
            <div className="work-meta">
              <div>
                <h3>MEND-X</h3>
                <p>Industrial AI and RAG platform · 2026</p>
              </div>
              <span className="tier mono">Reference build</span>
            </div>
          </Link>
          <Link className="work-card" href="/projects" data-reveal style={{ ['--delay' as string]: '0.2s' }}>
            <div className="work-media" data-tilt data-cursor="View">
              <Image className="work-shot" src="/images/projects/chronos.jpg" alt="Chronos Workflow home page" fill sizes="(max-width: 860px) 100vw, 380px" quality={72} />
            </div>
            <div className="work-meta">
              <div>
                <h3>Chronos Workflow</h3>
                <p>SaaS productivity suite · 2026</p>
              </div>
              <span className="tier mono">Reference build</span>
            </div>
          </Link>
        </div>
      </section>

      <Testimonials />

      <ProductBuilder />

      {/* Closing CTA */}
      <div className="wrap">
        <section className="cta" aria-labelledby="cta-title">
          <h2 className="display" id="cta-title" data-split>
            <Words text="Ready to ship something real?" />
          </h2>
          <p data-reveal>
            Tell us the product, the constraint, and the deadline. We&apos;ll give you an honest fit check, and a
            clear next step if we&apos;re the right studio.
          </p>
          <Link className="btn btn-solid" href="/contact" data-magnetic>
            Start a Project <span aria-hidden="true">↗</span>
          </Link>
        </section>
      </div>
    </main>
  )
}
