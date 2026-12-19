# fourleafwebsolutions.com — clone brief

Source: https://www.fourleafwebsolutions.com/ (Next.js + GSAP 3.13 / ScrollTrigger + Lenis 1.3.23 + three.js r170)

## Route map
| Source | Local | Owner |
|---|---|---|
| `/` | `/` | `src/app/page.tsx` + `src/components/sites/fourleaf/*` |
| `/services`, `/portfolio`, `/about`, `/blog`, `/contact`, 6 service pages | redirect to the live site (`next.config.ts`) | not cloned |

## Page-wide behaviour (layout.tsx)
- `SmoothScroll` — Lenis `{ lerp: .1, smoothWheel }` on the GSAP ticker.
- `PageTransition` — first visit per session (`sessionStorage.fl_seen`): 000→100 counter, the leaves pop in, then the loader lifts away. Later visits and internal link clicks use the green curtain. `mailto:` clicks copy the address and show a toast.
- `CloverCanvas` — one WebGL canvas with an extruded glossy clover that glides to the most visible `[data-clover]` anchor (hero panel, services scene, menu). `data-leaf` sets which leaf is highlighted.
- `Cursor` — lagging `#ring`; `data-cur` changes its state (`cta`, `view`).
- `Header` — collapses after 60px of scroll, inverts over dark sections, magnetic "Let's talk", full-screen clip-path menu.
- `MotionEngine` — line-mask reveals (`data-split`), scramble labels, scroll-scrubbed word fill, odometer stats, velocity-boosted marquee, tilt card, magnetic CTA, steps growline and knots, light/dark `#tone` crossfades, ghost section numerals, side "stem" section nav.

## Home sections
hero (pinned 120% on desktop: page turns dark, headline splits, panel shrinks, marquees) → statement → svc (pinned 6 × 84vh, rail buttons scroll to each service) → process → list → proof → tools → faq → footer card.

## Assets
Fonts: `src/app/fonts/` (General Sans 400/500/600, Gambetta Italic) + JetBrains Mono via next/font/google.
Images: `public/sites/fourleaf/images/` (founder.webp, work/saladose-meta.webp), `public/grain.webp`, `public/og-image.jpg`, app icons.

## Comparison evidence
`docs/design-references/fourleaf/` — source (left) vs local (right) at 1440×900 and 390×844, plus interaction states.
