# Dimensity Labs redesign (home page first)

Static HTML, CSS and plain JavaScript. No build step. Serve this folder over HTTP, for example
`python3 -m http.server` from the `design/` folder, then open `/redesign/index.html`.
The logo is loaded from `../logo/dimensity-mark.png`, so keep the folder layout.

## What is built
- `index.html`: the home page (loader, hero with CSS glass sculpture, capabilities, editorial
  teaser, featured work, closing call to action, footer).
- `assets/css/`: `tokens.css` (light, dark and system tokens), `base.css`, `components.css`
  (header, nav, cards, footer, placeholder pages), `home.css`.
- `assets/js/`: `loader.js`, `theme.js`, `main.js` (mobile menu), `motion.js` (word reveal,
  counters, magnetic buttons, card tilt, custom cursor), `sculpture.js` (pointer parallax).
- `services.html`: the four services as an animated accordion, the Discover / Design / Deliver
  timeline with a scroll-driven progress line, the tech stack grid with pointer illumination,
  and the integrity grid (`assets/css/services.css`, `assets/js/services.js`).
- `work.html`: the six real projects with a tier filter, image-reveal and hover zoom, and an
  in-card "View Case Study" panel (`assets/css/work.css`, `assets/js/work.js`). The "services
  delivered" lists are our own categorisation and should be confirmed. No outcomes are claimed.
- `about.html`: philosophy with rules that draw in, the "India-based. Remote-first." delivery
  model with an interactive globe (one origin point, no office locations), and the team with
  placeholder portraits (`assets/css/about.css`, `assets/js/about.js`). Team bios are taken from the
  current site and should be confirmed.
- `contact.html`: the enquiry form with inline validation (name, email, company, project type,
  description), a success state, and the email and phone with copy buttons
  (`assets/css/contact.css`, `assets/js/contact.js`). It is a demo: `submitForm()` in
  `contact.js` sends nothing and must be wired to a real endpoint. Hours come from the current site.
  Their content is specified in `BRIEF.md` and is built next.

## Placeholders to replace
- Social links in the footer (`data-todo` attributes).
- `assets/og-image.png` (referenced by the Open Graph tags, not created yet).
- Work card images (`[Screenshot]`) and team photos.
- The contact form does not exist yet; it will send nothing until wired to a real endpoint.

## Notes
- Motion respects `prefers-reduced-motion`; the custom cursor only runs for fine pointers.
- The Framer Marketplace items in the brief are not used; effects are built natively.
- Small text uses #6B6B6B and #6A4FE0 so contrast stays at 4.5:1 or better; #777777 and #9275FF
  are for large or decorative use only.
