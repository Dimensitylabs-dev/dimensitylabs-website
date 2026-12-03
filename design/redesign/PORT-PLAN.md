# Port plan: static redesign to the Next.js site

Target: Next.js 16 (app router), React 19, TypeScript, Tailwind 4. Branch: Chinmay-DL1 only.

## What exists today
- Home (`app/page.tsx`) stacks 9 landing sections from `components/landing/*`. Inner pages use `components/pages/*`.
- Routes: about, services, projects (with `/work` redirecting to `/projects`), contact, pricing, careers, privacy, terms, security, accessibility.
- Fonts: Instrument Sans/Serif + JetBrains Mono via `next/font`. Theme: `next-themes` is installed, but `layout.tsx` does not mount a provider, and the tokens are dark-first oklch in `globals.css`.
- Contact: `app/api/contact/route.ts` already has rate limiting, escaping, email validation and nodemailer. The form component is `components/pages/contact-form.tsx`.
- Not found in `app/components/lib/hooks`: any `three` or `framer-motion` import, so three.js looks unused (to confirm before removal).

## Mapping
| Redesign | Next.js |
|---|---|
| tokens.css | `@theme` + `:root` / `[data-theme]` variables in `globals.css`; keep names (`--bg`, `--text`, `--muted`, `--link`, `--border`) |
| theme.js (system/light/dark, key `dimensity-appearance`) | `ThemeProvider` from next-themes, `attribute="data-theme"`, `storageKey="dimensity-appearance"`, `defaultTheme="system"`, plus a client `ThemeToggle` |
| Inter Tight / Inter / JetBrains Mono | `next/font/google` in `layout.tsx`, replacing Instrument fonts |
| header, mobile menu, footer | `components/site/header.tsx`, `footer.tsx` (menu is a client component), used in `app/layout.tsx` so every page shares them |
| loader.js | client `Loader`, once per session (`sessionStorage`), skipped on reduced motion |
| motion.js | small hooks: `useReveal` (IntersectionObserver), `Counter`, `Magnetic`, `Tilt`; custom cursor as one client component, fine pointers only |
| sculpture.js + home.css | `components/home/sculpture.tsx` (client, rAF parallax) |
| services.js | `ServicesAccordion` (use native state + `grid-template-rows` transition), `Timeline`, `StackGrid` |
| work.js | `WorkList` client component (filter state, case-study toggle), data in `content/projects.ts` |
| about.js | `Globe` client component, `content/team.ts` |
| contact.js | `ContactForm` using react-hook-form + zod (already installed), POST to `/api/contact`; copy buttons as small client component |

Content (projects, team, services, hours) moves into typed `content/*.ts` files so pages are server components and only interactive pieces are client components.

## Order (one commit per step, each leaves the site building)
1. Foundation: fonts, tokens, ThemeProvider, ThemeToggle, shared header/footer in layout. Existing pages keep working.
2. Home: replace the 9 landing sections with the redesign sections; add loader and motion hooks.
3. Services page.
4. Projects page (route stays `/projects`; keep the `/work` redirect, or flip it so `/work` is canonical, decide below).
5. About page.
6. Contact: wire to `/api/contact`, remove the demo note, align zod schema with the route (project type, 20-800 chars).
7. Remaining pages (pricing, careers, legal) re-skinned by the new tokens and layout; fix anything that breaks in light mode.
8. Cleanup: remove `components/landing/*` leftovers, unused three.js, one lockfile.
9. Polish: View Transitions, `og-image.png`, social URLs, metadata per page, JSON-LD kept.

## Risks
- The current site is dark-first. Pricing, careers and legal pages may look wrong in light mode until step 7.
- The route naming mismatch: the redesign says Work, the site says Projects.
- Two lockfiles (npm and pnpm): pick one before CI/Vercel sees a conflict.
- The contact route needs SMTP env vars; test locally with them unset to confirm the error state.
- Motion cost: loader, cursor, backdrop-filter and the sculpture need a mobile performance check (Lighthouse).
- Hydration: theme and loader must not flash; next-themes handles the theme, the loader needs `suppressHydrationWarning` on `<html>`.

## Needs your input before or during the port
- `/work` or `/projects` as the canonical URL?
- Confirm the "services delivered" lists and team bios.
- Project screenshots, team photos, social URLs, og-image.
- Which package manager (npm or pnpm).
- Whether pricing and careers stay in the main nav.

## Verification per step
`next build`, type check, 375px and 1440px screenshots in light and dark, keyboard pass, reduced-motion pass, contact form with valid and invalid input.
