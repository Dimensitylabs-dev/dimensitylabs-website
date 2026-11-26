# Conversion Rate Optimization Audit

**Agent 3** · Repo + production (23 Nov 2026)

---

## Funnel map

```
Home → (long scroll, few mid CTAs) → CtaSection → /contact form
Nav “Book a call” → /contact (NOT a calendar)
/pricing (orphaned IA) → /contact?package=
/projects/[slug] → next case study only (no inquire)
/services, /about → weak/no end CTA
```

**Analytics:** `@vercel/analytics` always on (`layout.tsx`). Cookie banner does not gate it. **No** `track()` / GA4 / Plausible funnel events. Conversion rates are **unknown**—do not invent them.

---

## Findings

### CRO-01 — Hero has no conversion CTA (Critical)
| Field | Detail |
|-------|--------|
| **Issue** | First screen offers no Start project / Book / View work. |
| **Evidence** | `hero-section.tsx`; production homepage. |
| **Business impact** | Lost intent before scroll. |
| **Severity** | Critical |
| **Solution** | Dual CTAs; tag `cta_location=hero`. |
| **Complexity** | S |
| **Expected outcome** | Measurable `/contact` entries from homepage. |

### CRO-02 — “Book a call” is not booking (High)
| Field | Detail |
|-------|--------|
| **Issue** | Label implies scheduling; destination is contact form. |
| **Evidence** | `navigation.tsx`, `cta-section.tsx`; no Calendly/Cal.com in repo; live links → `/contact`. |
| **Severity** | High |
| **Solution** | Embed Cal.com **or** rename to “Request a call.” |
| **Complexity** | M |
| **Expected outcome** | Booked discovery calls; fewer form exits. |

### CRO-03 — Case study dead-end (Critical)
| Field | Detail |
|-------|--------|
| **Issue** | Peak proof pages lack inquire CTA. |
| **Evidence** | `app/projects/[slug]/page.tsx` |
| **Severity** | Critical |
| **Solution** | “Build something like this” → `/contact?ref=slug`. |
| **Complexity** | S |
| **Expected outcome** | Case study → contact CTR baseline then lift. |

### CRO-04 — Testimonials disabled / weak if enabled (High)
| Field | Detail |
|-------|--------|
| **Issue** | Section commented out; authors “Name Withheld.” |
| **Evidence** | `app/page.tsx` L25; `testimonials-section.tsx` |
| **Severity** | High |
| **Solution** | Named quotes with permission only. |
| **Complexity** | M (content) |

### CRO-05 — Mid-homepage conversion drought (High)
| Field | Detail |
|-------|--------|
| **Issue** | Features, process, infra, stack, security, developers rarely link to contact. |
| **Evidence** | Landing section components; only integrations → `/services`. |
| **Severity** | High |
| **Solution** | Inline CTAs every ~2 sections; sticky mobile CTA. |
| **Complexity** | S–M |

### CRO-06 — Pricing orphan + dual positioning (High)
| Field | Detail |
|-------|--------|
| **Issue** | Live packages convert to contact with query params; nav hides pricing; prices conflict with premium brand. |
| **Evidence** | Live `/pricing` CTAs to `contact?package=basic&currency=INR`; `currency-constants.ts` ₹3499. |
| **Severity** | High |
| **Solution** | Two-lane packaging; IA decision. |
| **Complexity** | M |

### CRO-07 — Services & About lack end CTAs (High)
| Field | Detail |
|-------|--------|
| **Issue** | Evaluation pages end without inquire. |
| **Evidence** | `app/services/page.tsx`, `app/about/page.tsx` |
| **Severity** | High |
| **Solution** | Mirror projects-list CTA band. |
| **Complexity** | S |

### CRO-08 — Contact form friction (High)
| Field | Detail |
|-------|--------|
| **Issue** | Required long message + project type; success resets in 3s; SLA copy mismatch (UI 24h vs email 1–2 days). |
| **Evidence** | `contact-form.tsx`; `api/contact/route.ts` |
| **Severity** | High |
| **Solution** | Short path + progressive fields; persistent thank-you + calendar; align SLA. |
| **Complexity** | M |

### CRO-09 — Contact fails closed on SMTP (Critical ops)
| Field | Detail |
|-------|--------|
| **Issue** | Misconfigured SMTP → 500; potential 100% lead loss. |
| **Evidence** | `README.md`; `api/contact/route.ts` |
| **Severity** | Critical |
| **Solution** | Health check; queue; mailto fallback messaging. |
| **Complexity** | M |

### CRO-10 — Package prefill invisible (Medium)
| Field | Detail |
|-------|--------|
| **Issue** | Prefills textarea only; no “You selected Business” chip; package not structured in API. |
| **Evidence** | `contact-form.tsx` |
| **Severity** | Medium |
| **Solution** | Summary chip + `packageId` field in POST. |
| **Complexity** | S |

### CRO-11 — No conversion instrumentation (High)
| Field | Detail |
|-------|--------|
| **Issue** | Cannot prioritize CRO. |
| **Evidence** | Only `<Analytics />` |
| **Severity** | High |
| **Solution** | `track()` / GA4 events for CTA, form start/submit, package click. |
| **Complexity** | S–M |

### CRO-12 — Cookie consent vs analytics (Medium)
| Field | Detail |
|-------|--------|
| **Issue** | Decline does not stop Analytics. |
| **Evidence** | `cookie-consent.tsx`; `layout.tsx` |
| **Severity** | Medium (trust/legal) |
| **Solution** | Gate analytics or update privacy model. |
| **Complexity** | M |

### CRO-13 — Mobile nav CTA asymmetry (Medium)
| Field | Detail |
|-------|--------|
| **Issue** | Mobile: only “Book a call”; desktop: Book + Start. |
| **Evidence** | `navigation.tsx` |
| **Severity** | Medium |
| **Solution** | Parity CTAs. |
| **Complexity** | S |

### CRO-14 — Guarantees / risk reversal absent (Medium)
| Field | Detail |
|-------|--------|
| **Issue** | Terms disclaim outcomes; marketing offers no discovery-sprint guarantee or fit call. |
| **Evidence** | Terms page; marketing CTAs |
| **Severity** | Medium |
| **Solution** | Free 15–30 min fit call; fixed discovery sprint offer. |
| **Complexity** | S (copy) + M (ops) |

---

## Trust scorecard

| Asset | Status |
|-------|--------|
| Case studies + demos | Strong |
| Honest founding metrics | Strong |
| Testimonials | Off / weak |
| Team visibility | Weak (component unused) |
| Pricing transparency | Strong on `/pricing`, conflicting with brand |
| Booking | Missing |
| Guarantees | None |

---

## Priority CRO sequence

1. P0: Hero CTA, case study CTA, SMTP reliability, events  
2. P1: Scheduling or honest labels, mid CTAs, services/about CTAs, real testimonials  
3. P2: Form shorten, package banner, positioning split, consent gating  
