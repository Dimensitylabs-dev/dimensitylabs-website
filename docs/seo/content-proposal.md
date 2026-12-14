# Content proposal (draft for owner review)

Status: PROPOSAL ONLY. Nothing here is published or applied to source files. Everything below is traced to the repo (file cited) or listed as an open question. Rules applied: CLAUDE.md, `.claude/rules/content-truth.md`, `.claude/skills/answer-content/SKILL.md`.

Sources read: `content/about.ts`, `content/work.ts`, `content/services.ts`, `content/testimonials.ts`, `lib/projects-data.ts`, `app/about|services|projects/page.tsx`, `app/services/{web-development,ai-integration}/page.tsx`, `app/industries/{industrial-ai,hospitality}/page.tsx`.

No rankings are promised. "Realistic" means a plausible match for a new domain with little authority; it is not a forecast. Measure with Search Console impressions/clicks per query and page, plus the indexed-page count, over 8-12+ weeks.

---

## 1. Target queries

"Realistic" = low competition, specific, or we are the only source (brand). "Long-shot" = broad, dominated by established sites; do not expect movement soon.

### Brand
| # | Query | Realism | Target page |
|---|---|---|---|
| 1 | Dimensity Labs | Realistic (distinctive name; note MediaTek "Dimensity" chips share the word, so keep the full name everywhere) | `/` (home), supported by `/about` |
| 2 | Dimensity Labs founders / who founded Dimensity Labs | Realistic | `/about` |
| 3 | Dimensity Labs MEND-X | Realistic | `/projects/mend-x` |
| 4 | what is Dimensity Labs | Realistic | `/about` |

### Service
| # | Query | Realism | Target page |
|---|---|---|---|
| 5 | RAG with citations for technical manuals | Realistic as a niche topic (best served by a blog article, section 4) | `/services/ai-integration`, then blog |
| 6 | how to stop an LLM hallucinating in a RAG system / similarity threshold gate | Realistic (specific, first-hand material exists) | blog article 1, linking `/projects/mend-x` |
| 7 | AI integration studio for production RAG and agents | Long-shot | `/services/ai-integration` |
| 8 | Next.js web development studio | Long-shot | `/services/web-development` |
| 9 | web and mobile app development, AI integration and UX studio | Long-shot | `/services` |

### Industry
| # | Query | Realism | Target page |
|---|---|---|---|
| 10 | RAG for industrial maintenance manuals / OEM manual search | Realistic | `/industries/industrial-ai` |
| 11 | lockout/tagout AI assistant citations | Realistic (niche) | `/projects/mend-x`, blog |
| 12 | recycled materials traceability ESG software | Long-shot to realistic (niche, but Aperio is a reference build, not a product) | `/projects/aperio` |
| 13 | website for a café with local SEO and visual menu | Long-shot (generic) | `/industries/hospitality` |
| 14 | banquet hall website with booking enquiries | Realistic (niche) | `/projects/dhimahi-banquet` and `/industries/hospitality` |

### India / Mumbai
Honest basis: `content/about.ts` FACTS says "India-based engineering studio ... with Mumbai as home" and "Remote-first". No street address exists in the repo; do not add one. One targeting approach only: mention Mumbai/India naturally on existing pages. No per-city or per-suburb pages.

| # | Query | Realism | Target page |
|---|---|---|---|
| 15 | software development company Mumbai | Long-shot (crowded) | `/about` (home stated honestly), `/contact` |
| 16 | AI integration company India | Long-shot | `/services/ai-integration` |
| 17 | web development company India for international clients | Long-shot | `/services/web-development` |
| 18 | website for banquet hall Virar / Mumbai | Realistic only because Dhimahi is a real Virar West project in `content/work.ts`; ownership/live status must be confirmed first | `/projects/dhimahi-banquet` |
| 19 | remote-first engineering studio India async updates | Realistic (distinctive, from FACTS) | `/about` |

---

## 2. Page strengthening briefs

Drafts below are proposals. "Missing facts" are blockers, not placeholders to guess.

### 2.1 About (`app/about/page.tsx`, `content/about.ts`)

Add a plain first paragraph under a visible heading "What is Dimensity Labs?". Visual design stays untouched; only text content added.

Direct-answer draft (about 50 words):
> Dimensity Labs is a digital product and AI integration studio. We build web and mobile products, integrate AI such as retrieval-augmented generation (RAG) with citations and guardrails, and do design and UX. Our team is based in India with Mumbai as home, works remote-first, and serves clients in India and internationally.

Sources: CLAUDE.md brand facts; `content/about.ts` FACTS; `content/services.ts`.

Founders block (exactly as `content/about.ts` PEOPLE):
- Suraj Phirke, Founder & CTO. "Experienced in product strategy, architecture decisions, and what actually matters to users."
- James Lewis, Co-founder & CEO. "Drives business growth and client relationships. Ensures every engagement delivers real value and long-term partnership."
- Deep Godhani, CFO. "Looks after the finances behind every project: budgets, pricing, contracts and invoicing, so clients know where they stand and the numbers stay honest."

Note: `PEOPLE` is currently not rendered as text on the About page (the team roll uses `TEAM`, where leads have no bio in the markup I reviewed). Confirm the TeamRoll renders bios in server HTML; if not, the founders text should be added as visible, server-rendered copy.

FAQs from repo (cite file):
- Who does the work? "Founders and engineering leads work directly on projects." (`PHILOSOPHY`)
- Where are you based? "India-based ... Mumbai as home." (`FACTS`)
- Do you work with international clients? "Product and AI engagements across international markets." (`FACTS`)
- How do you handle timezones? "Client timezone overlap by agreement." (`FACTS`)
- Who owns the IP? "full intellectual property ownership" (`CONVICTIONS`, Our Thesis) and "clear IP ownership" (Rajvi Joshi quote in `TEAM_VOICES`; the former is the safer citation).

Missing facts: founding year (see claim list: current meta description says "Founded in 2025", not in `content/about.ts`); legal entity name and registration; team size claim; client count; what the founders have built before (no bios beyond one line).

### 2.2 Services (`app/services/page.tsx`, `content/services.ts`)

Direct-answer draft:
> Dimensity Labs offers four services: web and mobile development, AI integration and automation, design and UX strategy, and digital transformation. Work runs in three stages, Discovery and Strategy, Design and Development, then Launch and Support, with founders and engineering leads involved throughout.

Sources: `SERVICES`, `PROCESS`, `PHILOSOPHY`.

FAQs from repo:
- What services do you offer? Four titles in `SERVICES`.
- What is your process? `PROCESS` three stages with points.
- What do you build with? `STACK` (React, Next.js, TypeScript, Node.js, PostgreSQL, AWS, Vercel, OpenAI, Stripe, Auth.js, GraphQL, Tailwind CSS), "technologies we currently build with".
- How do you protect data and ideas? `INTEGRITY`: data protection, GDPR and CCPA compliance "considerations", NDA-first approach, IP protection, QA, testing and code review. Keep the wording "considerations"; do not claim compliance.

Missing facts: link each of the four services to a detail page (only web-development and ai-integration exist; no pages for design/UX or digital transformation, and no example work for the latter); whether native iOS/Android work has any shipped example (no mobile project in `content/work.ts`; MEND-X mentions an Expo React Native scanner in `lib/projects-data.ts` only); whether the stack list is accurate (projects also use MongoDB, FastAPI, Python, Groq, Ollama, Redis, which are not in `STACK`; AWS/GraphQL/Stripe/OpenAI do not appear in any project).

### 2.3 Web development (`app/services/web-development/page.tsx`)

Direct-answer draft:
> Dimensity Labs builds web products you can run: marketing sites with SEO structure, booking and ordering flows, and full-stack platforms on Next.js and React. Founders and engineering leads work directly on each project, and handoff documentation is part of delivery.

Sources: page `summary`, `deliverables`; `PHILOSOPHY`.

FAQs from repo:
- How long does it take? Page `timeline`: "Brochure / local business sites: days to a few weeks. Custom product platforms: typically 2-6 months after discovery."  (needs owner confirmation, see section 5)
- What is delivered? The six `deliverables`.
- Examples? Hugs and Mugs, Dhimahi Banquet Hall (listed as live client), Chronos Workflow (reference build).

Missing facts: pricing (the `/pricing` page exists; confirm what it says and link to it); real measured results for any project; the live status of the hospitality sites (see section 3).

### 2.4 AI integration (`app/services/ai-integration/page.tsx`)

Direct-answer draft:
> Dimensity Labs integrates AI into real workflows: retrieval-augmented generation (RAG) with source citations, multi-agent systems where they are needed, and evaluation and human-approval steps. Our systems are designed to refuse to answer when evidence is weak. Examples are our MEND-X and Aperio reference builds and ProcureAI internal R&D.

Sources: page `summary`, `deliverables`; `content/work.ts`; `CONVICTIONS` (Our Craft: "verifiable citations, systematic evaluations, and strict operational guardrails").

FAQs from repo:
- What does a gate/refusal mean? Page `outcome`; MEND-X `solution` in `lib/projects-data.ts` ("strict >=0.75 cosine similarity evidence validator that aborts low-confidence queries"). Cite as a design of the reference build, not a client result.
- How long? Page `timeline`: "Focused pilots and sprints: weeks. Full production systems with ops integration: typically 2-6 months after discovery."
- Do you build agents? Page deliverable "Multi-agent orchestration where it earns its keep"; ProcureAI.

Missing facts: any client AI deployment (none claimed in repo; all AI work is reference build or R&D, which the page already labels correctly); which LLM providers are used in client work (project tags list Groq/Ollama; STACK lists OpenAI); the evaluation method actually used (no eval numbers or datasets in repo).

### 2.5 Industrial AI (`app/industries/industrial-ai/page.tsx`)

Direct-answer draft:
> Industrial AI at Dimensity Labs means retrieval systems for manufacturing and procurement teams that cite their sources, enforce latency and compliance constraints, and decline to answer when evidence is weak. Our examples are MEND-X (reference build), ProcureAI (internal R&D) and Aperio (reference build). None is a client engagement.

Sources: page content; `content/work.ts` tier labels.

FAQs from repo: the four `challenges` on the page rephrased as questions (technicians lose time in OEM manuals; procurement cycles; ESG chain-of-custody; generic LLM demos hallucinating). Answers must point to what each reference build does, not to claimed outcomes.

Missing facts: any plant, factory or manufacturer that has actually used any of these; whether MEND-X was run in a pilot (projects-data says "Hackathon & Pilot Sprint", unclear); source for the "$250,000 per hour" downtime figure and "45+ minutes" (see section 3).

### 2.6 Hospitality (`app/industries/hospitality/page.tsx`)

Direct-answer draft:
> Dimensity Labs builds web products for cafés, venues and hospitality businesses: visual menus, galleries, booking and event enquiries, and structured local business data. Our examples are Hugs and Mugs, a café in Navi Mumbai, and Dhimahi Banquet Hall in Virar West, Mumbai.

Sources: page content; `content/work.ts` (Dhimahi: "Virar West, Mumbai"); `lib/projects-data.ts` (Hugs and Mugs: "Navi Mumbai").

FAQs from repo:
- What can a hospitality site include? menus, galleries, booking enquiries, packages, catering options, guest-capacity selection (up to 500 per `lib/projects-data.ts`; confirm).
- What stack? React, Vite, Tailwind CSS, Framer Motion (`content/work.ts` chips).
- How long? Web page timeline for local business sites (days to a few weeks); project durations in `lib/projects-data.ts` say 2 and 3 months, which conflicts. Needs reconciliation.

Missing facts: owner confirmation that both are paying clients (both live URLs are on demo hosts: `cafe-demo.dimensitylabs.dev`, `dhimahi-banquet-demo.vercel.app`); permission to name them; whether the sites run on the clients' own domains; any measured outcome.

### 2.7 Projects index (`app/projects/page.tsx`)

Direct-answer draft:
> Dimensity Labs' work page lists three kinds of project, each labelled: live client projects, reference builds made to show capability, and internal R&D. Live client work includes a hospitality web app, a venue booking site and a tournament platform.

(Already in the page intro; add a one-line count only after the owner confirms the classifications.)

FAQs: "What is a reference build?" Answer from `content/work.ts` label: "Built to demonstrate capability. Not a client engagement." "What is internal R&D?" "Internal research and development. Not a client engagement."

Missing facts: the real classification of each project (section 3); page meta description says "mobile platforms, and serverless workflows" but no mobile or serverless project exists in `content/work.ts`; this should be reworded.

### 2.8 Per-project briefs

Each project exists in two files: `content/work.ts` (short, shows tier) and `lib/projects-data.ts` (long, with metrics). Slug mismatches to resolve before any linking: work.ts ids `dhimahi`, `procureai`, `chronos` vs projects-data slugs `dhimahi-banquet`, `procure-ai`, `chronos-workflow`. Up 'n Roll exists only in `work.ts`; there is no `projects-data.ts` entry or detail page for it.

Keep only the safe core on each detail page: what it is, stack, what we built, plus the owner-confirmed outcome.

**MEND-X** (reference build). Direct answer: "MEND-X is a Dimensity Labs reference build: an industrial diagnostics platform that uses retrieval-augmented generation over OEM manuals, with a similarity-threshold gate so low-confidence queries are refused, and page-level citations." Repo-backed FAQs: What is it, which stack (FastAPI, Python, RAG, PostgreSQL, pgvector, ChromaDB, FastEmbed, Next.js 16, Expo React Native, Redis, Docker, Ollama, Groq), what is the three-tier architecture (NORD edge, FORGE mid, APEX enterprise), how does the gate work (>=0.75 cosine similarity), how is PDF ingestion done (PyMuPDF + pdfplumber dual pass). All from `lib/projects-data.ts`. Missing: measured latency evidence, evaluation data, who "VCET HackC++thon 2026" refers to and what placing (if any) occurred.

**Hugs and Mugs** (tagged live client). Direct answer: "A marketing and ordering website for an artisan café, built with React, Vite and Tailwind CSS, with visual menus and structured local business data." FAQs: stack; location (Navi Mumbai, projects-data); what the site includes (menu, location, dine-in/drive-through). Missing: client permission, live domain, any real rating/review data, whether ordering is actually functional or a menu.

**Dhimahi Banquet Hall** (tagged live client). Direct answer: "A venue showcase and enquiry site for a banquet hall in Virar West, Mumbai, built with React, Vite, Tailwind CSS and Framer Motion." FAQs: stack; what it includes (gallery, packages, catering options, enquiry). Missing: client permission, live domain, the +40% lead figure, 500+ events, 4.2 rating, "operating since 2009" (a venue fact, not ours; needs source).

**Up 'n Roll** (tagged live client, live at upnroll.in per `content/work.ts`). Direct answer: "A tournament platform for a no-gi grappling series: athlete registration with division and weight-class selection, live brackets, rankings and event listings, with payments confirmed by event admins." Strongest candidate for a real case study because it has a real domain. Missing: add a detail page/data; client permission; stack (chips list features, not technologies); outcomes.

**Chronos Workflow** (reference build). Direct answer: "A Dimensity Labs reference build of a startup workspace combining Kanban sprints, real-time chat and collaborative docs, on Next.js, React and MongoDB." FAQs: stack and features from `lib/projects-data.ts` (TipTap, NextAuth.js, SWR, Zustand, 10 languages, n8n webhooks). Missing: verify "10 languages", "25+ templates", "under 100ms"; duration "6mo" vs hackathon framing; whether it is open source (client field says "Coherence Hackathon & Open Source"; no `githubUrl` given).

**Aperio** (reference build). Direct answer: "A reference build for traceability of recycled materials and lifecycle (for example batteries), with ESG and carbon calculations, on Next.js, React, TypeScript and MongoDB." Missing: the client field says "Environmental Compliance Partners" and results claim "-30% audit overhead", which contradicts the reference build label; remove or confirm.

**ProcureAI** (internal R&D). Direct answer: "ProcureAI is Dimensity Labs internal R&D: a multi-agent procurement system for vendor research, compliance checks and purchase-order coordination, using Next.js, FastAPI, Python and WebSockets." Missing: the live URL is a generic Vercel landing page ("brutalist-ai-saas-landing-page-steel"), so confirm it should be linked; the "85%", "90%", "100%" figures; "Enterprise Pilot" in client field.

---

## 3. Case study template and project status review

### Template (use per project; no field is filled unless sourced)

```
H1: [Project name]: [what it is, plain words]
Status label (visible, first line): Live client | Reference build | Internal R&D
Direct answer (40-60 words): what the project is and who it is for.
Problem: [from repo or owner; one or two sentences]
What we built: [features actually in the product]
Stack: [only technologies in the repo's tags/chips, verified against the code]
Decisions and trade-offs: [first-hand, owner or engineer to supply]
Outcome: OWNER TO CONFIRM (metric, source, date, and permission to publish)
Client: [name only with written permission] | n/a for reference builds
Author and date: [named person from About page], published and updated dates
```

### Status review: reference build/demo vs claimed client

| Project | Tier in `work.ts` | Tier in `projects-data.ts` | Concern |
|---|---|---|---|
| MEND-X | Reference build | reference-build | Consistent. Hackathon context in client field. |
| Hugs & Mugs | Live client | live-client | Live URL is `cafe-demo.dimensitylabs.dev`; "demo" host name conflicts with "live client". Confirm. |
| Dhimahi Banquet Hall | Live client | live-client | Live URL is a `-demo.vercel.app` host. Confirm. |
| Up 'n Roll | Live client | none | Live at upnroll.in; strongest evidence. No detail page. |
| Chronos Workflow | Reference build | reference-build | Consistent. |
| Aperio | Reference build | reference-build | Client name "Environmental Compliance Partners" conflicts. |
| ProcureAI | Internal R&D | internal-rd | "Enterprise Pilot" in client field conflicts. |

### Claims in the repo that look unverifiable (do not publish until confirmed)

All in `lib/projects-data.ts` unless stated:
- MEND-X: "unplanned machine stoppages cost up to $250,000 per hour" (no source); "45+ minutes" technician time (no source); "Reduced critical downtime triage from 45+ minutes to under 350ms" (reference build, not measured in a plant); "100% deterministic source traceability", "zero-hallucination safety protocols" (absolute claims); "enterprise-grade".
- Hugs and Mugs: "4.5★", "200+ community reviews", "100% Local SEO Coverage", "high visibility for local organic search terms".
- Dhimahi: "boosting online qualified leads by 40%", "500+ Events Hosted", "4.2★ Google Review Rating", "Operating since 2009", client name "Dhimahi Hospitality Group".
- Chronos: "3x tool consolidation", "under 100ms page loading", "10 languages", "25+ templates", "6mo development" for a hackathon entry.
- Aperio: "100% end-to-end visibility", "reducing regulatory audit overhead by 30%", "cryptographic timestamps", client "Environmental Compliance Partners".
- ProcureAI: "Reduced average procurement cycle latency by 85%", "automated 90% of vendor validation tasks", "100% policy compliance", "Enterprise Pilot".
- Site-wide: "Founded in 2025" (About meta description; absent from `content/about.ts`); "No outsourcing or junior-only delivery" and "Experienced engineers own every project" (`PHILOSOPHY`; verify before reuse in answer content); "areaServed: Worldwide" in JSON-LD; the "GDPR and CCPA compliance considerations" claim (keep as considerations only).
- `content/testimonials.ts` is empty, so no testimonials may be shown or marked up.

---

## 4. Blog plan at /blog

Prerequisite: a /blog route does not exist yet. Each post needs a named author (from About: Suraj Phirke, James Lewis or Deep Godhani; or a team member in `TEAM` if they agree), real published and updated dates, and sources. Authors below are proposed; the person must agree and review. Do not publish anything.

1. **How a similarity gate stops a RAG system from guessing** (author: Suraj Phirke, as CTO; confirm). Direct answer: "A similarity gate checks how closely the retrieved text matches the question and refuses to answer below a set threshold, so the system says it does not know instead of guessing." Outline: why hallucination matters for maintenance; the five-stage pipeline in MEND-X (classification, hybrid retrieval, reranking, gate, tiered generation); why 0.75 was chosen and what it costs in refusals; how to test it. Sources: `lib/projects-data.ts` MEND-X; need the threshold experiments and a primary source on cosine similarity/embeddings (vendor or paper) and an evaluation set.
2. **Why technical PDFs need two extraction passes** (Suraj Phirke). Direct answer: one extractor often loses tables, so MEND-X runs PyMuPDF and pdfplumber and keeps pinout tables. Outline: failure examples, two-pass design, trade-offs. Sources: MEND-X data; need before/after examples, PyMuPDF and pdfplumber docs.
3. **Edge versus cloud for plant diagnostics: the NORD, FORGE, APEX split** (Suraj Phirke). Direct answer: edge tier for latency and air-gap, cloud tier for multi-manual reasoning. Outline: tiers, Ollama/Groq choice, trade-offs. Sources: MEND-X; need measured latency numbers (not claimed until owner confirms) and docs for Ollama and Groq.
4. **What a hospitality website needs beyond a pretty menu** (author: James Lewis, with a developer reviewer such as Pratham Mewada; confirm). Direct answer: structured local business data, a clear enquiry path and fast mobile pages. Outline: the Hugs and Mugs and Dhimahi builds, schema.org LocalBusiness basics, enquiry flows. Sources: `content/work.ts`; need Google documentation on local business structured data and owner approval to discuss client sites.
5. **Building a tournament platform: registration, divisions and brackets** (Suraj Phirke or a developer; confirm). Direct answer: model divisions and weight classes first, then registration, then brackets and rankings. Outline: Up 'n Roll features, payment confirmation by admins, trade-offs. Sources: `content/work.ts` Up 'n Roll; need the client's permission, stack details and screenshots.

Not proposed: listicles, "best X in Mumbai" pieces, or any location-variant post.

---

## 5. Open questions for the owner

1. Which projects are actually paid client work? Hugs and Mugs and Dhimahi use "demo" hosts; may we name the clients and link their real domains?
2. Are the metrics in `lib/projects-data.ts` real (ratings, reviews, +40% leads, 85%/90%/100%, -30%, 3x, <350ms, $250k/h, 45+ minutes)? Provide sources, or approve removing them.
3. Aperio and ProcureAI show client names and pilots while labelled reference build / R&D. Which is true?
4. Was MEND-X a hackathon entry (VCET HackC++thon 2026)? Any result or pilot we may state?
5. Founding year: is "Founded in 2025" correct? Legal entity name?
6. Is "No outsourcing or junior-only delivery" accurate for every project, and is "Founders and leads on every project" accurate at current team size?
7. Is there a mobile (iOS/Android) project, a digital transformation project, or a design/UX case study we can cite?
8. Is the stack list in `content/services.ts` accurate (AWS, GraphQL, Stripe, OpenAI, Auth.js) and should it include MongoDB, FastAPI, Python?
9. Timelines on service pages ("days to a few weeks", "2-6 months") and the 2-3 month durations in project data: which are correct?
10. Are the founders' one-line bios the full text you want public, and may they author blog posts? Add credentials or past work?
11. Any real client testimonials with written permission? (`content/testimonials.ts` is empty.)
12. Is there a street address or registered office in Mumbai that you want published? (None is in the repo; none will be invented.)
13. Up 'n Roll: may we create a full detail page and case study?
14. Resolve the slug mismatches between `content/work.ts` ids and `lib/projects-data.ts` slugs, and the `projects` meta description mentioning mobile and serverless work.
15. Do you approve creating a /blog route and committing to a review process before each post?
