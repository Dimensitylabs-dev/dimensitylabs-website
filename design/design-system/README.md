Dimensity builds enterprise software and AI. This system gives it the look of an instrument panel: calm, exact, and open about its own limits. It runs on the Namase theme: magenta and violet on cool lavender paper in light mode, plum in dark mode, with a System, Light and Dark switch. Every claim carries its status and its source.

## Logo

- The mark is the black "D." monogram in `assets/Logos/dimensity-mark.png`. Use that file as supplied; never redraw, trace or recolor it.
- Set the wordmark "Dimensity" beside the mark in `display-sm`, `ink`, with `space-3` between them. The mark alone is for avatars, favicons and tight spaces.
- On `surface`, `surface-raised` and `surface-sunken` in the light theme, place the mark directly. In the dark theme, place it on a white tile with `radius-md` and `space-3` padding, because the mark is black.
- Keep clear space of a quarter of the mark's height on every side. Minimum height is 24px.
- Do not tint it indigo or marigold, add effects, outline it, rotate it, or place it on a busy image.

## Content fundamentals

- Write plainly, in the first person plural ("We reply within 1 business day."). Address the reader as "you".
- Sentence case everywhere, including buttons and headings. Uppercase only inside `label` utility text.
- State the limit next to the claim. Say what is not held, planned or not yet measured: "We do not currently hold SOC 2 or ISO 27001 ourselves."
- Numbers carry a unit and a source line: "48 h to notify" with "Source: client agreement, section 6" beneath. A placeholder in square brackets ("[Metric]") is better than an invented figure.
- Name people and places. "Suraj Phirke, Founder" beats "our team". Say "Mumbai", not "globally".
- Buttons say what happens: "Request the security pack", "Book an architecture call". Never "Learn more", "Get started" or "Submit".
- Banned: exclamation marks, emoji, "transformative", "world-class", "cutting-edge", "seamless", "unlock".
- Keep the studio's own voice where it already works: "No fake testimonials." "We'll say if a template tool is enough."

## Visual foundations

- **Color.** Use `surface` for the page, `panel` for footers and rails, `surface-raised` for cards and fields, `surface-sunken` for wells. Text is `ink`; secondary text is `ink-2` or `ink-muted`. Links are `brand`; text on a brand fill is `on-brand`.
- **Primary gradient.** The primary action is a 135 degree gradient from `brand` to `violet` with `on-brand` text. Never put text on `brand-2`: white on that orange is 2.4:1.
- **Colour wash and rules.** A soft wash of `bloom-1` and `bloom-2` sits behind the top of a page, and a 2px line from `brand` through `brand-2` to `violet` sits above the footer. Both are decoration; nothing carries meaning in them.
- **Theme.** Every colour is a token with a light and a dark value. Provide three modes, System, Light and Dark, remember the choice, and never hard-code a colour in a component. Store the choice under `dimensity-appearance`.
- **The amber marker.** `marigold` (amber) appears as the eyebrow square and at most one other highlight per view. Never set text in it and never use it for a button.
- **Status.** Use `ok-fg` on `ok-bg`, `warn-fg` on `warn-bg`, `danger-fg` on `danger-bg`. Pair every status color with its word and its shape (filled circle, half circle, ring, cross). Never rely on hue alone.
- **Type.** Headings and large figures in `display-*` (Space Grotesk). Running text in `body` (Inter). Eyebrows, pills, source lines and tabular figures in `label` and `data` (JetBrains Mono). One `display-xl` per page.
- **Spacing.** Use the `space-*` scale only. Card padding is `space-5`. Gaps between sections are `space-8` on desktop and `space-7` on phones. Page gutter is at least `space-4`.
- **Radius.** Cards use `radius-lg`, controls `radius-md`, markers `radius-sm`. `radius-pill` is for status pills only.
- **Borders over shadows.** Structure comes from 1px `line` hairlines. Controls use `line-strong`. `shadow-1` is for floating layers (menus, dialogs) and nothing else.
- **Imagery.** Real product screens, diagrams and portraits of named people. No stock photography and no generated landscapes. A figure caption names what it shows. The only gradients are the primary button, the page wash and the footer line.
- **Motion.** Functional only: 150 ms colour and border transitions on hover and focus. No scroll-triggered animation. Respect `prefers-reduced-motion`.
- **Focus.** Every interactive element shows a 2px `focus-ring` outline with a 2px offset. Targets are at least 44px tall.
- **Layout.** 12-column grid, 1200px content width, left-aligned headings. Cards sit in a grid of equal columns that fill the row. Long text stays under 65 characters.

## Iconography

- Line icons, 1.5px stroke, square caps and miter joins, drawn on a 24px grid in `currentColor`. Lucide is the reference set.
- Status shapes are fixed: filled circle for In place, half circle for On request, ring for Planned, cross for Not held.
- No emoji, no filled decorative icons, no icon inside a colored circle.

## Components

Use the components under `window.Dimensity`: `Button`, `StatusPill`, `Card`, `MetricTile`, `Field`, `Callout`. Build anything else from the tokens above, not from new colors.

- Show a status with `StatusPill`, never a bare colored dot.
- Show a figure with `MetricTile` and always fill `source`.
- Put one `Button` with variant `primary` in a view. Everything else is `secondary` or `quiet`.
