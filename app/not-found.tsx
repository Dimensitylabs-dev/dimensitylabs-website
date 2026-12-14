import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: { absolute: 'Page not found | Dimensity Labs' },
  description: 'The page you are looking for could not be found. Explore our work or return to the home page.',
  robots: {
    index: false,
    follow: false,
  },
}

const LINKS = [
  { title: 'Work', label: 'Case studies and live builds', href: '/projects' },
  { title: 'Services', label: 'Web, mobile and AI systems', href: '/services' },
  { title: 'About', label: 'Studio story and team', href: '/about' },
  { title: 'Contact', label: 'Start a project or call', href: '/contact' },
]

export default function NotFound() {
  return (
    <main id="main-content" className="dl pg-404">
      <div className="wrap">
        <section className="nf" aria-labelledby="nf-title">
          <p className="kicker mono">Error 404</p>
          <h1 id="nf-title">
            <span className="light">Page not</span> found.
          </h1>
          <p>The page you are looking for does not exist or has moved. Head home, or pick up where you left off.</p>
          <div className="nf-actions">
            <Link className="btn btn-solid" href="/">
              Back to home
            </Link>
            <Link className="link-underline" href="/projects">
              View our work
            </Link>
          </div>
        </section>
        <ul className="nf-links">
          {LINKS.map((l) => (
            <li key={l.href}>
              <Link href={l.href}>
                <strong>{l.title}</strong>
                <span>{l.label}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </main>
  )
}
