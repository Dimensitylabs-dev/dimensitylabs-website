# Dimensity Labs — US Market Launch Audit

**Audit Date:** May 2026
**Site:** https://dimensitylabs.dev
**Framework:** Next.js 16.2 (Turbopack) on Vercel
**Overall Market-Readiness Score: 5.5 / 10**

The site has strong visual design, solid technical foundations, and a clear brand voice. However, **multiple critical gaps** in legal compliance, credibility, content completeness, and conversion infrastructure must be addressed before a US market launch.

---

## 1. Executive Summary

### Strengths
- **Professional design** with consistent dark-mode aesthetic, high-quality typography (Instrument Serif + Sans), and polished animations
- **Strong SEO foundation:** sitemap, robots.txt, structured data (JSON-LD), OpenGraph/Twitter meta, canonical URLs all present
- **Clean architecture:** Next.js App Router, static generation, Vercel Analytics, server-side API routes
- **Security & legal pages** exist (Privacy, Terms, Security) — a good starting framework
- **Contact form** functional with Nodemailer backend
- **Honest brand voice** — differentiating and authentic for the US agency market

### Critical Blockers (Must Fix Before Launch)
1. Placeholder content live on production (team names, phone number, address)
2. No cookie consent banner — violates CCPA and GDPR
3. Missing OG image (`/og-image.png` referenced but doesn't exist)
4. Privacy policy missing explicit CCPA provisions
5. Fabricated/inflated metrics on landing page ("40+ AI projects", "500k+ users impacted", "100+ Integrations")
6. Testimonials use "Name Withheld" with vague companies — zero credibility for US buyers
7. No rate limiting or CSRF protection on contact API
8. CTA buttons ("Start a project", "Book a call") don't link anywhere

---

## 2. Critical Issues

### 2.1 Placeholder & Fake Content (SEVERITY: CRITICAL)

| Issue | Location | Impact |
|-------|----------|--------|
| Team names are `[Founder 1 Name]`, `[Senior Engineer Name]`, etc. | `team-section.tsx` lines 7–47 | Destroys all credibility. US clients will immediately bounce. |
| Phone number is `+1 (415) 555-1234` (fictitious 555 number) | `contact-info.tsx` line 29 | Recognized as fake by any US-based prospect. |
| Address is `123 Innovation Street, San Francisco, CA 94105` | `contact-info.tsx` lines 47–49 | Fictitious address. If caught, damages trust irreparably. |
| Metrics "40+ AI projects", "500k+ users impacted" contradict "founded 2025, 10+ clients" | `features-section.tsx` lines 16–23 | Inconsistent claims — a US buyer doing due diligence will flag this. |
| "100+ Integrations" stat in integrations section | `integrations-section.tsx` line 213 | Only 12 integrations listed. Inflated claim. |
| Case studies page shows "Coming Soon" with NDA placeholders | `case-studies.tsx` lines 6–61 | Essentially an empty portfolio page. |

### 2.2 Legal & Compliance Gaps (SEVERITY: CRITICAL)

- **No cookie consent banner/mechanism.** Vercel Analytics collects data. CCPA requires opt-out rights for California residents. GDPR requires prior consent for EU visitors. There is no consent UI anywhere.
- **Privacy Policy lacks CCPA-specific language.** No mention of "Do Not Sell My Personal Information" rights, no disclosure of data categories collected, no mention of California consumer rights under CCPA §1798.100–1798.199.
- **Terms of Service §10 — Governing Law is vague.** Says "applicable laws" without specifying jurisdiction. US contracts must specify a state (e.g., "State of Delaware" or "State of California").
- **No business entity disclosure.** Terms and Privacy reference "Dimensity Labs" but never identify the legal entity type (LLC, Inc., etc.), registration state, or registered agent. US clients and enterprise legal teams require this.
- **Contact email discrepancy.** Privacy policy references `legal@dimensitylabs.com` (`.com`), but the site domain is `dimensitylabs.dev`. Security page references `security@dimensitylabs.com`. These may not exist.

### 2.3 Security Vulnerabilities (SEVERITY: HIGH)

- **Contact API has no rate limiting.** The `/api/contact` endpoint can be hammered with POST requests, leading to email spam/abuse and potential Gmail account suspension.
- **Contact API has no CSRF protection.** Any external site can POST to the endpoint.
- **HTML injection in email body.** `message.replace(/\n/g, '<br />')` renders raw user input as HTML. An attacker can inject `<script>` tags or phishing links into the email body. Must sanitize input.
- **`ignoreBuildErrors: true` in next.config.mjs.** TypeScript errors are silently swallowed. This masks potential type-safety issues in production code.
- **No Content-Security-Policy headers configured.** The security page claims CSP is implemented, but no CSP headers are set in `next.config.mjs` or middleware.
- **No security headers (X-Frame-Options, X-Content-Type-Options, Referrer-Policy, Permissions-Policy)** are configured.

### 2.4 Missing Assets (SEVERITY: HIGH)

- **`/og-image.png`** — Referenced in layout.tsx OpenGraph metadata but does not exist in `/public/`. Social shares will show a broken image.
- **No `favicon-32x32.png` or `favicon-16x16.png`** — Only `favicon.ico` present. Modern browsers prefer PNG favicons.
- **Footer image** loaded from external Vercel blob storage — should be self-hosted for reliability and performance.

---

## 3. DO's — Actionable Improvements

### Content & Credibility
- **DO replace all placeholder names** with real team member names, photos, and LinkedIn profiles. US enterprise buyers research people before engaging agencies.
- **DO use a real business phone number** or remove the phone field entirely. A Google Voice number is acceptable for startups.
- **DO use a real address** or a registered agent address, or use "Remote-first, based in [City/State]" language instead of a fake street address.
- **DO reconcile all metrics.** If you're founded in 2025 with 10 clients, you cannot claim 40+ AI projects and 500k+ users impacted. Use honest numbers — your brand voice already emphasizes honesty.
- **DO add real testimonials** with named individuals, companies, headshots, and LinkedIn links. Even 2-3 real testimonials outweigh dozens of anonymous ones.
- **DO either populate the case studies page** with real content or remove it from navigation until ready. A "Coming Soon" portfolio page actively hurts credibility.
- **DO create and upload the OG image** (`/public/og-image.png`, 1200x630px) for proper social sharing.

### Legal & Compliance
- **DO add a cookie consent banner.** Use a library like `cookie-consent-banner` or build a simple one. Must support opt-out for CCPA and opt-in for GDPR.
- **DO add CCPA-specific provisions** to the Privacy Policy: categories of personal information collected, right to know, right to delete, right to opt-out of sale, non-discrimination clause.
- **DO specify governing law jurisdiction** in Terms of Service (e.g., "State of Delaware").
- **DO add your legal entity name and type** (e.g., "Dimensity Labs LLC, a Delaware limited liability company").
- **DO verify all contact emails** (`legal@dimensitylabs.com`, `security@dimensitylabs.com`, `business@dimensitylabs.dev`, `careers@dimensitylabs.dev`) are actually configured and receiving mail.
- **DO add an Accessibility Statement** page — required for ADA compliance signaling in the US market.

### Security
- **DO add rate limiting** to the contact API. Use a simple in-memory or Redis-based solution (e.g., `@upstash/ratelimit`).
- **DO sanitize HTML in the email template.** Escape user input before inserting into the `html` property of the email. Use a library like `sanitize-html` or escape `<`, `>`, `&`, `"` characters.
- **DO add security headers** via `next.config.mjs`:
  ```js
  headers: async () => [{
    source: '/(.*)',
    headers: [
      { key: 'X-Frame-Options', value: 'DENY' },
      { key: 'X-Content-Type-Options', value: 'nosniff' },
      { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
      { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
    ],
  }],
  ```
- **DO remove `ignoreBuildErrors: true`** and fix any TypeScript errors properly.
- **DO add email validation on the server side** (not just client side) in the contact API route.

### SEO & Performance
- **DO add `alt` text to all images.** Several images use `alt=""` or `aria-hidden="true"` — acceptable for decorative images, but the footer banner image (`Bioluminescent landscape`) should have a meaningful alt if it's content-relevant.
- **DO self-host critical images** instead of loading from `hebbkx1anhila5yf.public.blob.vercel-storage.com`. External dependencies add latency and single points of failure.
- **DO add `loading="lazy"`** to below-the-fold images (footer banner, section images).
- **DO add a `manifest.json`** for PWA capability and better mobile install experience.
- **DO use Next.js `<Image>` component** instead of raw `<img>` tags throughout the site. Currently, `footer-section.tsx`, `hero-section.tsx`, `features-section.tsx`, `how-it-works-section.tsx`, `developers-section.tsx`, `infrastructure-section.tsx`, and `integrations-section.tsx` all use raw `<img>` tags, missing out on automatic image optimization, lazy loading, and responsive sizing.

### UX & Conversion
- **DO link all CTA buttons** to actual destinations. "Start a project" and "Book a call" buttons in the navigation and CTA section are not wired to any URL or action.
- **DO add a Calendly/Cal.com integration** for "Book a call" — US clients expect self-service scheduling.
- **DO add a pricing page or pricing guidance.** US buyers want to qualify budget fit before reaching out. Even "Projects start at $X" gives useful signal.
- **DO add Google Analytics or Plausible** in addition to Vercel Analytics for deeper funnel tracking.
- **DO add form submission confirmation email** to the sender (auto-reply) — standard practice for US agencies.
- **DO fix the mobile menu "Book a call" button** — it calls `setIsMobileMenuOpen(false)` but doesn't navigate anywhere.

### Accessibility (WCAG 2.1)
- **DO ensure all interactive elements have visible focus states.** Buttons and links lack `:focus-visible` ring styling.
- **DO add `aria-label` to the testimonial navigation buttons** (prev/next arrows currently have no accessible label).
- **DO ensure sufficient color contrast.** `text-muted-foreground` at `oklch(0.55 0.015 90)` on `oklch(0.06 0.008 260)` background may not meet WCAG AA 4.5:1 contrast ratio.
- **DO add skip-to-content link** at the top of the page for keyboard navigation.
- **DO ensure the mobile menu is keyboard-accessible** and traps focus when open.

---

## 4. DON'Ts — Risks & Practices to Avoid

### Content & Credibility
- **DON'T launch with placeholder team names.** "[Founder 1 Name]" on a live site is an immediate disqualifier for any US enterprise buyer.
- **DON'T use the 555 phone number.** It's universally recognized as fake in the US.
- **DON'T fabricate metrics.** "40+ AI projects" and "500k+ users impacted" for a company founded in 2025 with 10 clients is mathematically implausible. US buyers do math.
- **DON'T use anonymous testimonials** with generic company descriptors ("Stealth Startup", "Growth-Stage Company"). They read as fabricated.
- **DON'T keep the case studies page as "Coming Soon."** Either populate it or remove the nav link. An empty portfolio is worse than no portfolio.
- **DON'T use French comments in code** (`// Titre colonne gauche`, `// Image cerisier`). While not user-facing, it signals non-US origin to anyone inspecting source, which can undermine the "San Francisco" positioning.

### Legal & Compliance
- **DON'T launch without a cookie consent mechanism.** CCPA fines start at $2,500 per violation, $7,500 for intentional violations. GDPR fines can reach €20M or 4% of annual revenue.
- **DON'T claim HIPAA compliance readiness** ("Built for GDPR, CCPA, HIPAA" in `security-section.tsx`) unless you've actually implemented HIPAA safeguards. HIPAA compliance requires BAAs, specific technical controls, and documentation. Claiming it without backing creates legal liability.
- **DON'T use "GDPR-aware" and "CCPA-aware"** as certifications — these aren't real certifications. Either be compliant or don't claim it.
- **DON'T leave the governing law clause vague.** "Applicable laws" is unenforceable. US contracts require specific state jurisdiction.
- **DON'T reference email domains you don't own** (`.com` vs `.dev`).

### Technical
- **DON'T keep `ignoreBuildErrors: true`** in production. It masks real issues.
- **DON'T render unsanitized user input as HTML** in emails. This is an XSS/injection vector.
- **DON'T rely solely on client-side form validation.** The server-side validation in the contact route only checks for presence, not format (email regex, message length limits, etc.).
- **DON'T use raw `<img>` tags** in a Next.js project. Use the `<Image>` component for automatic optimization.
- **DON'T host critical assets on external blob storage** without a fallback. If `hebbkx1anhila5yf.public.blob.vercel-storage.com` goes down, your hero video, section images, and footer banner all break.
- **DON'T leave dead links** (`"View all integrations"` links to `#`).

### Brand & Positioning
- **DON'T position as San Francisco-based** if you aren't. US clients will verify. Use "remote-first" or your actual location.
- **DON'T overclaim on infrastructure** ("8 nodes in North America", "6 nodes in Europe"). These are misleading if you're building on Vercel/AWS — the infrastructure isn't yours to claim.
- **DON'T use the ™ symbol** on "Dimensity Labs™" without having actually filed for a US trademark. Unauthorized ™ usage, while not illegal, can complicate future trademark applications.

---

## 5. Recommendations by Priority

### Immediate (Before Launch — Week 1)
1. Replace ALL placeholder content (team names, phone, address) with real data
2. Remove or correct fabricated metrics (40+ AI projects, 500k+ users, 100+ integrations)
3. Add cookie consent banner (CCPA/GDPR)
4. Create and upload `/public/og-image.png`
5. Wire CTA buttons ("Start a project", "Book a call") to `/contact` page
6. Add rate limiting and input sanitization to `/api/contact`
7. Add security headers via `next.config.mjs`
8. Remove `ignoreBuildErrors: true`
9. Specify governing law state in Terms of Service
10. Verify all listed email addresses are functional

### Short-term (Weeks 2–4)
1. Add real testimonials with named people and companies
2. Integrate Calendly/Cal.com for "Book a call" scheduling
3. Add CCPA-specific provisions to Privacy Policy
4. Add legal entity disclosure (LLC name, registration state)
5. Add Accessibility Statement page
6. Migrate images from external blob storage to `/public/` or Vercel's own CDN
7. Replace all `<img>` tags with Next.js `<Image>` components
8. Add auto-reply confirmation email for contact form submissions
9. Add focus states and skip-to-content link for WCAG compliance
10. Remove or populate the case studies page

### Long-term (Months 2–3)
1. Add real case studies with metrics and client logos
2. Add a pricing/engagement models page
3. Add a blog for SEO content marketing (link exists but points to separate subdomain)
4. Integrate Google Analytics or Plausible for funnel analytics
5. Add PWA manifest
6. Consider US trademark filing for "Dimensity Labs"
7. Get a real US business address (virtual office or registered agent)
8. Run Lighthouse audit and address any remaining performance/accessibility scores
9. Consider adding a chatbot for lead qualification
10. Add structured data for `LocalBusiness` or `ProfessionalService` schema

---

## 6. Next Steps for Launch

1. **Fix critical blockers** (Section 2) — no launch until these are resolved
2. **Complete Immediate priority items** (Section 5.1)
3. **Run a full Lighthouse audit** and verify scores ≥90 for Performance, Accessibility, SEO, and Best Practices
4. **Test on all major browsers** (Chrome, Firefox, Safari, Edge) and devices (iOS Safari, Android Chrome)
5. **Have a US-based person review all copy** for cultural appropriateness and natural American English
6. **Engage a US attorney** for a brief legal review of Terms, Privacy Policy, and business entity setup
7. **Set up proper analytics** before launch to capture baseline metrics
8. **Prepare a soft launch** to a small audience before public announcement to catch issues early

---

*This audit is based on static code analysis of the full repository. A live-site audit with Lighthouse, aXe, and browser testing is recommended as a follow-up.*
