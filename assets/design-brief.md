# Design brief and motion spec templates

An expressive page build keeps its plan in `design/PLAN.md`, copied from `page-plan.md` in this folder; the brief below is for everything else and for agreeing the direction first.

Fill the brackets. Supply references and authentic content where they exist. Keep the brief short enough to read before every pass.

## Brief

```text
Surface: [landing page | experiential site | SaaS app | dashboard | docs | commerce | component]
Surface class: [expressive (scroll plan applies) | quiet (motion cap applies)]
Concept (expressive only): [one sentence: what this page shows that a competitor's could not; with photographs, the subject, the moment, and the light. Reskin test: would this page still work with another business's copy? If yes, no concept yet]
Hero construction (expressive only): [full photograph | headline over, photograph beneath | the product working | typographic monument | object on a ground; two columns with a card only when the user asks]
Hero headline alignment: [centered (the default) | left-aligned or edge-anchored, only because the user asked for it: quote the request]
Hero visual and its source: [what it shows, and where it comes from: the client's photograph | licensed photograph (id, photographer) | actual product capture | working interface | product render composited into a photograph. Never a drawn or rendered scene standing in for a real place. If the real asset is missing, say so here]
Shot list: [one sentence a photographer could work from, then one line per section: what its picture has to show, or none]
Audience: [who, expertise, device floor, context]
Primary task: [what the visitor must be able to do within seconds]
Success: [observable outcomes: comprehension, completion, time, recovery]
Stack and constraints: [framework, package manager, installed animation libs, hosting, browsers]
Preserve: [working capabilities, factual claims, existing tokens or brand]
Direction (two sentences): [e.g. Dark, near-black with a single warm accent; editorial type on a 12-column grid with a centered hero headline; glass only on the nav; motion quiet except the scenes in the scroll plan.]
References: [user's reference or relevant alternative, which move to test, which direction tests it]
Avoid: [specific mismatches: e.g. gradient text, icon-card triplets, scroll-jacking, custom cursor]
Content: [real copy and media available? what is placeholder and marked as such?]
Named motion (expressive): [hero entrance: one short timeline; scroll plan: section, device, from → to, readable stop, source for each optional pin (`page-plan.md`); micro-interactions by name (primary action, navigation, form feedback)]
Motion cap (quiet): [one hero treatment, one nav idea, 2–3 micro-interactions, no pin]
Performance budget: [LCP ≤2.5 s, INP ≤200 ms, CLS ≤0.1; JS ≤300 KB mobile; hero media limits]
Accessibility: [WCAG 2.2 AA; reduced motion composition; keyboard paths for every effect]
Verification: [the static page looked at first, both sizes; `photo-sheet.mjs` with no open warnings; scroll walks at 1440×900, 390×844 and reduced motion; hero headline centered at both viewports unless a request for another alignment is recorded above; CTA visible and clickable from first paint; every boundary, playback and reverse, 25/50/75% stops for each pin, under reduced motion: content readable, controls working, every chapter reachable; scrollWidth === innerWidth at 390 and 320; clipped/colliding text; dead space in cards; then audit script and the perf/a11y protocol]
```

## Motion spec (per animation)

```text
Element: [what moves]
Communicates: [why it moves: origin, relationship, feedback, hierarchy]
Trigger: [load | scroll (range) | hover | press | state change | route]
Primary actor / secondary follower / static anchor: [...]
Timing: [duration + ease] or [spring: visualDuration, bounce] ; stagger [ms, from]
Properties and owner: [transform/opacity only; CSS | GSAP | Motion; nothing else writes them]
Interruption: [retarget from current position/velocity; reverse on cancel; repeated activation]
Cleanup: [revert/kill/dispose on unmount or route change]
Reduced motion: [what remains: fade only / instant state / static frame]
Cost: [layers promoted, blur area, DPR cap, when paused]
```

## Six-layer prompt for a motion or 3D component

```text
1. CONTEXT & MEDIUM: [e.g. Next 16 + GSAP 3.15 ScrollTrigger; or Three r18x WebGPURenderer + R3F; or CSS only]
2. SPATIAL & CAMERA SPEC: [projection, focal length, start → end positions, target]
3. ACTOR HIERARCHY: [primary motion; secondary reaction + delay; static anchors]
4. TIMING & PHYSICS: [durations, stagger, eases or spring params, scrub buffer]
5. PERFORMANCE BUDGET: [draw calls, DPR cap Math.min(dpr, 2), asset sizes, cleanup via gsap.context()/dispose()]
6. A11Y & REDUCED MOTION: [behavior under prefers-reduced-motion; keyboard path; text stays in DOM]
```

## Review output template

```text
Direction check: [does the page have one direction? where does it leak?]
Pictures and motion check (expressive): [does the first viewport read as a template? is the picture this business's own place, product, or surface? do the photographs belong together? does the first scroll show more of the hero picture? which device does each scene use?]
Hero headline and visual: [centered, or left-aligned by the user's request (quote it); is the hero visual a photograph, a capture, or a working surface, and is it credited and sharp?]
Top findings by user impact:
1. [task completion / recovery] — [finding] — [fix]
2. [accessibility / performance] — [finding] — [fix]
3. [visual craft / motion] — [finding] — [fix]
Anti-slop tells present: [list or none]
Verified: [what was actually tested, on what, with what]
Not verified: [what remains]
```
