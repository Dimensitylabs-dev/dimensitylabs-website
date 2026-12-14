import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { JsonLd } from '@/components/seo/json-ld'
import { POSTS, getPost } from '@/content/blog'
import { OG_IMAGES, SITE_URL, breadcrumbJsonLd } from '@/lib/site'

type PageProps = { params: Promise<{ slug: string }> }

export function generateStaticParams() {
  return POSTS.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params
  const post = getPost(slug)
  if (!post) return { title: 'Article not found' }
  return {
    title: post.title,
    description: post.description,
    alternates: { canonical: `/blog/${post.slug}` },
    authors: [{ name: post.author.name, url: `${SITE_URL}/about` }],
    openGraph: {
      type: 'article',
      title: `${post.title} | Dimensity Labs`,
      description: post.description,
      url: `/blog/${post.slug}`,
      publishedTime: post.published,
      modifiedTime: post.updated,
      authors: [post.author.name],
      images: OG_IMAGES,
    },
  }
}

const fmt = (d: string) =>
  new Date(d).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })

export default async function BlogPost({ params }: PageProps) {
  const { slug } = await params
  const post = getPost(slug)
  if (!post) notFound()

  const url = `${SITE_URL}/blog/${post.slug}`
  return (
    <main id="main-content" className="min-h-screen bg-background pt-32 pb-24">
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'Article',
          headline: post.title,
          description: post.description,
          mainEntityOfPage: url,
          url,
          datePublished: post.published,
          dateModified: post.updated,
          image: `${SITE_URL}/opengraph-image`,
          author: { '@type': 'Person', name: post.author.name, jobTitle: post.author.role, url: `${SITE_URL}/about` },
          publisher: { '@id': `${SITE_URL}/#organization` },
        }}
      />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: 'Blog', path: '/blog' },
          { name: post.title, path: `/blog/${post.slug}` },
        ])}
      />
      <article className="max-w-3xl mx-auto px-6 lg:px-12">
        <Link href="/blog" className="text-xs font-mono text-muted-foreground uppercase tracking-widest">
          ← Blog
        </Link>
        <h1 className="text-4xl md:text-5xl font-display mt-4 mb-4 tracking-tight">{post.title}</h1>
        <p className="text-sm text-muted-foreground">
          By <Link href="/about" className="underline underline-offset-4">{post.author.name}</Link>, {post.author.role} ·
          Published <time dateTime={post.published}>{fmt(post.published)}</time>
          {post.updated !== post.published && (
            <>
              {' '}· Updated <time dateTime={post.updated}>{fmt(post.updated)}</time>
            </>
          )}
        </p>
        <p className="text-xl leading-relaxed mt-8 text-foreground">{post.answer}</p>

        {post.sections.map((s) => (
          <section key={s.heading} className="mt-12">
            <h2 className="text-2xl font-display mb-4">{s.heading}</h2>
            {s.body.map((para) => (
              <p key={para} className="text-muted-foreground leading-relaxed mb-4">
                {para}
              </p>
            ))}
          </section>
        ))}

        <section className="mt-16 pt-10 border-t border-foreground/10">
          <h2 className="text-lg font-display mb-3">Sources</h2>
          <ul className="space-y-2 text-sm">
            {post.sources.map((s) => (
              <li key={s.url}>
                <a href={s.url} className="underline underline-offset-4" target="_blank" rel="noopener noreferrer">
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-10">
          <h2 className="text-lg font-display mb-3">Related on this site</h2>
          <ul className="space-y-2 text-sm">
            {post.related.map((r) => (
              <li key={r.href}>
                <Link href={r.href} className="underline underline-offset-4">
                  {r.label}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </article>
    </main>
  )
}
