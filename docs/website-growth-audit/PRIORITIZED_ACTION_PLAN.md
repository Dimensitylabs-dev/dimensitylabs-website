# Prioritized Action Plan

**Consolidated from Agents 1–8** · 23 Nov 2026  
**No implementation in this audit phase.**

---

## Priority definitions

| Tier | Meaning |
|------|---------|
| **P0 Critical** | Broken lead paths, security/delivery failures, serious indexing/conversion blockers |
| **P1 High Impact** | Discoverability, trust, positioning, conversion lifts |
| **P2 Growth** | Content, landing pages, acquisition scale |
| **P3 Optimization** | Fine-tuning, experiments, polish |

---

## P0 — Critical (Days 1–15)

| ID | Action | Impact | Effort | Time | Success measure | Deps |
|----|--------|--------|--------|------|-----------------|------|
| P0-1 | Resolve pricing vs premium narrative (two lanes or reprice/noindex) | Critical brand | M–L | 3–10d | Single coherent offer story; reduced wrong-fit leads | Founder decision |
| P0-2 | Hero: outcome subhead + dual CTAs; SSR-visible text | Conversion | S–M | 1–2d | `cta_click` from hero > 0; bounce qualitative drop | Events |
| P0-3 | Case study bottom CTA → contact with slug | Conversion | S | 0.5–1d | Case→contact CTR baseline then ↑ | — |
| P0-4 | Cal.com embed **or** rename Book a call | Conversion | M | 1–3d | Booked calls/week ≥1 | Calendar account |
| P0-5 | Contact SMTP preflight + auto-reply decoupling | Reliability | S–M | 1d | Zero silent 500s; health check green | Env |
| P0-6 | Careers: durable store or fail-closed + UI honesty | Reliability | M | 2–4d | No success without delivery | DB/KV optional |
| P0-7 | Funnel events: cta_click, contact_start/submit, package_select | Measurement | S–M | 1–2d | Dashboard shows funnel | Analytics tool |
| P0-8 | Align FAQ timelines (2–6 mo vs 3–5 day packages) | Trust | S | 0.5d | Zero contradictory copy | P0-1 |

---

## P1 — High impact (Days 16–30)

| ID | Action | Impact | Effort | Time | Success measure | Deps |
|----|--------|--------|--------|------|-----------------|------|
| P1-1 | Mid-page + services/about CTAs | Conversion | S | 1–2d | Non-nav contact entries ↑ | — |
| P1-2 | Form: budget/timeline/source; package chip | Lead quality | M | 2–3d | ≥60% SQLs with budget | API update |
| P1-3 | Named testimonials OR keep off | Trust | M | 1–3w | Homepage with 2+ named quotes | Client permission |
| P1-4 | Mount team on About | Trust | S–M | 1–2d | About engagement; fewer “who are you?” emails | Photos/bios |
| P1-5 | Careers reframe vs senior-only | Trust | S | 1d | Consistent narrative | Policy |
| P1-6 | Turnstile + durable rate limit | Delivery | M | 2–3d | Spam ↓; SMTP healthy | KV provider |
| P1-7 | Fix From header + unified SMTP helper | Deliverability | S | 0.5d | Inbox placement | — |
| P1-8 | Patch Next.js to audited secure version | Security | S–M | 0.5–1d | Audit clean; forms pass | QA |
| P1-9 | Portfolio tier labels (client/R&D/demo) | Trust/SEO | S–M | 2d | Honest framing | Content |
| P1-10 | Consent-gate Analytics or update privacy | Compliance | S–M | 1d | Banner matches policy | Legal |

---

## P2 — Growth (Days 31–60)

| ID | Action | Impact | Effort | Time | Success measure | Deps |
|----|--------|--------|--------|------|-----------------|------|
| P2-1 | Service pages: Web + AI Integration | Organic | L | 1–2w | GSC impressions for intent queries | Copy |
| P2-2 | Industry pages: hospitality + industrial AI | Organic | L | 1–2w | Long-tail sessions | Case studies |
| P2-3 | Structured data: Service, FAQ, Job, CreativeWork | SEO | M | 2–4d | Rich Results Test pass | Content accuracy |
| P2-4 | Canonical/host cleanup (www vs apex) | SEO | S | 0.5d | Single GSC property clean | Vercel |
| P2-5 | Hero video defer + image compression | Perf/CWV | M | 2–3d | LCP improvement (measure) | Assets |
| P2-6 | Blog cross-link or `/blog` migration | Organic | L | Variable | Referral to contact | Blog platform |
| P2-7 | Lead magnet + thank-you | Inbound | M | 1w | 10–30 downloads/mo | Content |
| P2-8 | WhatsApp CTA (India) | Conversion | S | 0.5d | UTM whatsapp leads | — |
| P2-9 | Partner outreach (5 agencies / 2 incubators) | Pipeline | M | Ongoing | 2 active referral paths | Sales |
| P2-10 | Internal links: pricing decision; service anchors | SEO/CRO | S | 1d | Crawl paths improved | P0-1 |

---

## P3 — Optimization (Days 61–90+)

| ID | Action | Impact | Effort | Time | Success measure |
|----|--------|--------|--------|------|-----------------|
| P3-1 | A/B hero for one ICP | CRO | M | 2w | SQL quality score ↑ |
| P3-2 | Prune unused deps/UI; code-split landing | Perf | M | 1w | JS weight ↓ |
| P3-3 | CSP + security page accuracy | Trust | M | 2–3d | Headers match claims |
| P3-4 | `prefers-reduced-motion` sitewide | A11y | S–M | 2d | Motion preference respected |
| P3-5 | Retainer upsell on thank-you | Revenue | S | 1d | Retainer discussions |
| P3-6 | Clutch/directory presence | Trust | M | Ongoing | Third-party reviews |
| P3-7 | Sitemap lastmod accuracy | SEO | S | 0.5d | Accurate freshness |

---

## 90-day roadmap view

```
Days 1–15   P0 (trust + conversion + reliability + measure)
Days 16–30  P1 (qualify + proof + spam/security hygiene)
Days 31–60  P2 (organic pages + distribution + partners)
Days 61–90  P3 (experiment + refine + scale what works)
```

---

## Suggested implementation order (engineering)

1. Analytics events + SMTP fixes (unblocks learning & lead safety)  
2. Hero + case study CTAs (fast conversion wins)  
3. Calendar integration  
4. Positioning/pricing content + FAQ  
5. Form qualification fields  
6. Trust (team, testimonials)  
7. SEO landing pages + schema  
8. Performance pass on hero/home  

---

## Explicit non-goals this quarter

- Full visual redesign  
- Blind competitor cloning  
- Fabricated metrics/testimonials  
- Broad paid acquisition before P0  
