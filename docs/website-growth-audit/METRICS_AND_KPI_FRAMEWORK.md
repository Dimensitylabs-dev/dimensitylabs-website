# Metrics & KPI Framework

**Purpose:** Measure progress without inventing baselines. Establish Week-0 after instrumentation, then track relative lifts.

---

## Tools required

| Tool | Role | Status at audit |
|------|------|-----------------|
| Google Search Console | Queries, index coverage, canonical issues | **Not connected / unavailable** |
| GA4 or Plausible | Sessions, sources, events | Not present (Vercel Analytics pageviews only) |
| Vercel Analytics `track()` or equivalent | Funnel custom events | Missing |
| Vercel Speed Insights / CrUX | Field CWV | Not observed |
| Cal.com/Calendly analytics | Booked calls | Missing |
| CRM (HubSpot/Pipedrive/Notion) | SQL pipeline | Missing |
| SMTP/uptime alerts | Lead delivery health | Unknown |
| Rich Results Test | Schema validation | Not run |

---

## Event taxonomy (implement first)

| Event | Trigger | Properties |
|-------|---------|------------|
| `cta_click` | Any primary CTA | `location` (hero/nav/cta_section/case_study/services/about/pricing), `label` |
| `pricing_package_select` | Package card CTA | `package_id`, `currency` |
| `contact_start` | First field focus on form | `entry` (referrer path) |
| `contact_submit` | Successful API 200 | `project_type`, `package_id?`, `has_budget` |
| `contact_error` | 4xx/5xx | `status` |
| `calendar_booked` | Scheduler confirm (if embedded) | `meeting_type` |
| `whatsapp_click` | WhatsApp link | — |
| `careers_apply` | Careers submit | Separate funnel |

---

## North-star KPIs (90 days)

| KPI | Definition | Target range* |
|-----|------------|---------------|
| SQLs | Real company + budget ≥ min + timeline ≤ 6 mo | 8–15 total |
| Discovery calls booked | Calendar confirms | 12–25 |
| New paying clients | Contract signed | 2–4 |
| Revenue mix | Lane B or ₹60k+ Lane A | ≥50% by day 90 |

\*Relative to a young studio; recalibrate after Week-0 measurement. **Do not treat as forecasts of current traffic.**

---

## Leading indicators (weekly)

| Metric | Healthy direction |
|--------|-------------------|
| Sessions (brand + non-brand if GSC) | Establish baseline |
| `/contact` views / sessions | ↑ after CTA fixes |
| `contact_submit` / `contact_start` | ↑ after form shorten |
| Case study → contact CTR | ≥3–5% aspirational after CTA |
| Pricing → `?package=` contact | ≥20% of pricing visitors (aspirational) |
| Median lead response time | <24h (matches promise) |
| SMTP failure rate | 0 |
| Booked calls / week | ≥1 by end of week 2 |

---

## SEO KPIs (after GSC)

| Metric | Notes |
|--------|-------|
| Indexed pages vs sitemap | Coverage |
| Impressions for brand + service queries | Trend, not vanity |
| CTR on case study URLs | After OG/title work |
| Queries containing AI / Next.js / RAG / India | Intent mix |
| Canonical / www-apex duplicate reports | Should go to zero |

---

## Performance KPIs (after lab/field tools)

| Metric | Focus pages |
|--------|-------------|
| LCP | Home hero |
| INP | Home scroll, projects filter, mobile nav |
| CLS | Cookie banner, footer images |
| JS transferred | `/`, `/projects` |

**No Lighthouse scores are claimed in this audit.**

---

## Trust / quality ops KPIs

| Metric | Target |
|--------|--------|
| % leads with named company | ↑ |
| Wrong-fit leads (₹3.5k expectation on AI RFP) | ↓ after positioning |
| Careers applications lost | 0 |
| Spam submissions / day | ↓ after CAPTCHA |

---

## Reporting cadence

| Cadence | Review |
|---------|--------|
| Daily | New leads + response SLA |
| Weekly | Funnel events, calls booked, content/outbound |
| Monthly | GSC, CWV, SQL→win, positioning A/B |
| Day 90 | Full retrospective vs this audit’s P0–P2 list |

---

## Dashboard starter (minimal)

1. Sessions → Contact views → Submit → Booked call → SQL → Won  
2. Breakdown by `cta_location` and `utm_source`  
3. Package vs custom lead split  
4. India WhatsApp vs international calendar  

---

## Data ethics

- Do not fabricate testimonials, traffic, or rankings for marketing.  
- Align Analytics loading with privacy policy (consent or documented basis).  
- Never claim GDPR/CSP compliance beyond what headers and processes deliver.
