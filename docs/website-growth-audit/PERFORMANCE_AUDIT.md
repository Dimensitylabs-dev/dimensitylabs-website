# Performance & Core Web Vitals Audit

**Agent 5** · Code + build evidence only · **No live Lighthouse scores claimed**

---

## Architecture snapshot

| Area | Finding |
|------|---------|
| Framework | Next.js 16.2.0 App Router; marketing routes static |
| Home | Server page imports ~10 `"use client"` landing sections; no `next/dynamic` |
| Fonts | Instrument Sans, Instrument Serif, JetBrains Mono via `next/font` (~3 woff2) |
| 3D | `three` / `@react-three/fiber` in package.json — **unused** in source |
| Ascii scene | `ascii-scene.tsx` unreferenced |
| Build (home) | ~114KB page-specific JS + ~186–190KB CSS (agent build observation) |

---

## Findings

### PERF-01 — Hero LCP delayed (Critical)
| Field | Detail |
|-------|--------|
| **Issue** | Headline `opacity-0` until `useEffect`; full-screen autoplay MP4 from Blob without poster. |
| **Evidence** | `hero-section.tsx`; production hero dominated by video/art. |
| **Business impact** | Slow perceived load; weak brand first paint. |
| **Severity** | Critical |
| **Solution** | SSR-visible text; poster/static first; defer video. |
| **Complexity** | M |
| **Expected outcome** | Faster LCP; clearer message before paint of motion. |

### PERF-02 — Homepage as large client island (High)
| Field | Detail |
|-------|--------|
| **Issue** | No lazy boundaries for below-fold sections. |
| **Evidence** | All `components/landing/*` are client; `app/page.tsx` static imports. |
| **Severity** | High |
| **Solution** | Server Components + `dynamic()` for below-fold. |
| **Complexity** | H |
| **Expected outcome** | Smaller initial JS; faster hydration. |

### PERF-03 — Continuous canvas/timers (High)
| Field | Detail |
|-------|--------|
| **Issue** | RAF/intervals from mount; no `prefers-reduced-motion`. |
| **Evidence** | features, how-it-works, infrastructure, security, footer canvases. |
| **Severity** | High |
| **Solution** | IntersectionObserver gate; reduced-motion; passive scroll. |
| **Complexity** | M |

### PERF-04 — Remote hero video on critical path (High)
| Field | Detail |
|-------|--------|
| **Issue** | Large third-party MP4 above fold. |
| **Evidence** | Vercel Blob URL in hero. |
| **Severity** | High |
| **Solution** | Compressed WebM/MP4; mobile static fallback. |
| **Complexity** | S–M |

### PERF-05 — Heavy remote PNGs (High)
| Field | Detail |
|-------|--------|
| **Issue** | Upscaled Blob images; limited priority control. |
| **Evidence** | features, footer, developers sections. |
| **Severity** | High |
| **Solution** | Resize; AVIF/WebP; correct `sizes`. |
| **Complexity** | M |

### PERF-06 — Opacity-gate pattern sitewide (High)
| Field | Detail |
|-------|--------|
| **Issue** | ~24 files hide content until client visibility. |
| **Evidence** | Landing + legal + heroes. |
| **Severity** | High |
| **Solution** | Progressive enhancement only; content visible without JS. |
| **Complexity** | M |

### PERF-07 — Cookie banner CLS (Medium)
| Field | Detail |
|-------|--------|
| **Issue** | Fixed bottom bar after 1s delay. |
| **Evidence** | `cookie-consent.tsx` |
| **Severity** | Medium |
| **Solution** | Reserve space or compact bar. |
| **Complexity** | S |

### PERF-08 — Missing static assets in repo (High)
| Field | Detail |
|-------|--------|
| **Issue** | Security section local images; favicon/apple/manifest PNGs missing from `public/` in repo (may exist on deploy). |
| **Evidence** | `public/` mostly `icon.svg` + `manifest.json`; `security-section.tsx` paths. |
| **Severity** | High |
| **Solution** | Commit assets or use Blob URLs consistently. |
| **Complexity** | S |

### PERF-09 — Dead dependencies (Medium)
| Field | Detail |
|-------|--------|
| **Issue** | unused three/fiber/geist; unused Metrics/Pricing sections; dead hero BlurWord timer. |
| **Severity** | Medium |
| **Solution** | Prune. |
| **Complexity** | S |

### PERF-10 — Radix/shadcn + recharts surface (Medium)
| Field | Detail |
|-------|--------|
| **Issue** | Large unused UI surface; recharts via unused chart.tsx. |
| **Severity** | Medium |
| **Solution** | Prune unused components. |
| **Complexity** | M |

### PERF-11 — Three font families (Medium)
| Field | Detail |
|-------|--------|
| **Issue** | Extra font download + large display serif. |
| **Severity** | Medium |
| **Solution** | Optional display; subset; hero-only serif. |
| **Complexity** | S–M |

### PERF-12 — Large global CSS (Medium)
| Field | Detail |
|-------|--------|
| **Issue** | ~186KB CSS chunk observed in build. |
| **Severity** | Medium |
| **Solution** | Trim animations; audit Tailwind content. |
| **Complexity** | M |

### PERF-13 — Projects list heavy client page (Medium)
| Field | Detail |
|-------|--------|
| **Issue** | Full interactive portfolio hydrates client-side. |
| **Evidence** | `projects-list.tsx` |
| **Severity** | Medium |
| **Solution** | SSR cards; client filters only. |
| **Complexity** | M |

### PERF-14 — Analytics always on (Low)
| Field | Detail |
|-------|--------|
| **Issue** | Small persistent cost; privacy mismatch. |
| **Severity** | Low |
| **Solution** | After-consent load. |
| **Complexity** | S |

### PERF-15 — Ascii/Three latent risk (Low now)
| Field | Detail |
|-------|--------|
| **Issue** | Not shipped; catastrophic if mounted without lazy load. |
| **Severity** | Low (Critical if wired) |

---

## What to measure next

Run Lighthouse / WebPageTest / CrUX on production focusing LCP (hero h1 vs video), INP (scroll/nav), CLS (cookie), JS weight home + `/projects`. Use `@next/bundle-analyzer` on a branch.

**Limitation:** Field CWV and lab scores were **not** collected in this audit.
