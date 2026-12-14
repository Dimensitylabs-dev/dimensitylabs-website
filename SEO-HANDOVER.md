# SEO handover: dimensitylabs.com

Branch: `seo/audit-and-setup` (not pushed, not deployed). No ranking is guaranteed; this lists what changed and how to measure it.

## What changed
- **One host:** `https://dimensitylabs.com` (apex) is canonical everywhere (`lib/site.ts`). `www.dimensitylabs.com` redirects permanently (308) to it.
- **Old domain:** `dimensitylabs.dev` and `www.dimensitylabs.dev` redirect in one hop to the same path on `.com`; `/pricing` and `/work` go straight to `/contact` and `/projects`.
- **robots.txt:** `/_next/` no longer blocked. Non-production deployments disallow everything and send `X-Robots-Tag: noindex`; `*.vercel.app` hosts too.
- **Sitemap:** generated from code with real per-page `lastmod` (`PAGE_LASTMOD` in `lib/site.ts`; update when a page's content changes).
- **Metadata:** `og:image` on every page, `og:url` matches canonical, home canonical set, 404 title fixed.
- **JSON-LD:** Organization (slogan, sameAs, contactPoint) + WebSite site-wide; BreadcrumbList on inner pages; Service, FAQPage, CreativeWork unchanged.
- **Footer:** broken `blog.dimensitylabs.dev` link removed.
- **Copy:** removed "small", "senior-only/senior-led", "world-class", "High-end" wording; `legal@`/`security@` now `.com`.
- **IndexNow:** `scripts/indexnow.mjs` (dry run by default) and key file in `public/`. `public/llms.txt` added (optional; Google Search ignores it).
- **Claude Code setup:** `CLAUDE.md`, `.claude/rules`, `.claude/skills` (seo-audit, schema-markup, answer-content, domain-migration-check), `.claude/agents`.

## What is left
- Content plan: `docs/seo/content-proposal.md` (queries, page briefs, FAQs, case-study template, blog plan). Nothing in it is published until you approve and confirm outcomes.
- `/blog` does not exist yet.
- Open questions for the owner are at the end of the proposal.
- Unverified: live redirects, live robots/sitemap, bot access (Googlebot, Bingbot, OAI-SearchBot, PerplexityBot, Claude-SearchBot), mailbox existence for `legal@`/`security@`, whether "™" and "Live client" labels are accurate.

## What you must do by hand
1. **Vercel:** attach both `dimensitylabs.com` and `www.dimensitylabs.com`, apex as primary; keep `dimensitylabs.dev` attached so its redirects keep working (at least 12 months). Remove any `NEXT_PUBLIC_SITE_URL` env var (no longer used).
2. **DNS:** only you change it. Check CAA and that no firewall rule blocks the bots above.
3. **Deploy**, then run `node .claude/skills/domain-migration-check/check.mjs` and `node .claude/skills/seo-audit/audit.mjs https://dimensitylabs.com`.
4. **Google Search Console:** verify `dimensitylabs.com` (domain property) and the old `.dev`; submit `https://dimensitylabs.com/sitemap.xml`; use Inspect URL on the home page; file Change of Address from `.dev` to `.com` once redirects are live.
5. **Bing Webmaster Tools:** verify, submit the sitemap (can import from Search Console). Then `node scripts/indexnow.mjs --submit` after deploy (confirm the key file loads at `https://dimensitylabs.com/<key>.txt` first).
6. **Profiles:** make LinkedIn, X, GitHub (and Instagram) bios name "Dimensity Labs", link to `https://dimensitylabs.com`, and use the same description.
7. **Listings and backlinks:** only real ones: Google Business Profile if you have a verifiable address, Clutch/GoodFirms-style directories, partner and client pages that genuinely link to you. No bought links.
8. Run Rich Results Test and Schema Markup Validator on `/`, a service page and a project page.

## How to measure
Search Console: indexed pages, queries containing "Dimensity Labs", impressions/clicks by page, Core Web Vitals (field data), `.dev` pages dropping out. Bing Webmaster: same. Vercel Analytics: traffic by source. Spot checks: search "Dimensity Labs" and ask AI assistants "What is Dimensity Labs?" monthly; log results.

## Monthly checklist
- [ ] Run seo-audit against production; fix failures.
- [ ] Run domain-migration-check (until the `.dev` redirects are retired).
- [ ] Search Console: coverage errors, new queries, pages with impressions but no clicks, CWV report.
- [ ] Bing Webmaster: crawl errors, IndexNow submissions after content changes.
- [ ] Update `PAGE_LASTMOD` for changed pages; refresh dates on articles.
- [ ] Publish or update one real article or case study (outcomes only after owner confirmation).
- [ ] Check brand searches and AI answers for accuracy; fix the source pages if wrong.
- [ ] Verify footer and key links, mailboxes (`contact@`, `legal@`, `security@`, `hr@`), and social profile links.
- [ ] Review new backlinks and brand mentions; reject anything spammy.

## Verification results (local production build, 2026-12-14)
- `next build`: passes. `seo-audit` script: OK on all 20 sitemap URLs. All JSON-LD blocks parse; run the Rich Results Test and Schema Markup Validator by hand on the deployed site.
- `seo-reviewer` agent: no blocking problems; two minor wording items fixed.
- Lighthouse mobile (lab, localhost, one run each; lab scores are not rankings, and field data in Search Console is what counts):

| Page | Perf | A11y | Best practices | SEO | LCP | CLS | TBT |
|---|---|---|---|---|---|---|---|
| `/` | 96 | 97 | 96 | 100 | 1.5 s | 0 | 190 ms |
| `/services/web-development` | 99 | 100 | 96 | 100 | 1.4 s | 0 | 130 ms |
| `/projects/mend-x` | 97 | 100 | 96 | 100 | 1.5 s | 0 | 200 ms |

  Home page has a colour-contrast failure to review (not an SEO issue; design change, so left alone).
- Not verified (needs the deployed site): live redirects, live robots/sitemap, bot access, preview-deployment noindex, mailbox existence.

## Content proposal
See `docs/seo/content-proposal.md`. Facts in `lib/projects-data.ts` and `content/work.ts` that need your confirmation before they are strengthened or marked up: downtime cost and latency figures, review ratings and counts, "+40% leads", "zero-hallucination" claims, whether Hugs and Mugs and Dhimahi are real clients (their demo links are `.dev`/`vercel.app` hosts), and whether Aperio and ProcureAI are reference builds or client work. "Founded in 2025" is in the site metadata but not in `content/about.ts`.

## Content written (owner approved, 2026-12-14)
- **About:** visible "What is Dimensity Labs?" answer paragraph under the intro. Founders' bios already render in server HTML.
- **Service and industry pages:** repo-sourced FAQs rendered on web development, AI integration, industrial AI and hospitality, with matching FAQPage markup (`components/seo/faq-section.tsx`). Labels (live client, reference build, internal R&D) kept exactly as in the repo. No metrics were added to any new copy.
- **Projects:** meta description reworded to match what the page actually lists.
- **Sitemap dates** updated for changed pages.
- **Kept as is by owner decision:** existing metrics in `lib/projects-data.ts`, the "™" in titles, demo links (`*.dimensitylabs.dev`, `vercel.app`). Note: unsourced figures there are still unsourced; new copy deliberately does not repeat them.
- **Blog:** `/blog` and five articles (`content/blog.ts`), each with a direct answer first, named author, dates, sources, Article + BreadcrumbList markup, sitemap entries and a footer link. Facts come only from the repo; reference builds are labelled. **Author is set to Suraj Phirke (Founder & CTO): he must read and approve every article before deploy, and the dates (2026-12-14) should be set to the real publish date.** No numbers from the unsourced metrics are used. Sources are external primary links; click-check them.
- **Not done:** Up 'n Roll detail page, About FAQs, case-study outcomes (none confirmed).

## Blog review and results
- `seo-reviewer` checked the blog and FAQ copy against the repo; sentences it could not trace (edge-model sizes, the "how we approached" tournament process, a phones statistic, a booking-form detail) were removed or reworded as general guidance. Cosine similarity source changed from Wikipedia to scikit-learn docs.
- Audit: OK on 26 sitemap URLs. Lighthouse mobile (local): `/blog` and a post both perf 99, a11y 100, best-practices 96, SEO 100, LCP 1.4 s, CLS 0.
- Still needs the owner: author attribution (Suraj Phirke on all five), real publish dates, whether the 2-6 month and "days to a few weeks" timelines (now also in FAQPage markup) are real estimates, and whether Instagram is a real profile.
