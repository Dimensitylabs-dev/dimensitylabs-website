# Dimensity Labs — Website Growth Audit: Executive Summary

**Date:** 23 November 2026  
**Repository:** `c:\Users\Suraj\OneDrive\Desktop\dlrepo`  
**Production:** https://www.dimensitylabs.dev (apex `dimensitylabs.dev` → 307 to www)  
**Scope:** Full multi-agent audit (SEO, UX, CRO, content, performance, competitors, growth, security). **No production changes made.**

---

## Overall website health

| Dimension | Score | Verdict |
|-----------|-------|---------|
| Visual craft & brand shell | Strong | Premium dark editorial design; Instrument typography |
| Technical SEO foundation | Good | robots, sitemap, canonicals, OG, JSON-LD Organization |
| Conversion architecture | Weak | Hero has no CTA; “Book a call” ≠ calendar; case studies dead-end |
| Commercial positioning | Critical fracture | Premium AI studio vs ₹3,499 / 3–5 day website packages |
| Trust & social proof | Incomplete | Strong case studies; testimonials disabled; team unused |
| Lead delivery reliability | At risk | Contact fails closed on SMTP; careers can “succeed” without email |
| Measurement | Blind | Vercel Analytics only; no funnel events |
| Organic acquisition depth | Thin | No service/industry landing pages; blog off-domain |

**Verdict:** The site can impress a designer. It cannot yet **consistently generate qualified business leads** for an international AI/product studio. The primary blockers are **positioning conflict**, **conversion-path gaps**, and **missing discovery assets**—not a missing “pretty homepage.”

---

## Top 10 problems hurting business growth

1. **Split brand offer** — Homepage sells a premium AI/product studio; `/pricing` sells ₹3,499 websites in 3–5 days (`currency-constants.ts`). International buyers discount you; SMBs expect commodity delivery.
2. **Hero has no CTA** — First viewport is visual + abstract H1 (“Digital products we build.”); no Start project / View work (`hero-section.tsx`). Live mobile/desktop viewport often shows art with delayed/hidden copy (opacity-gated).
3. **“Book a call” is a lie** — Every booking CTA → `/contact` form; no Calendly/Cal.com in codebase.
4. **Case study pages waste peak intent** — After deep proof, only “Next case study”; no contact CTA (`app/projects/[slug]/page.tsx`).
5. **Social proof turned off** — `TestimonialsSection` commented out on home; built quotes use “Name Withheld.”
6. **No funnel analytics** — Cannot measure CTA → contact → submit; CRO is guesswork.
7. **Thin SEO surface for buyer intent** — Flat `/services` only; no `/services/ai-integration`, industry pages, or on-domain content engine.
8. **Senior-only vs intern careers** — Core differentiator contradicted by `/careers` internship tracks.
9. **Lead delivery risk** — Contact API returns 500 without SMTP; careers can return success when email never sent (`README.md`, API routes).
10. **www vs apex URL inconsistency** — Live host is www; sitemap/canonicals use apex (`dimensitylabs.dev`). Apex 307s to www (**verified**), but URL signals remain split.

---

## Five biggest missed business opportunities

1. **Two-lane commercial model** — Explicit “Website packages” (India SMB) vs “Product & AI engagements” (startups/international) with separate CTAs and price floors.
2. **Case-study-led inbound** — MEND-X / ProcureAI / Aperio are strong SEO + sales assets if each ends in a booked call.
3. **Public engagement pricing for studio work** — Competitors (Nolly, Prodular, Prizmstack) publish sprint floors ($7.5k–$30k+). Dimensity hides product pricing or shows ₹3.5k.
4. **Scheduling as conversion** — Self-serve discovery call for international founders.
5. **Named proof + team faces** — Team section and real testimonials already partially built; shipping them unlocks trust without a redesign.

---

## Why visitors may not convert

| Funnel stage | Failure mode |
|--------------|--------------|
| Discovery | Few long-tail pages; weak India/international local SEO; LinkedIn ~10 followers (public search) |
| Visit | Generic hero; capability section shows only 1 of 4 features |
| Understanding | Unclear who you serve and what a project costs (except commodity SKUs) |
| Trust | No named testimonials; “nodes” infra metaphor; intern vs senior contradiction |
| Inquiry | Long form; false “Book a call”; case studies / services / about often lack end CTAs |
| Lead | SMTP misconfig → lost inquiries; no CRM/events |

---

## Most important SEO & discoverability gaps

- Missing Service / FAQ / JobPosting / case-study structured data  
- No dedicated service or vertical landing pages  
- Blog only at `blog.dimensitylabs.dev` (live reach **not confirmed** in this audit)  
- Pricing under-linked (not in nav/footer) yet indexed  
- Homepage H1 misaligned with meta title (“AI Integration Studio”)  
- Canonical/sitemap host = apex while users land on www  

**Limitation:** Google Search Console, CrUX, and ranking positions were **not available**. Do not treat absence of GSC data as proof of non-indexing—pages do appear in web search results for brand queries.

---

## Competitor positioning gaps

Peers that win similar buyers (evidence from public sites):

| Pattern | Example | Dimensity today |
|---------|---------|-----------------|
| Fixed published studio prices | Nolly ($7.5k sprint / $30k build), Prodular ($15k–$50k) | ₹3.5k website SKUs or no studio bands |
| Calendar booking | AldyStudio Calendly, Prizmstack Google Calendar | Form only |
| Outcome-led case studies + named proof | thoughtbot, Metalab, Prizmstack | Strong technical case studies; weak named social proof |
| Clear “who this is not for” | Nolly FAQ | Soft “we love startups” FAQ |
| Founder/public credibility | GitHub stars, bank AI work, Clutch | Portfolio demos; limited public third-party proof |

---

## Top 15 actions by business impact

| # | Action | Priority |
|---|--------|----------|
| 1 | Resolve pricing vs premium narrative (two lanes or reprice) | P0 |
| 2 | Hero CTA + outcome subhead | P0 |
| 3 | Case study contact CTA + UTM/slug | P0 |
| 4 | Cal.com/Calendly or rename “Book a call” | P0 |
| 5 | SMTP health + careers fail-closed / durable store | P0 |
| 6 | Funnel events (cta_click, contact_submit, package_select) | P0 |
| 7 | Align FAQ timelines with packages vs custom work | P1 |
| 8 | Enable named testimonials OR keep section off | P1 |
| 9 | Mount team on About | P1 |
| 10 | Mid-page + services/about CTAs | P1 |
| 11 | Service landing pages (Web + AI) | P2 |
| 12 | Industry pages from portfolio verticals | P2 |
| 13 | Structured data expansion + host/canonical cleanup | P2 |
| 14 | Hero LCP: visible SSR text; defer video | P2 |
| 15 | Spam protection (Turnstile) + durable rate limits | P1 |

---

## 90-day growth roadmap (summary)

| Window | Focus | Success signals |
|--------|-------|-----------------|
| Days 1–15 | Positioning fix, hero/case CTAs, scheduling, SMTP, analytics | Events firing; ≥1 booked call/week; zero silent lead loss |
| Days 16–30 | Trust (team, named quotes), FAQ/copy alignment, form qualification | Higher SQL quality; clearer inbound |
| Days 31–60 | Service/industry pages, lead magnet, outbound using case URLs | GSC impressions up; outbound replies |
| Days 61–90 | Experimentation, pricing nav decision, retainers | 2–4 paying clients; measurable SQL stream |

Full detail: `BUSINESS_GROWTH_STRATEGY.md`, `PRIORITIZED_ACTION_PLAN.md`.

---

## Analytics & tools needed

| Tool | Why |
|------|-----|
| Google Search Console | Indexing, queries, canonical issues |
| GA4 or Plausible + custom events | Funnel CRO |
| Vercel Speed Insights / CrUX | CWV field data |
| Cal.com/Calendly | Conversion |
| CRM (HubSpot/Pipedrive/Notion) | Lead SLA |
| Uptime + SMTP alert | Inquiry reliability |
| Rich Results Test | Schema |

**Do not invent baselines.** Establish Week-0 counts after instrumentation, then track relative lifts.

---

## Final verdict

**Is the current website capable of consistently generating qualified business leads?**

**Not yet—not as a predictable engine.** It is a strong **portfolio brochure** with real technical proof (especially AI case studies) and a solid Next.js SEO skeleton. Without resolving the **₹3.5k vs premium studio conflict**, closing **conversion dead-ends**, adding **scheduling + measurement**, and hardening **lead delivery**, growth will remain referral- and luck-dependent.

With the P0/P1 plan executed in 90 days, the same codebase can become a credible international acquisition channel.

---

## Document index

| File | Domain |
|------|--------|
| `TECHNICAL_SEO_AUDIT.md` | Agent 1 |
| `UI_UX_AUDIT.md` | Agent 2 |
| `CONVERSION_AUDIT.md` | Agent 3 |
| `CONTENT_AND_POSITIONING_AUDIT.md` | Agent 4 |
| `PERFORMANCE_AUDIT.md` | Agent 5 |
| `COMPETITOR_ANALYSIS.md` | Agent 6 |
| `BUSINESS_GROWTH_STRATEGY.md` | Agent 7 |
| `SECURITY_AND_RELIABILITY_AUDIT.md` | Agent 8 |
| `PRIORITIZED_ACTION_PLAN.md` | Consolidated |
| `METRICS_AND_KPI_FRAMEWORK.md` | Measurement |

### Access limitations (documented)

- No Google Search Console / Analytics historical data  
- No production Lighthouse lab scores claimed (code-based performance audit + build evidence only)  
- Form **not** submitted with real leads (safe test data only avoided to prevent spam to business inbox)  
- `blog.dimensitylabs.dev` reach not confirmed (footer link present; HTTP probe inconclusive)  
- Competitor traffic/rankings not fabricated—comparisons from public site content only  
