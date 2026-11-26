# UI/UX & Brand Positioning Audit

**Agent 2** · Repo + production browser observations (23 Nov 2026)

---

## Executive read

The site **looks** like a premium studio (Instrument Sans/Serif, JetBrains Mono, dark OKLCH, cinematic hero). Messaging and IA **undercut** that for first-time international clients: abstract hero, commodity pricing page, incomplete homepage capabilities, and trust contradictions.

**Typography note:** Live stack uses Instrument fonts (`app/layout.tsx`), not Geist. `styles/globals.css` Geist references appear orphaned.

---

## Findings

### UX-01 — Split brand identity (Critical)
| Field | Detail |
|-------|--------|
| **Issue** | Simultaneously “Digital Product & AI Integration Studio,” “Premium digital agency,” and ₹3,499 website vendor. |
| **Evidence** | `layout.tsx` meta; `hero-section.tsx` eyebrow; live `/pricing` H1 “Professional Websites. Simple Pricing.”; packages from ₹3,499 / 3–5 days (`currency-constants.ts`). |
| **Business impact** | Enterprise/international hesitation; wrong-fit inbound. |
| **Severity** | Critical |
| **Solution** | Single north-star positioning + optional labeled “Website packages” lane. |
| **Complexity** | L |
| **Expected outcome** | Coherent first impression; higher-quality leads. |

### UX-02 — Hero lacks CTA and clear VP (Critical)
| Field | Detail |
|-------|--------|
| **Issue** | H1 abstract; no primary CTA; copy may start `opacity-0` until hydration. |
| **Evidence** | `hero-section.tsx`; production snapshot often dominated by tree visual with weak/absent above-fold text. |
| **Business impact** | Bounce; no next step. |
| **Severity** | Critical |
| **Solution** | Outcome H1 + subcopy + Primary/Secondary CTAs; SSR-visible text. |
| **Complexity** | S–M |

### UX-03 — Homepage capabilities incomplete (High)
| Field | Detail |
|-------|--------|
| **Issue** | Features data defines 4 capabilities; UI shows only 01 Web & Mobile. Testimonials commented out. Metrics/Pricing sections unused. |
| **Evidence** | `features-section.tsx`; `app/page.tsx` L25. |
| **Severity** | High |
| **Solution** | Surface AI/UX/transformation cards; enable real proof or metrics. |
| **Complexity** | M |

### UX-04 — Pricing invisible in IA but live (High)
| Field | Detail |
|-------|--------|
| **Issue** | `/pricing` indexed and functional; not in nav/footer. |
| **Evidence** | Live pricing page verified; `navigation.tsx` links. |
| **Severity** | High |
| **Solution** | Explicit IA decision after commercial strategy. |
| **Complexity** | S–M |

### UX-05 — Senior-only vs intern careers (High)
| Field | Detail |
|-------|--------|
| **Issue** | “No juniors” vs careers intern hiring. |
| **Evidence** | `story-section.tsx`, `values-section.tsx`; live `/careers` internship tracks. |
| **Severity** | High |
| **Solution** | Reframe: interns not on paid client delivery, or separate employer brand. |
| **Complexity** | S–M |

### UX-06 — Portfolio mix for international buyers (High)
| Field | Detail |
|-------|--------|
| **Issue** | Flagship AI (MEND-X, ProcureAI) mixed with local café/banquet sites under “client engagements.” |
| **Evidence** | `lib/projects-data.ts`; live `/projects`. |
| **Severity** | High |
| **Solution** | Tier filters: Enterprise AI / Product / Selected web. |
| **Complexity** | M |

### UX-07 — Infrastructure “nodes” metaphor (Medium)
| Field | Detail |
|-------|--------|
| **Issue** | “8 nodes operational” reads like cloud provider, not studio. |
| **Evidence** | `infrastructure-section.tsx`; production copy. |
| **Severity** | Medium |
| **Solution** | Honest remote/timezone delivery language. |
| **Complexity** | S |

### UX-08 — Duplicate CTAs, naming friction (Medium)
| Field | Detail |
|-------|--------|
| **Issue** | “Book a call” and “Start a project” both → `/contact`; Case Studies + Portfolio both → `/projects`. |
| **Evidence** | `navigation.tsx`, `footer-section.tsx`, CDP on pricing. |
| **Severity** | Medium |
| **Solution** | Differentiate destinations (calendar vs form); unify Work label. |
| **Complexity** | S |

### UX-09 — International friction (High)
| Field | Detail |
|-------|--------|
| **Issue** | INR default pricing; +91 only; hours without timezone; address commented out. |
| **Evidence** | Live pricing currency toggle defaults INR; `contact-info.tsx`. |
| **Severity** | High |
| **Solution** | Geo/Accept-Language currency default; timezone; optional WhatsApp + calendar. |
| **Complexity** | M |

### UX-10 — Accessibility gaps vs claims (High)
| Field | Detail |
|-------|--------|
| **Issue** | Skip link broken on pages without `#main-content`; no `prefers-reduced-motion`; contact labels lack htmlFor; project cards clickable divs. |
| **Evidence** | Templates; `contact-form.tsx`; `projects-list.tsx`; `/accessibility` claims AA. |
| **Severity** | High |
| **Solution** | Sitewide main, form a11y, motion preferences, keyboard cards. |
| **Complexity** | M |

### UX-11 — Motion/performance UX debt (Medium)
| Field | Detail |
|-------|--------|
| **Issue** | Always-on video/canvas; developers section `max-w-[50%]` on small screens. |
| **Evidence** | Landing components; prior MOBILE_AUDIT pending items partially still valid. |
| **Severity** | Medium |
| **Solution** | IntersectionObserver pause; responsive max-width fixes. |
| **Complexity** | M |

### UX-12 — Orphan team/trust UI (Medium)
| Field | Detail |
|-------|--------|
| **Issue** | `TeamSection` / `team-showcase` not mounted on About. |
| **Evidence** | `about/page.tsx` imports. |
| **Severity** | Medium |
| **Solution** | Ship founder faces + roles on About. |
| **Complexity** | M |

---

## CTA map (production verified)

| Location | Label | Destination |
|----------|-------|-------------|
| Nav | Book a call | `/contact` |
| Nav | Start a project | `/contact` |
| Home CTA | both | `/contact` |
| Pricing cards | Start with Basic etc. | `/contact?package=…` |
| Hero | **None** | — |

---

## Weak copy samples (verified)

- “Premium digital agency building transformative experiences”
- “Digital products we build.”
- “Ready to build something remarkable?” / “something extraordinary”
- “Full-spectrum digital solutions.” / “expertise and care”
- Pricing: “Professional Websites. Simple Pricing.”
