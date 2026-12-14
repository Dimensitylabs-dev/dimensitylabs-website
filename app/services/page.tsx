import type { Metadata } from 'next'
import Link from 'next/link'
import { ServicesAccordion } from '@/components/services/accordion'
import { Integrity } from '@/components/services/integrity'
import { StackGrid } from '@/components/services/stack-grid'
import { Timeline } from '@/components/services/timeline'
import { Words } from '@/components/home/split-text'
import { OG_IMAGES, breadcrumbJsonLd } from '@/lib/site'
import { JsonLd } from '@/components/seo/json-ld'

export const metadata: Metadata = {
  title: 'Services: Web, Mobile, AI & Design Solutions',
  description:
    'Full-spectrum digital product services: web & mobile development, AI integration & automation, UX design strategy, and digital transformation for enterprises and startups.',
  alternates: { canonical: '/services' },
  openGraph: {
    title: 'Services: Web, Mobile, AI & Design Solutions | Dimensity Labs',
    description:
      'Full-spectrum digital product services: web development, mobile apps, AI integration, UX design, and digital transformation.',
    url: '/services',
    images: OG_IMAGES,
  },
}

function Head({ kicker, id, title, note }: { kicker: string; id: string; title: string; note: string }) {
  return (
    <div className="block-head">
      <div>
        <p className="kicker mono">{kicker}</p>
        <h2 id={id} data-split>
          <Words text={title} />
        </h2>
      </div>
      <p data-reveal>{note}</p>
    </div>
  )
}

export default function ServicesPage() {
  return (
    <main id="main-content" className="dl pg-services">
      <JsonLd data={breadcrumbJsonLd([{ name: 'Services', path: '/services' }])} />
      <section className="wrap page-head" aria-labelledby="page-title">
        <p className="kicker mono">Services</p>
        <h1 id="page-title" data-split>
          <span className="light">
            <Words text="What we" />
          </span>{' '}
          <Words text="build." start={2} />
        </h1>
        <p data-reveal>
          Full-spectrum digital product work, from first wireframe to production. Founders and leads on every
          project, no handoffs to a black box.
        </p>
      </section>

      <section className="wrap" style={{ paddingBottom: 96 }} aria-label="Services">
        <ServicesAccordion />
      </section>

      <section className="wrap block" aria-labelledby="process-title">
        <Head
          kicker="Process"
          id="process-title"
          title="Discover. Design. Deliver."
          note="Three stages, one team. You work with the same founders and leads throughout."
        />
        <Timeline />
      </section>

      <section className="wrap block" aria-labelledby="stack-title">
        <Head kicker="Technology" id="stack-title" title="Our tech stack." note="The technologies we currently build with." />
        <StackGrid />
      </section>

      <section className="wrap block" aria-labelledby="integrity-title">
        <Head
          kicker="Security and integrity"
          id="integrity-title"
          title="Built with integrity."
          note="How we protect your data, your ideas and the quality of what we ship."
        />
        <Integrity />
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
