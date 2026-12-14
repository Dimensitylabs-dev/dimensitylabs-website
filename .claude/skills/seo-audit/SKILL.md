---
name: seo-audit
description: Repeatable SEO/AEO/GEO audit of the Dimensity Labs site. Builds and serves the site, crawls the sitemap, and fails on missing or duplicate metadata, wrong canonicals, H1 count, JSON-LD errors, robots problems, old-domain references and 404 handling. Use before and after any SEO change.
---

# SEO audit

1. `npx next build` then `npx next start -p 3100` in the background.
2. `node .claude/skills/seo-audit/audit.mjs http://localhost:3100` (exit 1 means problems; read the list).
3. Stop the server you started (by its process id).
4. Static greps: `dimensitylabs.dev`, `vercel.app`, `localhost`, `www.dimensitylabs`, `blog.dimensitylabs` across `app/ components/ content/ lib/ next.config.mjs .env.example`.
5. Live checks (needs the owner's go-ahead for network use if TLS fails locally): robots.txt, sitemap.xml, `curl -I` for redirects, bot user-agents (Googlebot, bingbot, OAI-SearchBot, PerplexityBot, Claude-SearchBot) returning 200 not 403.
6. Lighthouse mobile on `/`, one service page, one project page (`npx lighthouse <url> --form-factor=mobile`). Compare to the field data in Search Console; lab scores are not rankings.
7. Report each item as OK, broken or unknown with evidence. Never guess a status you did not observe.

Checks the script does not cover: preview deployments noindex (check `X-Robots-Tag` on a preview URL), content readable without JavaScript (script reads raw server HTML, so it covers this for headings and metadata), orphan pages (compare sitemap against internal links), Core Web Vitals.
