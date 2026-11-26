# Content Strategy & Positioning Audit

**Agent 4** · 23 Nov 2026

---

## Assessment scores

| Criterion | Score | Notes |
|-----------|-------|-------|
| VP understandable in 5s | 2/5 | Clearest line is meta, not hero |
| Differentiation | 3/5 | Senior-only / honest buried on About |
| Pain addressing | 3/5 | Excellent About story; weak Home/Services |
| Portfolio depth | 4/5 | Strong structure; framing overclaims |
| Packaging clarity | 2/5 | Studio vs ₹3.5k SKUs conflict |

---

## Copy map (key headlines)

| Page | H1 / lead | Source |
|------|-----------|--------|
| Meta | Digital Product & AI Integration Studio | `layout.tsx` |
| Home | Digital products we build. | `hero-section.tsx` |
| Services | Full-spectrum digital solutions. | `services-hero.tsx` |
| Projects | Transformative Digital Products | `projects-list.tsx` |
| About | Built for the AI era. | `about-hero.tsx` |
| Pricing | Professional Websites. Simple Pricing. | live + catalogue |
| Contact | Let's start a conversation. | live |
| Careers | Build. Learn. Create. Grow With Us. | live |
| Footer | Honest. Senior-only. No shortcuts. Founded in 2025. | `footer-section.tsx` |

---

## Findings

### CNT-01 — Hero does not answer buyer need (Critical)
**Evidence:** “Premium digital agency building transformative experiences” + “Digital products we build.”  
**Impact:** Bounce; SEO title clearer than UI.  
**Solution:** Audience + deliverable + proof subhead (reuse OG/footer language).  
**Complexity:** S · **Severity:** Critical

### CNT-02 — Generic transformative/premium cluster (High)
**Evidence:** Meta, CTA (“remarkable/extraordinary”), features (“cutting-edge… users love”), projects (“Transformative”).  
**Impact:** Interchangeable with thousands of agencies; undercuts “No BS.”  
**Solution:** Specifics over superlatives.  
**Complexity:** S–M

### CNT-03 — Split positioning studio vs website SKUs (Critical)
**Evidence:** Enterprise meta vs ₹3,499 / 3–5 day packages (`currency-constants.ts`). Contact FAQ “2–6 months” vs package delivery.  
**Impact:** Both ICPs hesitate.  
**Solution:** Explicit two tracks with bridge copy.  
**Complexity:** M

### CNT-04 — `/pricing` invisible in nav (High)
**Evidence:** Nav lacks Pricing; sitemap includes it; page live.  
**Solution:** Label as “Website packages” or demote/noindex after strategy.  
**Complexity:** S

### CNT-05 — Senior-only vs internships (High)
**Evidence:** Story/values vs live careers internships.  
**Solution:** Explicit “learning tracks ≠ client delivery staffing.”  
**Complexity:** M

### CNT-06 — Portfolio overclaims “client engagements” (High)
**Evidence:** `projects-list.tsx` copy; data includes Internal R&D, demos, café sites.  
**Solution:** “Selected builds, pilots & demos” + engagement-type labels.  
**Complexity:** S–M

### CNT-07 — Services are capability soup (High)
**Evidence:** `services-list.tsx` feature/stack lists without Pain → Outcome.  
**Solution:** Pain/outcome/timeline band per service; deep-link to case studies.  
**Complexity:** M

### CNT-08 — Best differentiator buried on About (Medium)
**Evidence:** Anti-agency story in `story-section.tsx` not on home.  
**Solution:** Homepage band: “Tired of agency theater?”  
**Complexity:** S

### CNT-09 — Features under-deliver (Medium)
**Evidence:** Four features in data; one rendered.  
**Complexity:** S (impl; copy exists)

### CNT-10 — Testimonials anonymous / disabled (Medium)
**Evidence:** Commented home; “Name Withheld.”  
**Solution:** Do not ship anonymous quotes.  
**Complexity:** M (acquisition)

### CNT-11 — Team section orphaned (Medium)
**Evidence:** `team-section.tsx` not on About.  
**Complexity:** S

### CNT-12 — Global “nodes” overclaim tone (Medium)
**Evidence:** `infrastructure-section.tsx`  
**Complexity:** S

### CNT-13 — Orphan $9,999/mo PricingSection (Low)
**Evidence:** Unused `pricing-section.tsx`  
**Solution:** Archive or align with retainers.  
**Complexity:** S

### CNT-14 — Soft contact FAQ (Low)
**Evidence:** “Absolutely! We love working with early-stage…”  
**Solution:** Fit criteria + budget bands.  
**Complexity:** S

---

## Messaging north star (recommended)

> Senior engineers and founders ship production web, mobile, and AI products—with honest timelines and no agency layers.

**Home structure:** Who → What → Proof → CTA  
**Services:** Pain → Outcome → Deliverables → Timeline → Case study  
**Pricing:** Lane A websites vs Lane B product/AI (never imply ₹3.5k buys MEND-X-class work)

---

## Content inventory

### Exists
Home, Services, Projects + 6 case studies, About, Contact, Pricing, Careers, Privacy/Terms/Security/Accessibility, external blog link

### Orphan / unused
Team section, alt case-studies component, portfolio-hero, metrics, testimonials (disabled), SaaS PricingSection

### Missing vs competitive studio
Service detail pages · Industry pages · Engagement models · Product pricing bands · Clients/logos hub · Methodology page · Team route · On-domain resources · AI offering page · Why us / not for · Partner page · Newsletter/lead magnet
