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
- Reference: [user's example, or a relevant alternative if none was supplied, and the specific visual move to test]

## Art direction

Use the same facts and action in three paired compositions. Change the subject or the headline position in each. Reuse the same labels for the same subject and position. A new crop, scale or palette alone does not count. Describe how the reference works in the composition that tests it. Start one decision with `Chosen` and reuse that pair under Hero.

- Reference test: [exact direction name]

| Direction | Subject | Headline position | Composition and hierarchy | Desktop 1440 | Phone 390 | Decision |
|---|---|---|---|---|---|---|
| [one] | [what is shown] | [anchor] | [treatment] | [path] | [path] | [reason] |
| [two] | [what is shown] | [anchor] | [treatment] | [path] | [path] | [reason] |
| [three] | [what is shown] | [anchor] | [treatment] | [path] | [path] | [reason] |

## Pictures

The photographic brief in one sentence: [place, season, weather, light, distance, era]

For pictures of a place, record the location evidence under Source or in the register. Check landmarks against the claimed location and compare interiors and lighting as a set (`references/photography.md` §4).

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

One row per section, hero first. Enter `0` in Pinned for normal flow and `none` for a section that rests. A page can have zero pins. For each pin, identify the actual footage, frames, matched stills, process, interface or data that changes on stage. See `references/scroll-scenes.md` §1.

- Smoothing: [ScrollSmoother with ScrollTrigger pins, or Lenis with scene-runtime]

| # | Section | Length (screens) | Pinned (screens) | Device | What changes (from → to) | Readable stop | Handoff to the next section | Pin source |
|---|---|---|---|---|---|---|---|---|
| 1 | Hero | [length] | 0 | [device] | [from → to] | [copy on screen at any stop] | [what carries over the edge] | — |
| 2 | [section] | [length] | 0 | [device or none] | [from → to] | [copy on screen at any stop] | [what carries over the edge] | — |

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

## Pin review

At handoff, add one row per pin using its scroll plan number. Omit this section when there are no pins. Watch the movement first. At each stop check the edge, subject and readability. An intentional split with a clean edge and readable text passes. Record phone differences or how the section works in normal flow.

| # | Forward and reverse | 25% | 50% | 75% | Phone | Reduced motion |
|---|---|---|---|---|---|---|
| [#] | [what moved] | [observation] | [observation] | [observation] | [three stops or alternate layout] | [content and controls] |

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
