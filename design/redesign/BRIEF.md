# Dimensity Labs website redesign: build brief

Build a premium, minimal, editorial, interactive multi-page static site for Dimensity Labs
(digital product and AI engineering studio). Work ONLY inside this folder
(`design/redesign/`). Plain HTML, CSS and classic deferred JavaScript. No frameworks, no build
step, no CDN scripts, no WebGL. The only external resource is a Google Fonts link.
Do not run git commits; the owner commits.

## Visual reference
`reference/hero-reference.png` (1280x720). Follow it closely for the home hero:
- Warm off-white page with faint grain. Top bar: bold wordmark "DIMENSITY" with light,
  wide-spaced "LABS", thin vertical divider; centred mono uppercase nav HOME (dot under the
  active item), SERVICES, WORK, ABOUT; right: outlined "CONTACT ↗" button.
- Left: mono label "STEP 01 / DIGITAL PRODUCT STUDIO" with tiny signal-bars icon and a thin
  rule that fades to a gradient. Headline in two weights: "Production Web, Mobile & AI —" light,
  "Without Agency Theater." heavy bold. Short grey paragraph. Solid near-black button
  "Start a Project ↗" and underlined text link "View Our Work". Thin vertical scale at the far
  left (01 top, tick marks, 04 bottom).
- Right: floating sculpture of three frosted translucent rounded cards, stacked and tilted in
  3D, soft violet-to-blue glow inside the front card, soft shadow below, a thin elliptical
  orbital line around it, small plus-shaped crosshairs, a boxed coordinates label (use Mumbai,
  19.0760° N 72.8777° E), and a vertical mono list WEB / MOBILE / AI / PRODUCT.
- Bottom strip: logo mark + "DIMENSITY LABS™", then metrics separated by thin lines:
  10+ founding clients, 0 agency layers, Founded 2025.
- Use the real logo `../logo/dimensity-mark.png` (black "D." mark), not the reference's icon.

## Tokens
Light (default): background #F7F6F2, text #111111, small secondary text #6B6B6B (the brief's
#777777 fails 4.5:1; use it only for large decorative text), border #DFDFDF, violet #9275FF and
blue #A5B9FF for glows/fills/large text only, link and small violet text #6A4FE0.
Dark: background #0F0E13, surface #17161D, text #F3F2EE, muted #A3A1AD, border #2A2833,
violet #A992FF, blue #8FA8FF.
Header button cycles System, Light, Dark and shows "Appearance: <mode>"; save in localStorage
key `dimensity-appearance` (try/catch); a tiny inline head script applies it before first paint.
Fonts: Inter Tight or Space Grotesk (headlines, 300 to 800), Inter (body), JetBrains Mono
(labels, nav, numbers). Large type, generous whitespace, thin technical dividers, selective
glassmorphism, minimal gradients. No mountains or landscapes, robots or stock photos.

## Pages (five, so nothing is cluttered)
Shared sticky compact header (one row on desktop; animated mobile menu) and shared footer.
Header: left DIMENSITY LABS™ with logo mark; centre Home, Services, Work, About with animated
active indicator; right outlined Contact, prominent "Start a Project" (to contact.html),
appearance toggle.
1. `index.html`: loader, hero, "What we build." cards, short "Tired of agency theater?" teaser
   (links to about), two featured work cards, closing CTA.
2. `services.html`: four detailed service cards, "Discover. Design. Deliver." horizontal
   timeline, "Our tech stack." grid, "Built with integrity." grid.
3. `work.html`: project showcase with tier filter.
4. `about.html`: philosophy, "India-based. Remote-first." with coverage visual, team.
5. `contact.html`: form and details.
Footer: logo, one-line description, Services, Work, About, Contact, Blog
(https://blog.dimensitylabs.dev), Careers (https://www.dimensitylabs.dev/careers), Privacy,
Terms, Security, Accessibility (https://www.dimensitylabs.dev/privacy, /terms, /security,
/accessibility), social links Twitter, GitHub, LinkedIn as `href="#"` with `data-todo`
(real URLs needed), "© 2026 Dimensity Labs. All rights reserved."

## Content (real only; never invent clients, outcomes, testimonials, statistics,
## certifications or international offices)
Hero: "Production web, mobile, and AI — without agency theater." Support: "Founders and
engineers ship real products with honest timelines and no middle layers. From industrial AI
systems to polished digital products." CTAs: Start a Project, View Our Work.

What we build. "Full-spectrum digital product work — from first wireframe to production.
Founders and leads on every project, no handoffs to a black box."
- 01 Web & Mobile Development: Native iOS, Android, and responsive web apps, from local
  hospitality websites to complete product platforms with clean architecture.
- 02 AI Integration & Automation: Production RAG systems, AI agents and intelligent automation
  with guardrails, citations, refusal behaviour and evaluations.
- 03 Design & UX Strategy: User research, prototypes and design systems connected to
  conversion, clarity and engineering.
- 04 Digital Transformation: Legacy modernisation, cloud migration, API architecture and
  platform modernisation.
Each card: its own small animated icon and visual detail, 3D tilt, hover state.

Tired of agency theater? Founders and engineering leads work directly on projects; no
unnecessary account-manager layers; no outsourcing or junior-only delivery; honest timelines
and transparent communication; production-focused AI and product engineering; quality over
artificial speed. Split editorial layout, oversized type, animated rule details.

Discover. Design. Deliver. 01 Discovery & Strategy (understand the business vision; research
users and market; define technical requirements; establish project scope and timelines).
02 Design & Development (wireframes and prototypes; visual system; plan the architecture;
build through iterative development). 03 Launch & Support (testing and QA; code reviews;
deployment; post-launch maintenance and support). Horizontal on desktop with a connecting
progress line that fills on scroll; vertical on phones.

India-based. Remote-first. India-based engineering studio; remote-first delivery; direct
founder and lead access; asynchronous written updates; client timezone overlap by agreement;
product and AI engagements across international markets. Visual: minimal interactive
dotted-globe or world-grid in SVG/CSS with ONE marked origin point labelled "India" and soft
animated arcs to unlabelled points; hover shows "Overlap by agreement". No office locations.

Our tech stack (text labels only, no logos). Frontend: React, Next.js, TypeScript. Backend:
Node.js. Database: PostgreSQL. Infrastructure: AWS. Deployment: Vercel. AI: OpenAI. Payments:
Stripe. Authentication: Auth.js. API: GraphQL. Styling: Tailwind CSS. Interactive grid with
pointer-following hover illumination and thin connecting lines; keyboard focus shows the same.

Built with integrity. Data protection; GDPR and CCPA compliance considerations; NDA-first
approach; intellectual property protection; transparent development; quality assurance;
testing and code review. Minimal grid, small animated technical icons, and one plain line:
"We do not claim certifications beyond the practices listed here."

Built by makers. For makers. Small engineering-focused team; direct involvement of founders and
leads; product engineering expertise; modern technology stack; AI integration capabilities;
transparent and iterative development. People as on the current site, no invented bios:
Suraj Phirke (Founder, product and strategy), James Lewis (Co-founder and CEO, business and
operations), Bhavesh Varma (Co-founder and CTO, engineering and architecture), Soham Sawant
(Developer, full-stack), Jhanvi Chitre (Project Manager). Portraits are placeholders
("[Team photo]").

Work (real projects only; no screenshots exist, so use a refined placeholder panel labelled
"[Screenshot]" with a subtle animated gradient):
- MEND-X, Industrial Intelligence Platform. Reference build. Industrial AI and RAG, 2026.
  FastAPI, Python, RAG, PostgreSQL. Edge-to-cloud industrial diagnostics and deterministic RAG
  with fault triage, lockout/tagout protocols and OEM manual citations.
- Hugs and Mugs Cafe. Live client. Hospitality web app, 2025. React, Vite, Tailwind CSS.
  Marketing website and digital ordering system for an artisan cafe.
- Dhimahi Banquet Hall. Live client. Hospitality web app, 2025. React, Vite, Tailwind CSS,
  Framer Motion. Booking and event enquiry platform for a banquet venue in Virar West, Mumbai.
- Chronos Workflow. Reference build. SaaS productivity suite, 2026. Next.js, React, MongoDB,
  Zustand. Kanban sprints, real-time chat and collaborative docs for startups.
- Aperio. Reference build. Traceability system, 2026. Next.js, React, TypeScript, Tailwind CSS.
  Recycled-materials and lifecycle traceability for ESG compliance.
- ProcureAI. Internal R&D. AI SaaS, 2026. Next.js, FastAPI, Python, WebSockets. Multi-agent
  procurement for vendor research, compliance checks and purchase-order coordination.
Each card: image area, name, industry, services, tier label, short description, a "View Case
Study" interaction (an expanding in-card panel; no outcome claims). Image reveal on scroll,
subtle zoom on hover, filter by tier.

Contact. "Ready to ship something real?" "Tell us the product, the constraint, and the
deadline. We'll give you an honest fit check — and a clear next step if we're the right
studio." Fields: name, email, company, project type (select: Web and mobile, AI integration,
Design and UX, Digital transformation, Not sure yet), project description, submit. Real inline
validation, elegant success state, and a visible note that this demo form sends nothing yet.
Show business@dimensitylabs.dev and +91 9137117451.

## Motion (lively but light; respect prefers-reduced-motion)
Native smooth anchor scrolling plus an eased scroll helper (no scroll hijacking). Text reveal on
enter (content visible without JS). Magnetic CTA buttons. Custom cursor (dot plus ring that grows
over interactive elements) ONLY for fine pointers with hover, never on touch, never hiding the
system cursor over form fields. 3D tilt on service cards. Hero sculpture built from CSS 3D
transforms, backdrop-filter, gradients and an SVG orbital ellipse: gentle float, very slow
rotation, eased pointer parallax (requestAnimationFrame, passive listeners), soft animated
light. Scroll-triggered counters (final numbers already in HTML). Interactive horizontal
timeline. Page transitions (CSS `@view-transition { navigation: auto; }` plus a short fade
fallback). Image reveal in the showcase. Animated accordion (aria-expanded, height animation)
for "How we work" or project details. Nav hover transitions, animated active indicator, subtle
parallax on a few decorative elements. Loading animation with the Dimensity logo (about 1 s,
once per session via sessionStorage, skippable, never blocking content). Do not recreate paid
third-party templates (the Framer Marketplace items cannot be used here); build equivalents
natively and keep one cohesive system.

## Code and quality
Readable, formatted code: no minified blocks, no line over 110 characters, short comments.
CSS in `assets/css/` (tokens.css, base.css, layout.css, components.css, pages.css). JS in
`assets/js/` as small files (theme.js, nav.js, motion.js, cursor.js, sculpture.js, counters.js,
accordion.js, forms.js, work.js, main.js), classic scripts with `defer`, so it also works from
file://. Semantic HTML, one h1 per page, landmarks, skip link, aria-current on the active link,
labelled form fields, visible 2px focus ring, targets at least 44px, body-text contrast at
least 4.5:1 in both themes, no layout shift, lazy loading, per-page title, meta description,
Open Graph and Twitter tags (reference /assets/og-image.png; note in the README that it still
needs creating). Responsive 375px to 1600px, no horizontal scroll. Lightweight.

## When done
Run `node --check` on every JS file. Run a throwaway script (outside this folder) confirming
every internal href and src in all five HTML files resolves and every page loads the shared CSS
and JS. Write `README.md` (what each file does, how to open it, and the placeholders: social
URLs, og-image, team photos, project screenshots, form endpoint). Report what you verified and
what you could not.
