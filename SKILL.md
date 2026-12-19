---
name: flagship-ui-design
description: "Design, build, or review user-facing web UI at award level: landing and launch pages, portfolios, experiential sites, SaaS apps, dashboards, docs sites, and UI components, with a product-specific concept and signature motion. Use whenever the user asks for a website, web page, page section, UI component, visual redesign, polish pass, better fonts, 'make it premium / Awwwards / less generic / less AI-looking / not AI slop', web animation, GSAP, scroll animation, smooth scroll, micro-interactions, or a UI review or audit (performance, WCAG 2.2, reduced motion, slop patterns), even if they never say 'design'. Hero-only requests go to hero-design; full pages stay here. Not for backend-only work, APIs, databases, or reviews of system architecture."
---

# Flagship UI Design

There are two kinds of surface, and almost every rule here branches on which one you are building.

**Expressive surfaces** (landing, marketing, launch, portfolio, experiential): a visitor is deciding whether to trust a business. The page should look as if that business hired a photographer, an art director, and a careful front-end engineer: real pictures of the real thing, type with conviction, standard sections that look finished, and scrolling that carries the visitor through it without getting in the way.

**Quiet surfaces** (SaaS apps, dashboards, docs, reading, checkout, settings): the craft is in states, speed, and recovery. One hero treatment at most, one navigation idea, two or three micro-interactions.

Performance, accessibility, honest states, one ticker, and compositor-only animation hold on both. Versions and APIs here were checked in **November 2026**; verify against current docs before adopting anything.

## 1. Evidence first

Begin with the visitor's decision. Write down three things: what they need to see before they believe this business, what the business can actually show them, and the one action that follows.

Choose the medium for each section from what the brief says:

| The brief describes | Show |
|---|---|
| A place, a service, food, a craft, people at work, anything a camera could stand in front of | **Photographs.** The client's own first, then licensed ones. Read `references/photography.md` before any layout |
| Motion itself is evidence, such as a process or moving through a building | A licensed or supplied continuous shot, with a complete still poster. Verify the real sequence, location, grade, mobile framing and rights. Get approval before generating footage and disclose its provenance |
| A physical product that has been photographed | Those photographs |
| A physical product nobody has photographed yet | A photograph of the place it is used, with only the product rendered and composited in |
| How something is built, or what is inside it | A render or cutaway that the scroll takes apart |
| Software people look at | The real screen, or a working piece of the interface on labeled sample data |
| An API, a protocol, a developer tool | Real code, output, or a trace |
| Advice, contracts, a calculation, with nothing to see | Type, real figures, and white space |

An illustrated world is a choice the brief makes, for a children's brand or a deliberately drawn identity. `references/concept-figures.md` covers that, and products with no physical form.

**The concept** is one sentence: what this page shows that a competitor's page could not. With photographs it is a choice of subject, moment, and light. With software it is the one thing the visitor gets to watch happen or do. Test it by swapping in another company's copy; if the page still works, there is no concept yet.

**Structure and feeling.** Pick the page's structure from `references/page-structure.md`, read the build log it describes, and avoid making a sibling of a recent build. Write the feeling curve from `references/feeling-curve.md`: one line per section, one peak, an ending that rests.

## 2. Scrolling

Read `references/scroll-scenes.md` before filling the scroll plan in `design/PLAN.md`.

1. **The page scrolls smoothly and moves with the visitor.** One smoothing layer on fine pointers: ScrollSmoother with ScrollTrigger pins, or Lenis with the sticky runtime.
2. **The hero answers the first scroll.** On a photograph that is usually a slow push toward a detail, or the picture opening to the full screen. Start visibly within the first 200 px. Let the opener scroll away if the move reads while its subject is visible.
3. **Pin when the visitor benefits from seeing a change in place.** Name the footage, rendered frames, process, interface, data or matched photographs that supply the change. Give a strong sequence room to unfold. When the story reads better in normal flow, the whole page can flow.
4. **Vary the second half.** Change scale, rhythm or the relationship between text and image. Let a later scene carry the peak when it has something to show.
5. **Everything else is an ordinary section.** A large sharp photograph, a price, a form, or a list of answers needs no scroll effect. Entrances play once on a timer and finish before the section reaches the middle of the screen. Pricing, FAQ, and forms never depend on scroll position.

Let the content set the number of scenes. Review any travel beyond twelve screens. A visitor who came for the price reaches it from the navigation at any time.

**Micro-interactions**: the primary action, the navigation, and form feedback each get one considered response, sharing one easing. Names and code: `references/signature-motion.md`, `references/gsap-explorer/INDEX.md`, and the motion lab.

**A working piece of the product** belongs on a page that sells a tool: the visitor drags, types, or toggles, and computed output changes on labeled sample data, by touch and by keyboard. It gets its own section. A control sits in the hero only when using it is what the visitor came to do, such as the search box of a search product.

Write the motion list (effect, what it communicates, trigger, timing, owner, reduced-motion version) before layout. GSAP with ScrollTrigger, SplitText, ScrollSmoother, Flip, and the rest is free; load pinned versions, for example `https://cdn.jsdelivr.net/npm/gsap@3.15.1/dist/gsap.min.js`.

## 3. The hero

For an expressive full page, **compare three still directions before animation**. Save each at 1440 × 900 and 390 × 844. Give each pair a distinct subject or headline position. Test the user's named reference in one direction, including its type placement when relevant. Judge the actual renders against the visitor's task. Respect a direction already chosen. Do this once, including when delegating the hero. See `references/hero-and-direction.md` §3. Quiet interfaces and isolated fixes keep their own scope.

Choose the picture, then compose around it. The first viewport holds a wordmark, navigation to what people look for, one picture that fills it, a headline only this business could write, one primary action, and at most one quiet text link.

| Construction | Use when |
|---|---|
| **Full photograph** | The default when a photograph exists. Edge to edge, headline centered over its quiet area |
| **Headline over, photograph beneath** | The best photograph has no quiet area. The headline is centered on the page's ground, the photograph runs edge to edge under it and opens to full screen on the first scroll |
| **The product working** | Software. The live surface fills the width, already in a believable state |
| **Typographic monument** | The sentence is the asset: 10–16 vw letterforms fill the viewport |
| **Object on a ground** | One physical product with a superb photograph or render, shown larger than the visitor expects |

- **Center the final headline by default** unless the user asks otherwise. An offset study can test a reference without changing the approved alignment.
- **Type over a picture** must read on the final composite. Measure the raw crop with `scripts/photo-sheet.mjs`, then test any localized gradient across stills, intermediate frames and fallback states. See `references/photography.md` §5.
- Display type runs 64–120 px on desktop, light to medium weight, tight tracking, line height 0.9–1.0.
- The actions are visible and clickable from first paint. An entrance moves them; it never hides them.
- On a phone the picture is cropped again around its subject, not scaled down.

Two columns with a card or mockup beside the headline, and a centered headline above a floating mockup, are the standard generated layouts. Neither is used unless the user asks for it.

### Working with `hero-design`

- **Hero-only request**: invoke `hero-design` and let it run the job.
- **Full page**: invoke it for the hero before any other section is written. Hand it the product, audience, action, real copy, and supplied assets; the shot list and `design/photos.json`; the scroll plan's first row; and the rules above that it does not carry (photographs first, centered headline, actions visible from first paint). Record what comes back in the Hero table of `design/PLAN.md`: the picture and its source, static comps at both sizes taken before motion, the components opened and what was taken from each, and the problems its critique found with the fix for each.
- **Not installed**: use `references/hero-and-direction.md`.

The direction contract (`references/hero-and-direction.md` §3) is written once, by whichever skill runs the hero, and the whole page is judged against it. On an existing page, capture 1440 × 900 and 390 × 844 before touching it and again after.

### Section headlines

Set them at display size in the display face with `text-wrap: balance`, in as many lines as the words need. A small headline in a narrow left column beside empty space is the generated look at a smaller scale.

## 4. Direction and tokens

Write the direction in two sentences, taken from the photographs and the business: the light, the palette that light gives you, the voice of the type. Sample the ground, ink, and accent from the chosen pictures.

Type is chosen, not defaulted: a face for each role, from a shortlist, checked at real size with the real headline. Instrument Serif + Inter, Inter or Geist alone, Playfair or Fraunces over Inter, and Space Grotesk are the saturated defaults. Procedure: `references/hero-and-direction.md` §5.

Encode it as tokens: color roles in OKLCH, a 4/8 px spacing scale, nested radii, two or three shadow layers, named durations and eases. `assets/tokens.css` is a starter. Look at two or three real sites in the category through Refero or Mobbin, then diverge deliberately.

## 5. Build order

The numbered plan, paired mockups and `check-plan.mjs` apply to expressive full pages. For quiet surfaces, individual components or a focused repair, check the affected interface, states and accessibility at the relevant widths.

1. Brief, existing assets, before-captures.
2. `design/PLAN.md`, copied from `assets/page-plan.md`: evidence, concept, structure, feeling curve.
3. Shot list, search, `design/photos.json`, `photo-sheet.mjs`, chosen set.
4. Hero with `hero-design`. Record the three stills at both sizes, the chosen pair and the direction contract. Review the opening and next two sections together before adding motion.
5. Standard sections sourced from 21st.dev, scroll plan, motion list. `node scripts/check-plan.mjs design/PLAN.md` passes.
6. The whole page static, at both sizes, with real copy. Look at it. It should already be worth showing.
7. Every component state.
8. Scenes, one at a time, each walked at both sizes before the next. Then micro-interactions.
9. Scroll walk, Impeccable `critique`, repairs, another walk. `check-plan.mjs --stage ship` passes.

**Standard sections are built from real components.** Pricing, FAQ, steps, comparison, testimonials, and the closing action each start from 21st.dev. Search, look at the candidates running (`livePreviewUrl`), open them with `21st get <id>` (three for pricing, two for the others), build from one, and record the row under Section sources with a screenshot of the reference. `references/page-patterns.md` §4 says which pricing form suits which offer. When 21st.dev is unavailable, Impeccable leads that section.

**Impeccable** reviews the built page: load the `impeccable` skill, run `critique` on the whole page, save the report as `design/critique.md`, fix what it found, and fill the Design review table.

## 6. Stack ladder

Platform first (CSS transitions, `@starting-style`, View Transitions, scroll-driven animations, `<dialog>`, `popover`), a library second (GSAP for timelines, scroll, and SVG; Motion for React/Vue component state), a custom engine last (Three.js/R3F, OGL, shaders). Never add a second engine for a job the installed one does; never migrate frameworks unasked. Tables: `references/stack-selection.md`.

## 7. Intake

Answer these from the request and the project. Ask only when the answer changes the architecture; otherwise state the assumption and proceed.

| Question | Why it matters |
|---|---|
| Expressive or quiet surface | Decides how much motion and art direction the page carries |
| What photographs, screens, and footage exist | Decides the medium for each section (§1) and what the client should shoot |
| What is true and can be claimed | Customers, numbers, staff, premises, and integrations are stated only when the client supplied them |
| Existing stack and installed animation libraries | Use what is there |
| Audience device floor | Mid-range Android on 4G for public sites |
| The visitor's primary task | Hero, navigation, and action exist to make it obvious |

| Request | First move |
|---|---|
| "Make it look premium / less generic / less AI" | Look at the pictures first: replace drawn or generated scenery with photographs (§1), then the hero (§3), then the standard sections (§5) |
| "Add animations" / "make it feel alive" | Expressive: the scenes in §2. Quiet: one hero treatment, one navigation idea, two or three micro-interactions |
| "Add smooth scrolling" | Expressive pages: §2. Apps, docs, and dashboards keep native scroll |
| "Copy this site" / inspiration URL | Take direction, tokens, and one or two patterns; never palette, type, and layout together |
| "Make the hero pop" / any hero-only request | Invoke `hero-design` (§3) |
| "The fonts look generic" | `references/hero-and-direction.md` §5 |
| "Review / critique this UI" | `references/quality-bar.md`, ordered by user impact, findings with fixes |
| "Why is it janky" | Single-ticker check, layout-property check, DPR cap, scroll-handler reads, then a throttled trace |
| "It needs to be accessible" | `references/performance-a11y.md` §5, reduced-motion composition, keyboard pass |

## Non-negotiables

1. **Animate only `transform`, `opacity`, and sparingly `clip-path`/`filter` on any continuous path.** Cross-fade a pseudo-element for shadow motion; use `grid-template-rows: 0fr → 1fr` or `interpolate-size` for height; use FLIP for layout changes. A one-shot width morph on a state change is fine.
2. **One owner per animated property, one ticker per page.** Lenis, GSAP, and Three.js share `gsap.ticker`.
3. **Reduced motion is its own composition.** Remove parallax, pinning, large travel, loops, and camera moves; keep short fades, every state change, and all content.
4. **Motion never delays input or reading.** Presses answer within 100 ms. Headline, navigation, and action work before any intro finishes. No preloader. Text that has finished entering stays still.
5. **The useful page loads without the decoration.** Posters before video or 3D; no lazy-loading on the hero picture or inside a pinned scene; dimensions reserved for all media.
6. **Keyboard, focus, and semantics survive the effect.** Real elements, headings in order, visible focus, a way through and out of every pinned scene.
7. **Every effect has a cleanup owner.**
8. **Honest states and honest claims.** Success means it succeeded. No invented customers, figures, staff, premises, testimonials, or screens, and no photograph presented as one of those (`references/photography.md` §8).

## The numbers

Starting points, tuned by travel, frequency, and platform.

| Element | Enter | Exit | Notes |
|---|---|---|---|
| Hover, color, press | 100–150 ms | same | press scale 0.97 |
| Tooltip, toggle, checkbox | 150 ms | 100 ms | 4–6 px plus fade |
| Dropdown, popover, menu | 150–200 ms | 100–150 ms | scale from 0.95 at the anchor |
| Modal, drawer, sheet | 200–300 ms | 150–200 ms | scale 0.96 → 1 or slide |
| List add, remove, reorder | 200–300 ms | 150 ms | stagger 20–40 ms |
| Route or view transition | 250–400 ms | 150–250 ms | crossfade or shared element |
| Reveal in normal flow | 500–800 ms | | 24–40 px, once |
| Hero entrance | 1.0–1.6 s total | | headline legible by 0.6 s |
| Photograph zoom in a scene | scale 1 → 1.08–1.25 | | limited by the pixels left after the crop |
| Pinned scene | 100–200% of the viewport; the peak 200–350% | | `scrub: true` under a smoothing layer, 0.4–0.8 without |
| Copy on a pinned stage | 250–400 ms on a timer | 150 ms | switches; never scrubbed |
| Number counters | 600–1000 ms | | `tabular-nums` |
| Marquee, ambient loops | 20–60 s | | pause control, and paused off-screen |

Easing: enter with a strong ease-out (`cubic-bezier(0.16, 1, 0.3, 1)`, `expo.out`); exit with a quick fade; move on-screen elements with ease-in-out; `linear` only under a scrub; springs where a gesture can interrupt. No bounce or elastic on large surfaces. Choreography, springs, and failure modes: `references/motion-system.md`. Glass, shadow, dark mode, grain: `references/surfaces-and-materials.md`.

## The tells, and the fix

| Tell | Fix |
|---|---|
| A drawn or rendered landscape, room, or street standing in for a real one | A photograph (`references/photography.md`); render only the product |
| Generic stock hidden under a uniform dark wash | Choose specific evidence, move type to quieter light, test a localized gradient if needed |
| Pictures that do not belong together | One shoot, or one light and season; judge them as a set on one sheet |
| Illustrated palette on a serious business: sky blue, peach, grass green, candy accent | Ground, ink, and one accent sampled from the photographs |
| Chunky storybook serif, or a giant two-word slogan filling the screen mid-scroll | A quieter face with real weights; the headline stays the headline |
| The logo's motif repeated in the buttons, the product, and the icons | Once, in the wordmark |
| A widget floating over the hero | Its own section, or nowhere |
| A hero with no way to prices, details, or contact | Navigation with the four or five things people come for |
| Two columns with a card or mockup; a centered headline over a floating mockup; pill badge, gradient headline, glow, one glassy button | §3 |
| A row of identical cards with an icon, a title, and a sentence | One large example and a plain list |
| Everything fading up, or nothing happening after the middle of the page | §2 |
| Copy half-faded where the reader stops; a drawing still finishing after the reader has passed | Copy switches on a timer; pin the drawing (`scroll-scenes.md` §3, §4) |
| Pricing drawn from scratch | Build from one of three opened 21st.dev components (§5) |
| "Unlock", "Seamlessly", "Elevate"; copy naming a position on the page | Facts only this business could state |
| Purple-to-blue gradients, glow on borders, everything `rounded-2xl`, `#111` with `#1a1a1a` cards | One accent, nested radii, hue in the darks |
| Fake testimonials, logos, metrics, or screens | Leave the space out, or mark the placeholder |
| Modal built from divs, hover-only menus, `outline: none` | `<dialog>`, click and keyboard menus, `:focus-visible` |

## Verification

Use a real browser at **1440 × 900** and **390 × 844**. Report what you saw.

1. **Look at the static page first**, top to bottom, as a stranger would. Would this business's owner be proud to send it to a customer? Name the weakest section and fix it before touching motion.
2. **Pictures.** `node scripts/photo-sheet.mjs design/photos.json` has no open warnings on chosen photographs. Check sharpness, credits, actual locations, light and interior continuity against `references/photography.md` §4.
3. **Scroll it with the wheel**, then walk it:

   ```
   node scripts/scroll-walk.mjs --url <url> --scenes N --out design/shots/round-1/desktop
   node scripts/scroll-walk.mjs --url <url> --scenes N --width 390 --height 844 --out design/shots/round-1/mobile
   node scripts/scroll-walk.mjs --url <url> --reduced-motion --out design/shots/round-1/reduced
   ```

   `N` counts planned pins at that width. Omit `--scenes` when everything flows. Watch **each pin** at normal speed, then reverse it. Pause at 25%, 50% and 75% of the pinned travel. A deliberate split passes with a clean edge and legible text. Record the movement and the stops separately under Pin review, including the phone and reduced alternatives.

   Inspect **every section boundary** at both widths and with motion reduced. Pause mid-transition, scroll back and try the controls. Look for clipped cards, credits left behind, overlapping headers, floating panels blocking the subject and unexpected blank space. Give narrow screens a complete item or a readable stack. Check failed media and fallback contrast. In the plan, record each boundary and compare the finished stills, pacing and task clarity against the same named references. State what remains weaker.

   Open the three sheets before reading the flags. `unreadable`, `deadPin`, `lateDraw`, overflow, and page errors are defects. `heroWeak` and `smallChange` are prompts to look; they measure how many pixels change, not whether the page is good. Meanings: `references/scroll-scenes.md` §7. Fix in one batch, record the round, walk again.
4. **Standard sections** beside their 21st.dev reference shots: yours look at least as finished.
5. **Composition.** No clipped or colliding text, nothing sliding under the navigation, no card that is mostly empty, no sliver between full-bleed sections. `scrollWidth` equals `innerWidth` at 390 px and 320 px.
6. **Facts.** Every price, time, count, and claim matches the brief. Nothing unavailable is listed as available.
7. **Contract.** Compare against each field of the direction contract, and on an existing page against the before-captures.
8. **Performance and accessibility.** `references/performance-a11y.md` §8: throttled scroll trace, keyboard-only pass, reflow, reduced motion with all content readable and every control working. `node scripts/audit-ui.mjs <dir>` lists lines to look at.

Distinguish what was built, what was adapted, and what was verified on which viewport. Quiet surfaces use 1 and 4–8.

## Tools

Commands and caveats: `references/tool-integrations.md`.

- **Unsplash**: licensed photographs (`references/photography.md` §2).
- **21st.dev**: `21st search`, `21st get <id>`, `21st theme <id>`, `21st logo <brand>`.
- **Impeccable**: one lead workflow per pass.
- **Refero, Mobbin**: what good sites in the category look like.
- **Blender**: a product nobody has photographed, or a cutaway.
- **Image generation (optional)**: the host's built-in image tool first; without one, offer an optional OpenAI key read from the environment and used through Impeccable's CLI. Never ask for a key in chat. Confirm before the first API-key generation; for Higgsfield and other paid generation, state the purpose, what will be made, and the cost, then wait for approval.
- **Context7**: current docs before writing library code.
- **Motion lab and GSAP playbooks**: bundled, cataloged in `references/signature-motion.md`.

## Reference map

Read the file that matches the task.

| When | Read |
|---|---|
| Finding, choosing, cropping, moving, crediting photographs | `references/photography.md`, `scripts/photo-sheet.mjs` |
| The scroll plan, the devices and where to start each one, what the walk's flags mean | `references/scroll-scenes.md`, `assets/scene-runtime.js`, `scripts/scroll-walk.mjs` |
| A hero, alone or in a page | The `hero-design` skill; `references/hero-and-direction.md` for the contract, typography, and the fallback method |
| The plan file and its check | `assets/page-plan.md`, `scripts/check-plan.mjs` |
| Pricing, navigation, sections, lists, cards, forms, footer | `references/page-patterns.md` |
| Page structure and the build log; the feeling curve and the peak | `references/page-structure.md`, `references/feeling-curve.md` |
| A product with nothing to photograph; an illustrated style | `references/concept-figures.md` |
| Named effects for an entrance, a scene, or a micro-interaction | `references/signature-motion.md`, `assets/motion-lab-reference.html`, `references/aether-lab-guide.md` |
| An effect by job or keyword ("before and after", "lightbox", "typewriter"); when to skip a plugin | `references/gsap-explorer/INDEX.md`, `references/gsap-by-use-case.md` |
| A GSAP plugin, the full API, or an ease | `references/gsap-plugin-playbook/PLAYBOOK.md`, `references/gsap-field-guide.md`, `references/gsap-eases.md` |
| Writing or reviewing animation; springs; single ticker | `references/motion-system.md` |
| Pinning mechanics, Lenis, image sequences, Three.js, Blender to web | `references/scroll-and-3d.md` |
| Tokens, color, type, dark mode, glass, shadow | `references/surfaces-and-materials.md`, `assets/tokens.css` |
| Libraries and license caveats | `references/stack-selection.md` |
| Budgets, loading, WCAG 2.2 numbers, release checklist | `references/performance-a11y.md` |
| Reviewing a page | `references/quality-bar.md`, `scripts/audit-ui.mjs` |
| A brief or motion spec to fill in | `assets/design-brief.md` |

## Handing over

For a build: the page; `design/PLAN.md` with both checks passing; `design/photos.json` with credits, and the pictures the client should replace with their own; the direction contract and where each reference was used; each scene in one sentence of what the visitor sees; what was verified and on which viewport; what is still weak. For a quiet surface, the same without the concept and scenes.

For a review: findings ordered by user impact, each with a concrete fix. For research: two or three grounded references, with what to take and what to avoid.
