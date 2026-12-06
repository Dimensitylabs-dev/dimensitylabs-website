import Link from 'next/link'
import { Brand } from './site-header'

const COLUMNS = [
  {
    title: 'Services',
    links: [
      { label: 'Web & Mobile', href: '/services/web-development' },
      { label: 'AI Integration', href: '/services/ai-integration' },
      { label: 'Design & UX', href: '/services' },
      { label: 'Digital Transformation', href: '/services' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'Work and case studies', href: '/projects' },
      { label: 'About', href: '/about' },
      { label: 'Contact', href: '/contact' },
      { label: 'Blog', href: 'https://blog.dimensitylabs.dev' },
      { label: 'Careers', href: '/careers' },
    ],
  },
  {
    title: 'Legal',
    links: [
      { label: 'Privacy policy', href: '/privacy' },
      { label: 'Terms', href: '/terms' },
      { label: 'Security', href: '/security' },
      { label: 'Accessibility', href: '/accessibility' },
    ],
  },
  {
    title: 'Social',
    links: [
      { label: 'Twitter', href: 'https://twitter.com/dimensitylabs' },
      { label: 'GitHub', href: 'https://github.com/dimensitylabs' },
      { label: 'LinkedIn', href: 'https://linkedin.com/company/dimensitylabs' },
    ],
  },
]

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          <div className="footer-about">
            <Brand />
            <p>
              Digital product and AI integration studio. Founders and engineers ship real products
              with honest timelines.
            </p>
          </div>
          {COLUMNS.map((c) => (
            <nav key={c.title} aria-label={c.title}>
              <h2>{c.title}</h2>
              <ul>
                {c.links.map((l) => (
                  <li key={l.label}>
                    {l.href.startsWith('http') ? (
                      <a href={l.href} rel="noopener noreferrer">
                        {l.label}
                      </a>
                    ) : (
                      <Link href={l.href}>{l.label}</Link>
                    )}
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
        <div className="footer-bottom mono">
          <span>© {new Date().getFullYear()} Dimensity Labs™. All rights reserved.</span>
          <span>Mumbai, India</span>
        </div>
      </div>
    </footer>
  )
}
