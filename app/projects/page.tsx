import type { Metadata } from 'next'
import Link from 'next/link'
import { Words } from '@/components/home/split-text'
import { WorkList } from '@/components/work/work-list'

export const metadata: Metadata = {
  title: 'Our Projects: Selected Case Studies & Portfolio',
  description:
    'Explore transformative digital products built by Dimensity Labs. High-end case studies spanning web applications, mobile platforms, and serverless workflows.',
  alternates: { canonical: '/projects' },
  openGraph: {
    title: 'Our Projects: Selected Case Studies & Portfolio | Dimensity Labs',
    description:
      'Explore transformative digital products built by Dimensity Labs. High-end case studies spanning web, mobile, and serverless workflows.',
    url: '/projects',
  },
}

export default function ProjectsPage() {
  return (
    <main id="main-content" className="dl pg-work">
      <section className="wrap page-head" aria-labelledby="page-title">
        <p className="kicker mono">Work</p>
        <h1 id="page-title" data-split>
          <span className="light">
            <Words text="Selected" />
          </span>{' '}
          <Words text="work." start={1} />
        </h1>
        <p data-reveal>
          Live client projects, reference builds and internal R&amp;D, labelled honestly so you can see what shipped
          for a client and what demonstrates capability.
        </p>
      </section>

      <WorkList />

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
