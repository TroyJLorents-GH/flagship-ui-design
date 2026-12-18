# Page patterns

Per-archetype composition and motion with acceptance criteria, then the section-by-section playbook: what the signature pattern is, how it is built in 2026, and the trap in each. Expressive archetypes (landing, marketing, launch, portfolio, experiential) are photographed and art-directed: real pictures chosen before the layout (`photography.md`), a hero whose first scroll shows more of its picture, one held chapter, and a few considered micro-interactions (`scroll-scenes.md`, `signature-motion.md`). Quiet archetypes (apps, dashboards, docs, commerce flows) have a cap: one hero treatment, one navigation idea, two or three micro-interactions, CSS elsewhere.

## Contents

1. Archetypes: composition, motion budget, validation
2. Hero
3. Navigation and menus
4. Sections, bento grids, feature blocks
5. Lists, pagination, data
6. Cards, images, media
7. Overlays, forms, feedback
8. Cursor, background, ambient
9. Footer
10. Mobile-specific rules

## 1. Archetypes

| Archetype | Composition | Motion (floor for expressive, cap for quiet) | Validate first |
|---|---|---|---|
| Landing / marketing / launch (expressive) | Photographs chosen before the layout (`photography.md`); a hero construction from `SKILL.md` §3; standard sections built from 21st.dev components; authored type | The hero's first scroll shows more of its picture; one held chapter at the peak; one more scene in the second half; entrances once on a timer; micro-interactions on the primary action, navigation, and form feedback | First viewport reads as this business's own at 1440 and 390; every photograph sharp and credited; LCP; CTA; no horizontal overflow on phone |
| Portfolio / experiential (expressive) | Strong art direction; GSAP, and a graphics engine where the concept needs it | As above, plus spatial transitions and camera movement where the work calls for them; chapters alternated with reading | Direct access to content, keyboard, reduced-motion composition, GPU load |
| SaaS app (Linear / Vercel style) | Accessible primitives + tokens + query/state layer; Motion + shadcn/Base UI + cmdk + Sonner | Layout continuity (`layoutId` pills), dialogs, drag feedback, optimistic UI, tabular numerals, 1 px specular borders | Task throughput, forms, focus, error recovery, INP |
| Dashboard | Tables/charts + query cache + virtualization | Filter transitions, selection continuity | Readability, units, large datasets, stale states, export |
| Editorial / docs | Content-first renderer + search + readable type | Anchored navigation, restrained route transitions | Reading, search, deep links, font loading |
| Commerce | Product media + accessible variants + robust checkout | Product transitions, feedback | Pricing truth, stock, cart persistence, payments, device performance |
| Brand / design-system showcase | Rive + scroll-driven CSS + anchor positioning | State-machine illustrations, bento with live sandboxes, glass nav | Interactive value, asset cost |

"Premium" needs no particular framework, kit, or engine on quiet surfaces. On expressive surfaces it needs a concept and choreography; a well-built native control still beats a complicated custom effect inside the product.

## 2. Hero

Acceptance: product, audience, benefit, and next action understood within seconds; the first viewport is unmistakably this product's (the constructions in `SKILL.md` §3; two columns with a card or mockup beside the headline only when the user asks); the hero headline centered unless the user asked for another alignment; a photograph chosen by `photography.md`, an actual product capture, or a working interface, never a drawn or rendered scene standing in for a real place; one primary CTA and a sensible secondary; LCP content prioritized (`fetchpriority="high"`, preloaded font, no lazy-load); separate mobile art direction (reframed, not stacked); no compulsory intro.

An expressive hero's entrance is one short timeline: the picture is there from first paint, headline lines follow within about 350 ms, action and navigation settle last, 1.0–1.6 s in all (`signature-motion.md` §10). The rows below are treatments to choose from, one or two per hero.

| Pattern | Build | Trap |
|---|---|---|
| Masked headline lines | SplitText `mask: "lines"` (or Motion `staggerChildren`) → `yPercent: 120→0`, optional `rotate: 1.5→0`, 30–40 ms stagger (80–100 ms for display sizes), `expo.out`; mask padding 0.1–0.15 em with negative margin so ascenders and descenders are not clipped; wait for `document.fonts.ready` | Characters stagger on a sentence; glyphs clipped by a tight mask; headline unreadable for 2 s |
| Photograph with a push or an opening | `<picture>` from `photography.md` §9; scale 1 → 1.04–1.08 over the first scroll, or a framed picture growing to the full screen; ScrollTrigger with `scrub: true` under a smoothing layer | A dark layer over the whole picture; a zoom the pixels cannot afford |
| Concept figure (no physical subject) | The product's own object mid-change (`concept-figures.md`); DOM/SVG/canvas per `signature-motion.md` §4–5 | A generic orb, particle cloud, or glass card standing in for a figure |
| 3D object / product | Spline embed or R3F (`Float`, `Environment`, `ContactShadows`); poster first; DPR capped; `frameloop="demand"` idle | 15 MB scene before first paint |
| Shader / mesh gradient background | Paper Shaders, Unicorn Studio, Stripe-style gradient, Three `ShaderMaterial` + simplex noise | Full-res on a 3× phone |
| Video background | `<video muted autoplay loop playsinline poster>` AV1/HEVC, 6–10 s, ≤2 MB, darkening overlay, pause off-screen | Autoplay with sound; no poster |
| Parallax / depth | CSS `perspective` + `translateZ`, `view()` timeline per layer, or mouse parallax via damped pointer; 2.5D depth-map shader for a pre-rendered scene | Large travel under reduced motion |
| Interactive sandbox | Embedded playable micro-app, canvas, or hardware breakdown | Blocking the LCP; no keyboard path |
| Loading state for slow media | No page preloader. Headline, nav and CTA are usable at once; the slow asset shows a poster, then its real state (`img.decode()`, video `canplay`, measured fetch progress) and fades in when it is actually ready | A 0→100 counter on a timer with a curtain: the number measures nothing, can read 100% before the media is ready, and blocks the page |
| Magnetic CTA + conic beam | `quickTo` pull at strength 0.3–0.4 on fine pointers; beam on the primary CTA only (`signature-motion.md` §7.1, §8.3) | Beam on every button; pull on touch |
| Scroll cue | Subtle bounce with reduced-motion guard; fade on first scroll | — |

Copy: specific nouns and verbs about what the product does. No "Unlock", "Seamlessly", "Elevate", "Supercharge". Never name a layout position ("the demo at right", "the chart below"): positions change at breakpoints.

## 3. Navigation and menus

Acceptance: current location visible, descriptive labels, keyboard and touch work, deep links, back/forward, focus and scroll restoration, no hover-only access, sticky UI that never hides focused elements.

| Pattern | Build |
|---|---|
| Sticky header that hides on scroll-down, blurs over content, morphs into a floating "dynamic island" pill past ~60 px | `position: sticky` + `backdrop-filter` + direction class from GSAP `Observer` or `scroll-state(stuck)`; morph padding/width/radius with one 400–500 ms ease-out transition on a class toggle, not per-scroll-event style writes |
| Animated active indicator (tabs, nav pill) | Motion `layoutId`, View Transitions `view-transition-name`, or CSS anchor positioning; vanilla: measure target rect once and transition `transform` + `width` on the pill (320 ms, ease-out) |
| Mega menu | Base UI / Radix `NavigationMenu`, cross-fading panels, hover-intent delay 100–150 ms, `AnimatePresence` exit; click opens too |
| Full-screen menu | `<dialog>` or `popover` + `@starting-style`; staggered links 30 ms; burger→X by transforming the lines |
| Command palette ⌘K | cmdk / Base UI Combobox; fuzzy search, recent items, keyboard hints, 150 ms scale/fade; arrow keys, Enter, Escape |
| Dock magnification | `useMotionValue` on pointer x → spring-scaled widths; fine pointer only |
| Magnetic buttons | GSAP `quickTo()` or Motion springs on pointer offset within 20–40 px, strength 0.3–0.4, reset on leave; disable on touch and reduced motion; never move the real hit target far from the pointer |
| Mobile bottom nav / sheet | Fixed bar with `env(safe-area-inset-bottom)`; sheet with snap points and drag-to-dismiss |
| Scrollspy / TOC / breadcrumbs | `IntersectionObserver` with `rootMargin` offset for the sticky header; `aria-current` |

## 4. Sections, bento grids, feature blocks

Acceptance: logical narrative (need → mechanism → evidence → objections → action), varied composition and density within one system, features shown working rather than as interchangeable icon cards, real proof with context, accessible structure (headings in order).

- Bento: CSS Grid `grid-template-areas`, one dominant cell (at least 2× the others) showing the feature working, supporting cells asymmetric in size and density, Subgrid for cross-card alignment, nested radii (`R_outer = R_inner + padding`), each card hosting a live, self-contained micro-animation of a real feature; cursor spotlight on fine pointers only. A row of identical cards (icon, title, sentence) fails the anti-slop check; so does a card whose content fills well under half its area.
- Section rhythm: alternate density and width (full-bleed set piece → single large statement in a narrow measure → dense bento → wide figure). Section padding via `clamp(3rem, 8vw, 8rem)`. On expressive pages the scroll plan sets which sections are scenes and which rest (`scroll-scenes.md` §1).
- Animated beams / connectors: SVG paths with `stroke-dashoffset` + gradient; one per diagram.
- Logo cloud / marquee: duplicated track, CSS `translateX(-50%)` keyframes, `mask-image` fade edges, pause on hover and off-screen; respects 2.2.2 (pause control if >5 s and informative).
- Section headline: display size in the display face, `text-wrap: balance`, in as many lines as the words need (`clamp()` size, no forced `nowrap`). A small headline in a narrow left column beside empty space is the generated look.
- Playable instrument: a piece of the product the visitor operates, with drag, scrub, or input driving computed output and a live readout on labeled sample data. Use a real range input or arrow keys for the keyboard path, and make it work by touch. It belongs on a page that sells a tool, in its own section (`SKILL.md` §2); a looping demo is not a substitute.
- Pricing: choose the form from the offer, open three real components of that form, and build from one of them. Find more with `21st search "pricing section" --type component --limit 20 --json`; open each `livePreviewUrl` and look at it running before `21st get <id>`.

  | Offer | Form | Start from |
  |---|---|---|
  | One product with a quantity, or hardware plus a yearly plan | Calculator: quantity control, one large total that updates, what is included beside it | 28176 Volume Pricing Card, 28378 Seat-Based Pricing Slider, 27098 ROI Pricing Calculator |
  | One plan with add-ons | Wide plan card with a side card for add-ons | 27100 Pricing With Usage Slider |
  | Two to four tiers | Tiers with one emphasized and a billing toggle | 43206 Marketing Pricing, 47823 Pricing Interval, 6247 Pricing Section |
  | The bill itself is the argument | Itemized receipt | 26309 Receipt Pricing |

  Keep the component's spacing, hierarchy, and interaction; replace its tokens, type, figures, and copy. Record it under Section sources in `design/PLAN.md`, and put the built section beside the reference shot before calling it done: the built one looks at least as finished. When 21st.dev is unavailable, Impeccable leads the section. Keep monthly/yearly toggle with `layoutId` pill, NumberFlow prices, and "save 20%" badge where they apply; billing periods, limits, and exclusions stated. The same sourcing applies to other standard components (FAQ, comparison, testimonials, footer).
- FAQ: `<details name>` + `interpolate-size` or `grid-template-rows: 0fr→1fr`; chevron rotates; answers real objections.
- Comparison tables readable on mobile (stacked or scrollable with sticky first column).

## 5. Lists, pagination, data

| Pattern | Build |
|---|---|
| Infinite scroll | `IntersectionObserver` sentinel + `useInfiniteQuery`; keep a "Load more" button for keyboard/SEO; restore position on return; keep footer reachable |
| Virtualized lists | TanStack Virtual / Virtuoso; preserve focus, selection, find-in-page alternatives |
| Classic pagination | Current page, nearby pages, prev/next, disabled states, total when known; page/filters/sort/size in URL (nuqs); prefetch next page on hover/viewport |
| Skeleton → content | Skeleton matches final layout; show only if load >~300 ms; crossfade with `AnimatePresence`; no endless shimmer |
| Optimistic updates | React 19 `useOptimistic` / TanStack mutations with visible rollback and retry context |
| Reorder / drag-drop | dnd-kit, Pragmatic drag and drop, Motion `Reorder`; non-drag alternative required (WCAG 2.5.7) |
| Filters with animated layout | Motion `layout` + `AnimatePresence mode="popLayout"`, or View Transitions on DOM update |
| Tables | TanStack Table, sticky header, `tabular-nums`, row hover, column resize with keyboard alternative; virtualize over ~200 rows |
| Empty / error / zero states | Illustration (SVG/Lottie), one-line explanation, primary action; never bare "No results"; retries near the failed content |

## 6. Cards, images, media

| Pattern | Build |
|---|---|
| Hover lift | `translateY(-2px)` + shadow pseudo-element cross-fade, 150–200 ms ease-out |
| 3D tilt | pointer offset → `rotateX/Y` max ~12°, `perspective(1000px)`, `transform-style: preserve-3d`, glare via radial gradient at the pointer; spring back on leave; fine pointer only |
| Spotlight / border glow | `surfaces-and-materials.md` §8 |
| Image reveal on scroll | `clip-path: inset()` or scale 1.15→1 inside `overflow: hidden`, `view()` timeline, once |
| Image hover distortion / ripple | WebGL displacement (OGL, curtains.js, Codrops hover-effect); poster fallback |
| Expand card → detail | View Transitions, Motion `layoutId`, or GSAP Flip (`absolute: true`, `nested: true`); enable heavy content after the transition settles |
| Before / after | `<input type="range">` + `clip-path` |
| Gallery / lightbox | PhotoSwipe or `<dialog>` + View Transition; preserve captions, dimensions, keyboard exit, focus restore |
| Glass / liquid glass | `surfaces-and-materials.md` §6; refraction sparingly |
| Flip card | `rotateY(180deg)` + `backface-visibility: hidden` |

Images: AVIF default (WebP fallback), `srcset`/`sizes`, `<picture>` art direction, `loading="lazy"` below the fold only, `decoding="async"`, width/height set, LQIP/ThumbHash placeholders. Choosing, cropping, moving and crediting photographs: `photography.md`.

## 7. Overlays, forms, feedback

| Pattern | Build |
|---|---|
| Modal | `<dialog>` + `@starting-style`; scale 0.96→1 + fade; 200 ms enter / 150 ms exit; `inert` background (automatic with `showModal()`); focus restored to trigger on close; label it |
| Drawer / bottom sheet | Snap points, drag-to-dismiss with velocity threshold, background `scale(0.92–0.96)` + radius increase, `cubic-bezier(0.32, 0.72, 0, 1)`; logarithmic rubber-band past limits; explicit dismiss control; safe areas and keyboard |
| Toasts | Sonner pattern: stacked with scale 1 − 0.05·i and 10–11 px offsets, fan out to ~70 px on hover, swipe to dismiss, promise states, `aria-live="polite"`, max 3–4 visible; never the only record of a critical failure |
| Tooltips / popovers | Base UI / Radix with delay, `@starting-style` fade + 4 px slide; or `popover` + anchor positioning; keyboard-triggered equivalent; no essential info hover-only |
| Inline validation | Validate on blur, re-validate on input after first error; 300 ms shake only for hard errors; success check animates in; errors linked via `aria-describedby`; summary links to fields |
| Inputs | Persistent labels, correct `type`/`inputmode`/`autocomplete`, paste and password managers allowed, show-password control |
| Multi-step forms | Progress with `layout` transitions, directional slide, state persisted in URL/localStorage, earlier steps revisitable |
| Buttons | Press `scale(0.97)` 100 ms; loading spinner replaces label **without changing width** (reserve width, swap content with opacity); success morphs into a check; width morph via measured `width` is acceptable once per click, not per frame |
| Toggles / checkboxes | Spring thumb (`linear()` easing), SVG check path draw |
| Destructive actions | Confirmation proportional to impact; undo when feasible |
| Copy / share / celebrate | Clipboard API + "Copied" morph; confetti only for meaningful milestones, once, reduced-motion aware |
| Cookie / consent | Slide from bottom with `@starting-style`; never blocks LCP; privacy-preserving default |

## 8. Cursor, background, ambient

- Custom cursor: `cursor: none` + damped follower (`damp()` λ≈14 or `quickTo`), invert/text modes on link hover; experiential sites only; disabled on touch and reduced motion; never on apps.
- Grain overlay: 2–4% fixed pseudo-element or tiled PNG.
- Dot/grid backgrounds with radial `mask-image` fade.
- Ambient blobs: 2–3 blurred gradients drifting on 20–40 s keyframes; `will-change: transform` on those only.
- Theme switch: `light-dark()` tokens + View Transition circular reveal from the toggle.
- Procedural UI sounds (Web Audio oscillators, 8–20 ms ticks): opt-in only, muted by default, never on hover for the whole page.

## 9. Footer

Big type or marquee, sticky-reveal footer (`position: sticky; bottom: 0` under content with higher z-index), local time, link hover underlines, back-to-top with smooth scroll, and the real navigation/support/legal/identity paths the business needs.

## 10. Mobile-specific rules

Touch targets ≥44×44 pt (iOS) / 48×48 dp (Android) for primary controls (WCAG AA minimum is 24×24 CSS px; see `performance-a11y.md`), thumb-zone navigation (bottom tabs, sheets), `env(safe-area-inset-*)`, `100dvh`, `interactive-widget=resizes-content`, `touch-action: manipulation`, `overscroll-behavior: contain` on drawers, `-webkit-tap-highlight-color: transparent`, gestures interruptible and velocity-aware, skeletons and optimistic UI matter more on mobile networks, separate hero crop. For native apps (SwiftUI, Compose, Reanimated 4 + Gesture Handler, Flutter/Impeller): UI-thread animation, interruptible springs, shared-element transitions, haptics on snap points, Reduce Motion and Dynamic Type respected, predictive back on Android.
