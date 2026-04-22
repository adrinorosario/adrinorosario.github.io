# Portfolio — Editorial AI/Systems Engineer Site

A single-page narrative homepage with deep-dive project routes. Editorial, ink-like aesthetic (Fraunces + Epilogue on `#F4F3EE`) layered on the disciplined structure from the build spec. Quietly confident, fast, scannable in 5 seconds.

## Design Foundation

- **Palette**: `--bg-primary #F4F3EE`, `--bg-secondary #EEEAE0`, text `#1A1916 / #5C5A54 / #9A9690`, border `#D6D3CA`, surface `#FFFFFF`. Three category accents only — AI/ML burnt sienna `#C9440E`, Systems forest green `#2D6A4F`, Insights navy `#1A3A5C`.
- **Typography**: Fraunces 700–900 for display (optical-size axis); Epilogue 400/500/600 for body & UI; `Courier New` mono for stack badges, dates, metric callouts. Body line-height 1.65, all-caps labels with 0.01em tracking.
- **No**: purple/blue gradients, blobs, glassmorphism, parallax, Inter, stock illustrations.

## Routes

- `/` — homepage (single-page narrative)
- `/projects` — full grid
- `/projects/:slug` — deep-dive case study (4 placeholder projects)
- `/about`, `/resume` (PDF link), `/contact` — anchor-or-page hybrid; nav scrolls on home, routes elsewhere
- 404 stays

## Homepage Sections (strict order)

1. **Fixed top nav** — wordmark left; Home / Projects / About / Resume / Contact right. Thin `1px` underline on active.
2. **Hero — "5-second verdict"**
  - Name (Fraunces 800), role line, one-line value prop, two CTAs: *View Projects* / *Resume*.
  - **Background**: inline animated neural network (input layer, 2 hidden layers, and an output layer with loss functions floating around, optimization running on the weights, and the main data passing through all the neurons), monospace labels, low-opacity ink lines with a `stroke-dashoffset` pulse looping ~4s. Hidden on mobile (replaced with a single horizontal pulsed line). No colored nodes.
3. **Selected Work** — 4 project cards in a 2-col grid.
  - 3px left border in category accent + matching tinted hover bg.
  - Top-right monospace category pill (no fill, 1px border).
  - Title (Fraunces), one-line problem, **metric callout** in mono + accent color + 2px left rule (the focal point), minimal stack chips.
  - Hover: subtle lift + border tint. Click → deep-dive page.
4. **Philosophy statement** — single Fraunces pull-quote, generous whitespace.
5. **About summary** — academic context, specialization, interests; "Current focus" paragraph with 2px left rule in `--accent-systems`.
6. **Skills/Stack** — grouped Systems / ML-AI / Tools, depth over breadth, mono badges.
7. **Insights teaser** — 3 cards, thin top border in category accent, mono muted date, hover shifts title color to accent only.
8. **Contact** — email, LinkedIn, GitHub, resume link. No form.
9. **Footer** — minimal: name · year · location · small social row.

## Deep-Dive Project Page (per-slug)

Renders from a typed `Project` data object (matches spec shape). Sections: Title + type badge → Problem → Why it matters → Constraints → Approach → Architecture (clean SVG/diagram placeholder) → Implementation notes → Results (mono metrics) → Trade-offs → Reflection → Links. Same color/typography system; category accent threads through borders and metrics.

## Section Treatment & Texture

- All-caps section labels (PROJECTS, ABOUT, INSIGHTS) in Epilogue 500, 0.75rem, 8px letter-spacing.
- About + Insights wrappers use `--bg-secondary` with a faint `repeating-linear-gradient` dot/line grid at 0.4 opacity.
- Dividers: thin `1px solid --border`, never decorative rules.

## Motion

- Staggered fade/slide-up on section enter (IntersectionObserver, ≤300ms, no library).
- Hover micro-lifts on cards & buttons (transform + border tone shift).
- Hero SVG pulse only continuous animation. Respects `prefers-reduced-motion`.

## Performance & SEO

- Tailwind tokens wired to the new CSS variables in `index.css`; Tailwind config extended with the accent palette and Fraunces/Epilogue families.
- Google Fonts loaded via `<link rel="preconnect">` + single weights bundle.
- Per-page `<title>`, meta description, canonical, OG tags via a small `Seo` component (react-helmet-async).
- Semantic landmarks (`<nav> <main> <section> <footer>`), one H1 per page, alt text on all SVGs, visible focus rings using `--text-primary`.

## Content

- Bio + role + value prop pulled verbatim from the spec.
- 4 realistic placeholder projects spanning AI/ML and Systems (e.g., real-time CV inference pipeline, edge-deployed NLP assistant, low-latency distributed inference router, model parameter-optimization study) with plausible metrics, stack, and full deep-dive copy — all clearly editable in one `src/data/projects.ts` file.
- Generic contact placeholders (`hello@example.com`, `linkedin.com/in/yourname`, `github.com/yourname`, `/resume.pdf`).

## Components to build

`Navbar`, `Hero` (+ `HeroPipelineSVG`), `SectionLabel`, `ProjectCard`, `ProjectGrid`, `MetricCallout`, `PhilosophyQuote`, `AboutBlock`, `SkillGroup`, `InsightCard`, `ContactLinks`, `Footer`, `Seo`, `ProjectDetail` page, plus `src/data/projects.ts` and `src/data/insights.ts`.