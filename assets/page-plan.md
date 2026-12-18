# Page plan: [project]

Copy this file to `design/PLAN.md` beside the page and fill every bracket. `node scripts/check-plan.mjs design/PLAN.md` passes before page markup is written; add `--stage ship` before handoff.

## Evidence

- The visitor decides: [whether to ...]
- They need to see: [what would convince them]
- We can show: [supplied photographs, screens, facts; what is missing]
- Concept: [one sentence: what this page shows that a competitor's could not]
- Structure: [name from page-structure.md]
- Peak: [section] because [what happens there]

- Brand: [wordmark, type detail, palette and photographic or material direction]
- Reference: [user-selected example or relevant alternative and the trait being compared]

## Art direction

For expressive pages, render three different still compositions. Start one decision with `Chosen` and explain why the others fall short. Reuse the selected paths under Hero.

| Direction | Composition and hierarchy | Desktop 1440 | Phone 390 | Decision |
|---|---|---|---|---|
| [one] | [treatment] | [path] | [path] | [reason] |
| [two] | [treatment] | [path] | [path] | [reason] |
| [three] | [treatment] | [path] | [path] | [reason] |

## Pictures

The photographic brief in one sentence: [place, season, weather, light, distance, era]

One row for each section. The register with sources, crops and credits is `design/photos.json`; `scripts/photo-sheet.mjs` draws it.

| Section | Medium | What it shows | Source |
|---|---|---|---|
| Hero | [photograph, composite, screen, render, type] | [what is in it] | [photo id, file, or live interface] |
| [section] | [medium, or none] | [what is in it] | [source] |

## Hero

| Field | Answer |
|---|---|
| Construction | [from SKILL.md §3, and why this picture asks for it] |
| First scroll | [from → to, described as a picture] |
| Components opened | [id: what was taken from it; id: what was taken from it] |
| Static comp 1440 x 900 | [path to a screenshot taken before any motion] |
| Static comp 390 x 844 | [path to a screenshot taken before any motion] |
| Critique | [the largest problems found in the comp, and the fix made for each] |
| Headline alignment | [centered, or the user's request quoted] |

## Section sources

One row for each standard section on the page: pricing, FAQ, steps, comparison, testimonials, closing CTA, footer. Pricing opens three components, the others two. Look at each one running (`livePreviewUrl` in `21st search ... --json`) before choosing, and save a screenshot of the chosen one.

| Section | Opened on 21st | Built from | Kept from it | Changed for this page | Reference shot |
|---|---|---|---|---|---|
| Pricing | [id: what it does well; id: what it does well; id: what it does well] | [id] | [layout, hierarchy, interaction] | [tokens, type, figures, copy] | [design/refs/pricing-id.png] |
| [FAQ] | [id: what it does well; id: what it does well] | [id] | [kept] | [changed] | [design/refs/faq-id.png] |

## Scroll plan

One row per section, hero first. Devices and rules: `references/scroll-scenes.md`. Use `none` for a section that rests.

- Smoothing: [ScrollSmoother with ScrollTrigger pins, or Lenis with scene-runtime]

| # | Section | Length (vh) | Pinned (vh) | Device | What changes (from → to) | Readable stop | Handoff to the next section |
|---|---|---|---|---|---|---|---|
| 1 | Hero | [0] | [0] | [device] | [from → to] | [copy on screen at any stop] | [what carries over the edge] |
| 2 | [section] | [0] | [0] | [device or none] | [from → to] | [copy on screen at any stop] | [what carries over the edge] |

## Named motion

| Effect | Communicates | Trigger | Timing | Owner | Reduced motion |
|---|---|---|---|---|---|
| [name] | [why it moves] | [load, scroll, press] | [duration and ease] | [CSS, GSAP, Scenes] | [what remains] |

## Final comparison

- Reference result: [same reference, what matches and the visible gap on desktop and phone]
- Length review: [measured screens and what earns any additional length]

Check every adjacent pair in scroll plan order. Number each boundary with the preceding row's number.

| After # | Desktop stop and reverse | Phone stop and reverse | Reduced motion |
|---|---|---|---|
| 1 | [observation] | [observation] | [observation] |

## Rounds

Each round is a folder of scroll walks (`desktop`, `mobile`, `reduced`), read by eye, then fixed, then shot again.

| Round | Folder | What was wrong | What changed |
|---|---|---|---|
| 1 | [design/shots/round-1] | [defects seen in the sheets and flags] | [edits] |
| 2 | [design/shots/round-2] | [defects seen in the sheets and flags] | [edits, or none needed] |

## Design review

Impeccable `critique` run on the built page after round 1, and the repairs made from it; one row for each finding. Save its report beside the plan.

- Report: [design/critique.md]

| Finding | Where | Fix made |
|---|---|---|
| [the most serious finding] | [section] | [edit] |

<!-- A flag that stays on purpose gets one line here, outside the table:
Accepted: <flag> because <reason a visitor would agree with>
-->
