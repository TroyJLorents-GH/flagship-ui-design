<p align="center">
  <img src=".github/header.svg" alt="flagship-ui-design" width="760">
</p>

<p align="center">
  <b>flagship-ui-design</b><br>
  A Claude skill for designing, building and reviewing web UI at award level: real photographs, a concept the business owns, and purposeful scroll motion.
</p>

---

## What it does

Most generated pages look the same: a headline on one side, a mockup on the other, a drawn or rendered scene where a photograph should be, cards that fade up on scroll. This skill is built to stop that. It splits every job into one of two kinds of surface and holds each to a different bar.

| Surface | Examples | What the skill requires |
|---|---|---|
| **Expressive** | Landing, launch, marketing, portfolio, experiential | Real photographs chosen before the layout, a hero whose first scroll shows more of its picture, pins only where the content benefits from a sustained view, standard sections built from 21st.dev components, an Impeccable review, and a working piece of the product where the page sells a tool |
| **Quiet** | SaaS apps, dashboards, docs, checkout, settings | Craft in states, speed and recovery. Motion stays small and purposeful |

Both kinds share the same ground rules: performance, WCAG 2.2, honest states, one ticker, transform-only animation, and a reduced-motion version of every moving part.

## Install

With the [`skills`](https://github.com/vercel-labs/skills) CLI:

```bash
npx skills add TroyJLorents-GH/flagship-ui-design -g
```

- `-g` installs at user level, so the skill works in every project on that machine.
- The CLI then asks which agents to install for: Claude Code, Codex, OpenCode, Cursor and the others it supports. Tick each one you use.
- Codex, OpenCode and other agents that read the shared `~/.agents/skills` folder get one copy there. Agents with their own folder, such as Claude Code (`~/.claude/skills`), get a link to it.

To name the agents up front and skip the prompt, repeat `-a`:

```bash
npx skills add TroyJLorents-GH/flagship-ui-design -g -a claude-code -a codex
```

This repository is private, so the machine must already be signed in to GitHub with access to it (Git credentials, the GitHub CLI, or SSH). No token is pasted anywhere.

Restart the agent, or open a new session, so the skill is listed.

## Update

Pull the latest version on any machine where it was installed with `npx skills add`:

```bash
npx skills check                          # list skills with updates waiting
npx skills update flagship-ui-design -g   # update this skill only
npx skills update -g                      # update every global skill
```

Then restart the agent or open a new session; a running session keeps the version it loaded.

`update` only tracks installs made with `npx skills add`. A copy placed in `~/.claude/skills` by hand is not tracked: run the install command above once on that machine, and later updates work from then on.

Check that a machine has the newest version by comparing `SKILL.md` with the one on GitHub, not by the folder's date. Windows shows a folder's date from when files were last added or removed inside it, so an updated skill can still show an old folder date.

## Use

Ask for the work in plain words. The skill triggers on requests like these, even when the word "design" never appears:

- "Build a launch page for a payments API."
- "This page looks generic. Make it premium."
- "Add a scroll-driven section that shows how routing works."
- "Review this dashboard for accessibility, performance and reduced motion."
- "Give this pricing section better type and one real interaction."

In Claude Code you can also call it by name: `/flagship-ui-design`.

Requests for a hero on its own go to the separate `hero-design` skill when it is installed. Without it, the skill falls back to `references/hero-and-direction.md`. Full pages stay here.

## How it fits together

<p align="center">
  <img src=".github/architecture.png" alt="Architecture of the flagship-ui-design skill: a UI request triggers SKILL.md, which hands heroes to hero-design, loads the Pictures, Structure & feel, Motion & GSAP and Design & QA references on demand, calls outside tools (Unsplash, 21st.dev, Impeccable, Refero, Mobbin, optional image generation, Blender), and verifies with check-plan.mjs, photo-sheet.mjs, audit-ui.mjs and scroll-walk.mjs" width="100%">
</p>

Only `SKILL.md` is read up front. The references load when a task needs them. The source is [`.github/architecture.html`](.github/architecture.html).

When revisiting a plan made with an earlier version, use [the current template](assets/page-plan.md) to add the subject and headline position of each study, identify the direction that tests the reference, and document the source and review of each pin. Record only the checks you actually ran.

## What is inside

| Path | Contents |
|---|---|
| `SKILL.md` | The skill: evidence and medium before layout, the scroll plan, hero constructions, direction and tokens, build order, stack ladder, intake, non-negotiables, the tells and their fixes, verification |
| `references/photography.md` | Finding, choosing, cropping, moving and crediting photographs: the shot list, Unsplash searches, the set, room for the headline, scroll treatments, a product composited into a real photograph, what a photograph may claim |
| `references/concept-figures.md` | Figures for products nobody can photograph, and the rules for an illustrated style when the brief asks for one |
| `references/` | Deeper guides loaded only when needed: motion system, signature-motion catalog, scroll and 3D, page patterns, hero and direction, surfaces and materials, stack selection, performance and accessibility, quality bar, tool integrations |
| `references/page-structure.md` | Eight page structures and what each forbids, plus a cross-project build log: a new build is checked against every logged build on six points |
| `references/feeling-curve.md` | A one-line-per-section feeling curve written before building, one peak, an ending that resolves, and a cold feel check after the build |
| `references/scroll-scenes.md` | The scroll plan, sixteen scene devices with components to start from, the scene recipe, reading rules, phones, and what the walk's flags mean |
| `references/gsap-explorer/` | GSAP plugin notes, use-case routes and nine complete showcase effects |
| `references/gsap-plugin-playbook/` | Per-plugin playbook: SplitText, Flip, DrawSVG, MorphSVG, MotionPath, Observer, ScrollSmoother, Draggable and more |
| `assets/motion-lab-reference.html` | A single-file motion lab with more than twenty working sections. Open it in a browser to see each effect run |
| `assets/design-brief.md`, `assets/tokens.css` | A brief template and a starting token set |
| `assets/page-plan.md` | The plan each expressive build keeps beside the page: evidence, pictures, hero, 21st.dev section sources, scroll plan, named motion, the Impeccable review, rounds |
| `assets/scene-runtime.js` | A small sticky-scene runtime: pinned stages, smoothed progress, copy that switches instead of scrubbing, sideways rails, reduced motion. No dependencies |
| `scripts/check-plan.mjs` | Checks the three subject and headline combinations, their paired renders, the reference test, selected hero, section evidence and sources for pins. At handoff, checks reviews of each pin and boundary, the final comparison and the review rounds. |
| `scripts/photo-sheet.mjs` | Draws every candidate photograph at its desktop and phone crop with the headline area outlined, and measures the pixels kept, type contrast, busyness, and how the chosen set matches |
| `scripts/audit-ui.mjs` | A static scan for motion and accessibility anti-patterns |
| `scripts/scroll-walk.mjs` | A Playwright walk that screenshots every section, pinned spans included, builds a contact sheet, and flags a hero the scroll barely changes, text that is half-faded where a reader stops, pins that hold still, drawings that finish after the reader has passed, near-empty frames, and horizontal overflow |

## Static scan

```bash
node scripts/audit-ui.mjs <dir>
```

The scan matches text. It cannot see what triggers an animation, so treat its findings as lines to look at, not verdicts. For example, it reports every CSS transition on `width` or `height`, including a one-shot morph on a state change, which the skill allows.

## Scroll walk

```bash
npm i -D playwright-core
node scripts/scroll-walk.mjs --url http://localhost:3000 --out ./walk
```

It writes `frames/`, `sheet.png` and `report.json`. Run it on desktop, phone (`--width 390 --height 844`) and with `--reduced-motion`. Use `--scenes N` for the number of pins expected at that width. Omit it for a page in normal flow. Watch the scroll forward and back, then use `scenes[].stopFrames` to inspect each pin at 25%, 50% and 75%. A clean wipe with readable text can pass at any stop.

## Notes

- The sources were researched in **November 2026**. Check library versions and APIs against current docs before adopting anything.
- The references include material derived from the GSAP documentation and showcase. Keep this repository private.
