# Security, Reliability & Technical Quality Audit

**Agent 8** · Read-only · No `.env` secrets read or printed · 23 Nov 2026

---

## Inquiry delivery risk (executive)

Three issues can prevent the team from receiving leads while users believe success:

1. **Careers** can return `success: true` when SMTP missing/fails (logged only).  
2. **Contact** has no SMTP env preflight; failures → 500.  
3. **Contact** auto-reply failure can fail entire request after team mail may have sent.

Fallbacks exist: `mailto:business@dimensitylabs.dev` and phone on contact page.

---

## Findings

### SEC-01 — Careers silent drop (Critical)
| Field | Detail |
|-------|--------|
| **Issue** | Success UI when email may never send. |
| **Evidence** | `app/api/careers/apply/route.ts`; `README.md`; form ignores `emailed`. |
| **Business impact** | Lost applications / ops blindness. |
| **Severity** | Critical |
| **Solution** | Durable store or fail closed; surface `emailed: false` in UI; alert. |
| **Complexity** | M |
| **Expected outcome** | No silent loss. |

### SEC-02 — Contact fails without SMTP (Critical)
| Field | Detail |
|-------|--------|
| **Issue** | No guard for `SMTP_*` / `CONTACT_TO_EMAIL`. |
| **Evidence** | `app/api/contact/route.ts`; README. |
| **Severity** | Critical |
| **Solution** | Preflight + monitoring + queue fallback. |
| **Complexity** | S–M |

### SEC-03 — Auto-reply couples to success (High)
| Field | Detail |
|-------|--------|
| **Issue** | Second `sendMail` failure fails request. |
| **Evidence** | `contact/route.ts` sequential sends. |
| **Severity** | High |
| **Solution** | Best-effort auto-reply; success if team notified. |
| **Complexity** | S |

### SEC-04 — In-memory rate limits on serverless (High)
| Field | Detail |
|-------|--------|
| **Issue** | Per-instance Map; cold starts reset; XFF spoofable. |
| **Evidence** | Both API routes. |
| **Severity** | High |
| **Solution** | Upstash/KV + Turnstile; trusted platform IP. |
| **Complexity** | M |

### SEC-05 — No CAPTCHA/honeypot (High delivery)
| Field | Detail |
|-------|--------|
| **Issue** | Public POST; bots can exhaust SMTP. |
| **Evidence** | Forms + APIs; no Turnstile. |
| **Severity** | High |
| **Solution** | Turnstile + honeypot. |
| **Complexity** | M |

### SEC-06 — From header uses submitter name (Medium–High)
| Field | Detail |
|-------|--------|
| **Issue** | `from: "${safeName}" <SMTP_USER>` harms deliverability. |
| **Evidence** | `contact/route.ts` L96. |
| **Severity** | Medium–High |
| **Solution** | Fixed From; replyTo visitor. |
| **Complexity** | S |

### SEC-07 — SMTP TLS config inconsistent (Medium)
| Field | Detail |
|-------|--------|
| **Issue** | Contact uses port===465; careers uses `SMTP_SECURE`. |
| **Evidence** | Both routes; README. |
| **Severity** | Medium |
| **Solution** | Shared transport helper. |
| **Complexity** | S |

### SEC-08 — Careers unbounded text fields (Medium)
| Field | Detail |
|-------|--------|
| **Issue** | Contact has length limits; careers does not. |
| **Severity** | Medium |
| **Solution** | Mirror limits; body size caps. |
| **Complexity** | S |

### SEC-09 — Resume MIME-only validation (Medium)
| Field | Detail |
|-------|--------|
| **Issue** | Extension/MIME; no magic bytes. |
| **Severity** | Medium |
| **Solution** | Magic-byte check; blob storage + link. |
| **Complexity** | M |

### SEC-10 — CSP claimed but missing (Medium)
| Field | Detail |
|-------|--------|
| **Issue** | `/security` mentions CSP; `next.config.mjs` has no CSP. |
| **Evidence** | Headers: HSTS, XFO, nosniff, Referrer-Policy, Permissions-Policy present. |
| **Severity** | Medium |
| **Solution** | Add CSP or revise page claims. |
| **Complexity** | M |

### SEC-11 — Next.js audit advisories (High)
| Field | Detail |
|-------|--------|
| **Issue** | `next@16.2.0` may sit below patched advisories (npm audit reported range issues). |
| **Severity** | High |
| **Solution** | Upgrade to patched Next; retest forms. |
| **Complexity** | S–M |
| **Note** | Re-run `npm audit` at implementation time; do not treat this as a CVE dump. |

### SEC-12 — Analytics not consent-gated (Medium)
| Field | Detail |
|-------|--------|
| **Issue** | Privacy text vs always-on Analytics. |
| **Evidence** | `cookie-consent.tsx`; `layout.tsx` |
| **Severity** | Medium |
| **Solution** | Gate or document LI model. |
| **Complexity** | S |

### SEC-13 — Manifest/icon / OG asset gaps (Low)
| Field | Detail |
|-------|--------|
| **Issue** | Manifest PNG refs may 404 in fresh clones; dual OG. |
| **Severity** | Low |
| **Solution** | Commit icons; single OG strategy. |

---

## Positive controls

- HTML escaping in email bodies  
- Contact field validation + length limits  
- Careers consent checkbox server-enforced  
- robots disallow `/api/`  
- Security headers baseline  
- SMTP credentials via env only (good)  

---

## Env var names (no values)

`NEXT_PUBLIC_SITE_URL`, `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, `SMTP_SECURE`, `CONTACT_TO_EMAIL`, `CAREERS_EMAIL`, `CONTACT_EMAIL`

Recommend committing `.env.example` (names only).

---

## Priority matrix

| P0 | Careers fail-closed/store; Contact SMTP preflight; decouple auto-reply |
| P1 | Durable rate limit + CAPTCHA; From header; unified SMTP; patch Next |
| P2 | Consent-gated analytics; CSP; length limits; resume hardening |
