/* One place for the site's canonical host, share-image, page dates and structured-data helpers.
   Official host: the apex. www.dimensitylabs.com redirects here (see next.config.mjs). */
export const SITE_URL = 'https://dimensitylabs.com'
export const SITE_NAME = 'Dimensity Labs'
export const SITE_SLOGAN = 'Built with Integrity'

/* A page-level openGraph object replaces the layout's, so every page that sets openGraph
   must pass these images itself. Next serves app/opengraph-image.tsx at this path. */
export const OG_IMAGES = [
  { url: '/opengraph-image', width: 1200, height: 630, alt: 'Dimensity Labs: Digital Product & AI Integration Studio' },
]

export const SOCIAL_PROFILES = [
  'https://www.linkedin.com/company/dimensitylabs',
  'https://x.com/dimensitylabs',
  'https://github.com/dimensitylabs',
  'https://www.instagram.com/dimensitylabs/',
]

/* Last real content change per URL (YYYY-MM-DD). Update the date when a page's content changes.
   Dates come from git history of the files behind each page. */
export const PAGE_LASTMOD: Record<string, string> = {
  '/': '2026-12-09',
  '/services': '2026-12-06',
  '/services/web-development': '2026-12-14',
  '/services/ai-integration': '2026-12-14',
  '/industries/industrial-ai': '2026-12-14',
  '/industries/hospitality': '2026-12-14',
  '/projects': '2026-12-14',
  '/about': '2026-12-14',
  '/careers': '2026-12-09',
  '/contact': '2026-12-06',
  '/privacy': '2026-12-06',
  '/terms': '2026-12-06',
  '/security': '2026-12-06',
  '/accessibility': '2026-12-06',
}
export const PROJECT_LASTMOD = '2026-12-08'

export function breadcrumbJsonLd(trail: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [{ name: 'Home', path: '/' }, ...trail].map((t, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: t.name,
      item: `${SITE_URL}${t.path === '/' ? '' : t.path}`,
    })),
  }
}

/* Serialise safely for an inline script tag. */
export function jsonLdString(data: unknown) {
  return JSON.stringify(data).replace(/</g, '\\u003c')
}
