# Technical SEO & Search Visibility Audit

**Agent 1** · Evidence from repo + production fetches (23 Nov 2026)

---

## Production vs repository

| Check | Result | Type |
|-------|--------|------|
| Apex → www | `https://dimensitylabs.dev` → **307** → `https://www.dimensitylabs.dev/` | Production verified |
| robots.txt | Allow `/`, disallow `/api/`, `/_next/`; sitemap URL present | Production verified |
| sitemap.xml | 18 URLs incl. 6 projects + legal | Production verified |
| Canonical host | Canonicals/sitemap use **apex** `dimensitylabs.dev`; users browse **www** | Verified mismatch risk |
| OG | Live meta uses `/opengraph-image?...`; static `/og-image.png` also 200 (~589KB) | Dual mechanisms |
| Index signal | Brand pages appear in web search (home, projects, contact, careers, terms) | Public search verified |
| GSC / rankings | **Not available** | Limitation |

---

## Public routes (indexable)

`/`, `/services`, `/projects`, `/projects/{6 slugs}`, `/pricing`, `/about`, `/careers`, `/contact`, `/privacy`, `/terms`, `/security`, `/accessibility`  
`/work` → permanent redirect to `/projects` (`next.config.mjs`)

---

## Findings

### SEO-01 — Canonical/sitemap host vs live www host
| Field | Detail |
|-------|--------|
| **Issue** | Sitemap and canonicals emit `https://dimensitylabs.dev/...` while production serves content on `www`. |
| **Evidence** | Production sitemap locs; CDP on `/pricing` → canonical `https://dimensitylabs.dev/pricing`; live URL `https://www.dimensitylabs.dev/pricing`. Apex 307 to www. |
| **Business impact** | Crawl/index confusion; diluted signals; inconsistent Search Console property setup. |
| **Severity** | High |
| **Solution** | Pick one host (prefer www if that is primary). Set `NEXT_PUBLIC_SITE_URL` to match; ensure Vercel redirects + canonicals agree. |
| **Complexity** | S |
| **Expected outcome** | Single indexed host; cleaner GSC coverage. |
| **Dependencies** | DNS/Vercel domain settings |

### SEO-02 — Thin structured data
| Field | Detail |
|-------|--------|
| **Issue** | Only Organization + WebSite JSON-LD in `app/layout.tsx`. No Service, Offer, FAQ, Article/CreativeWork, JobPosting, BreadcrumbList. |
| **Evidence** | `app/layout.tsx` L103–139; grep shows no other `ld+json`. |
| **Business impact** | Weaker entity/service understanding; missed rich-result eligibility for FAQs, jobs, case studies. |
| **Severity** | High |
| **Solution** | Add ProfessionalService/Service on services; CreativeWork on project slugs; FAQPage on contact; JobPosting on careers; Offer on pricing (truthful). |
| **Complexity** | M |
| **Expected outcome** | Better SERP eligibility and AI/search entity clarity. |

### SEO-03 — No service or industry landing pages
| Field | Detail |
|-------|--------|
| **Issue** | Flat `/services` only; footer service labels all point to same URL. |
| **Evidence** | Route inventory; `footer-section.tsx`; no `/services/[slug]`. |
| **Business impact** | Cannot rank for “AI RAG development”, “Next.js agency India”, hospitality website intent, etc. |
| **Severity** | High (growth) |
| **Solution** | Phased pages: AI Integration, Web Development + 2 verticals matching portfolio. |
| **Complexity** | L |
| **Expected outcome** | More indexable buyer-intent URLs. |

### SEO-04 — Case study pages lack dedicated OG + schema
| Field | Detail |
|-------|--------|
| **Issue** | `generateMetadata` sets title/description/url only. |
| **Evidence** | `app/projects/[slug]/page.tsx` |
| **Business impact** | Weak social CTR on best assets. |
| **Severity** | High |
| **Solution** | Per-slug OG images + CreativeWork JSON-LD + breadcrumbs. |
| **Complexity** | M |

### SEO-05 — Pricing & careers under-linked
| Field | Detail |
|-------|--------|
| **Issue** | In sitemap; absent from primary nav (pricing also absent from footer). |
| **Evidence** | `navigation.tsx`; live nav: Work, Services, About, Contact. |
| **Business impact** | Poor internal PageRank to commercial URL; orphan discovery. |
| **Severity** | High |
| **Solution** | After positioning decision: link Pricing appropriately or noindex if temporary. |
| **Complexity** | S |

### SEO-06 — Homepage H1 vs meta title misalignment
| Field | Detail |
|-------|--------|
| **Issue** | Meta: “Digital Product & AI Integration Studio”; H1: “Digital products we build.” |
| **Evidence** | `layout.tsx`; `hero-section.tsx`; production title verified. |
| **Business impact** | Weaker keyword/message congruence for AI queries. |
| **Severity** | Medium |
| **Solution** | Align H1/subcopy with AI + product outcomes without stuffing. |
| **Complexity** | S |

### SEO-07 — India / international local signals underused
| Field | Detail |
|-------|--------|
| **Issue** | +91 phone, INR pricing, Mumbai projects exist; schema lacks address/areaServed; OG locale `en_US`. |
| **Evidence** | `contact-info.tsx`; `pricing`; `layout.tsx` L51; LinkedIn HQ Mumbai (public). |
| **Business impact** | Missed domestic agency queries; unclear geo for internationals. |
| **Severity** | Medium |
| **Solution** | Honest “India-based, remote-first, global clients” + schema areaServed. |
| **Complexity** | M |

### SEO-08 — Blog off primary domain
| Field | Detail |
|-------|--------|
| **Issue** | Footer → `blog.dimensitylabs.dev`; not in main sitemap. |
| **Evidence** | `footer-section.tsx`. Live blog HTTP status **inconclusive** in this audit. |
| **Business impact** | Split authority; weaker E-E-A-T freshness on apex/www. |
| **Severity** | Medium |
| **Solution** | Strong reciprocal links or move blog under `/blog`. |
| **Complexity** | L |

### SEO-09 — OG dual assets / large static PNG
| Field | Detail |
|-------|--------|
| **Issue** | `layout.tsx` references `/og-image.png`; Next also serves `opengraph-image.tsx`. Static PNG ~589KB. |
| **Evidence** | Production headers; layout L57–74. |
| **Business impact** | Inconsistent previews; heavy social image. |
| **Severity** | Medium |
| **Solution** | Single source of truth; compress static asset. |
| **Complexity** | S |

### SEO-10 — Sitemap lastmod = build time
| Field | Detail |
|-------|--------|
| **Issue** | All entries share identical `new Date()` timestamp. |
| **Evidence** | `app/sitemap.ts`; production lastmod `2026-11-22T07:05:26.652Z` for all. |
| **Severity** | Low |
| **Solution** | Content-aware lastmod. |
| **Complexity** | S |

### SEO-11 — Missing `<main>` on money pages
| Field | Detail |
|-------|--------|
| **Issue** | Skip link targets `#main-content` but about/services/contact/projects lack that id. |
| **Evidence** | Page templates vs `app/page.tsx`. |
| **Severity** | Medium (a11y + semantics) |
| **Solution** | Wrap all pages in `<main id="main-content">`. |
| **Complexity** | S |

---

## Positive controls (keep)

- robots index/follow; API disallowed  
- `/work` → `/projects` consolidation  
- Per-route titles/descriptions on most pages  
- Project detail long-form copy (excellent topical depth)  
- Security headers in `next.config.mjs`  
- 404 noindex  

---

## Assumptions (not measured)

- Crawl budget, impression volume, keyword rankings  
- Whether Google fully indexes client-rendered portfolio cards (links use `<a>`; likely fine)  
- Social handle verification for `@dimensitylabs`  
