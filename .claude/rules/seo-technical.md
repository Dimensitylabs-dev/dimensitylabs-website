---
paths:
  - "app/**/page.tsx"
  - "app/layout.tsx"
  - "app/sitemap.ts"
  - "app/robots.ts"
  - "app/**/opengraph-image.*"
  - "lib/seo*"
  - "next.config.mjs"
---

# Technical SEO rules

Every indexable page needs:
- A unique `<title>` and meta description (description about 70-160 characters).
- A self-referencing canonical on the one official host (https://dimensitylabs.com). Use a relative path with `metadataBase`; never inherit the home canonical.
- Exactly one H1, present in server-rendered HTML.
- A share image. A page-level `openGraph` object replaces the layout one, so set `images` explicitly or verify in built HTML.
- `og:url` equal to the canonical.
- A sitemap entry with a real `lastmod` (the content's actual change date, never `new Date()`).
- JSON-LD that matches the visible content (see the schema-markup skill).

Never block `/_next/` in robots. Noindex non-production deployments. Check current Next.js docs before using a metadata API. After changes run the seo-audit skill.
