import type { Metadata } from 'next'
import Link from 'next/link'
import { JsonLd } from '@/components/seo/json-ld'
import { POSTS } from '@/content/blog'
import { OG_IMAGES, breadcrumbJsonLd } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Blog: Notes from Our AI and Web Projects',
  description:
    'Articles from Dimensity Labs on RAG guardrails, industrial AI, hospitality websites and tournament platforms, drawn from our own projects.',
  alternates: { canonical: '/blog' },
  openGraph: {
    title: 'Blog | Dimensity Labs',
    description: 'Notes from our AI and web projects: RAG guardrails, industrial AI, hospitality sites and more.',
    url: '/blog',
    images: OG_IMAGES,
  },
}

const fmt = (d: string) =>
  new Date(d).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })

export default function BlogIndex() {
  return (
    <main id="main-content" className="min-h-screen bg-background pt-32 pb-24">
      <JsonLd data={breadcrumbJsonLd([{ name: 'Blog', path: '/blog' }])} />
      <div className="max-w-4xl mx-auto px-6 lg:px-12">
        <span className="text-xs font-mono text-muted-foreground uppercase tracking-widest">Blog</span>
        <h1 className="text-4xl md:text-6xl font-display mt-4 mb-6 tracking-tight">Notes from our projects</h1>
        <p className="text-xl text-muted-foreground leading-relaxed max-w-3xl">
          Short, practical articles drawn from what we have built. Reference builds are labelled as such.
        </p>
        <ul className="mt-16 space-y-6">
          {[...POSTS]
            .sort((a, b) => b.published.localeCompare(a.published))
            .map((p) => (
              <li key={p.slug} className="border border-foreground/10 rounded-lg px-6 py-5 hover:border-foreground/25 transition-colors">
                <h2 className="text-xl font-display">
                  <Link href={`/blog/${p.slug}`}>{p.title}</Link>
                </h2>
                <p className="text-muted-foreground mt-2 leading-relaxed">{p.answer}</p>
                <p className="text-sm text-muted-foreground mt-3">
                  {p.author.name} · <time dateTime={p.published}>{fmt(p.published)}</time>
                </p>
              </li>
            ))}
        </ul>
      </div>
    </main>
  )
}
