import type { MetadataRoute } from 'next'
import { SITE_URL } from '@/lib/site'

/* Only the production deployment is crawlable. Previews are also sent X-Robots-Tag: noindex (next.config.mjs).
   /_next/ is NOT blocked: crawlers need its CSS, JS and image files to render pages. */
export default function robots(): MetadataRoute.Robots {
  const isPreview = process.env.VERCEL_ENV && process.env.VERCEL_ENV !== 'production'
  if (isPreview) return { rules: [{ userAgent: '*', disallow: '/' }] }
  return {
    rules: [{ userAgent: '*', allow: '/', disallow: ['/api/'] }],
    sitemap: `${SITE_URL}/sitemap.xml`,
  }
}
