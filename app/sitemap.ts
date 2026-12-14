import type { MetadataRoute } from 'next'
import { projects } from '@/lib/projects-data'
import { POSTS } from '@/content/blog'
import { SITE_URL, PAGE_LASTMOD, PROJECT_LASTMOD } from '@/lib/site'

/* lastModified is the real content-change date from lib/site.ts, not the build time. */
export default function sitemap(): MetadataRoute.Sitemap {
  const pages = Object.entries(PAGE_LASTMOD).map(([path, date]) => ({
    url: path === '/' ? SITE_URL : `${SITE_URL}${path}`,
    lastModified: date,
  }))
  const projectPages = projects.map((p) => ({
    url: `${SITE_URL}/projects/${p.slug}`,
    lastModified: PROJECT_LASTMOD,
  }))
  const blogPages = [
    { url: `${SITE_URL}/blog`, lastModified: POSTS.map((p) => p.updated).sort().at(-1) },
    ...POSTS.map((p) => ({ url: `${SITE_URL}/blog/${p.slug}`, lastModified: p.updated })),
  ]
  return [...pages, ...projectPages, ...blogPages]
}
