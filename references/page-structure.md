# Page structure and the build log

Adapted from the structure axis in [scroll-craft](https://github.com/nateherkai/scroll-craft) (MIT), rewritten for this skill's vocabulary.

The concept (SKILL.md §1) changes what a page shows. Its structure decides what the page *is*: what a section is, what the navigation is for, how the visitor knows where they are, and how it ends. Two pages with different concepts and palettes still feel like one template when they share a structure. A build that changes only the concept and the palette is a re-skin.

Use this file on expressive surfaces, after the concept statement and before the named motion list. It has two required parts: pick a **structure**, then pass the **build-log check**. Quiet surfaces skip it; their structure follows the task.

## 1. What a structure may not override

Every structure below works inside this skill, not around it. These hold in all of them:

- The Non-negotiables, the reduced-motion composition, and the verification list.
- The hero headline is centered unless the user asked otherwise (SKILL.md §3).
- Photographs first (SKILL.md §1, `photography.md`): a structure changes how pictures are framed and sequenced, never swaps a real picture for a drawn one.
- Follow the scroll plan in `SKILL.md` §2. Reveal more of the hero on the first scroll and keep pricing, FAQ and forms in ordinary flow. The **set piece** can work in flow or hold a changing subject in place. Choose the structure to suit the evidence.
- A way to prices, details, and contact exists in every structure, even one with no bar: a margin index, a divider label, or a wordmark menu carries it.
- No fabricated proof. A structure that needs real numbers, footage, or a working product is unavailable without them.

When a structure's habit conflicts with these, these win and the structure adapts. The general move, from scroll-craft: **when a structure bans the device your set piece wants, move the set piece out of the section stack instead of breaking the structure.** A cutlist that bans pinning can still run its set piece in a persistent chrome layer driven by page scroll.

## 2. The structures

Each names what it **forbids**. The bans are the point: they stop a build drifting back to the default halfway through. Pick one; do not blend two.

### 2.1 Filmic one-shot

**Fits:** one linear argument with one arc; consumer products, launches.
**Feels like:** a film you push through, each section handing off before the last has left.
**Forbids:** visible sequence (chapter numbers, an index, a progress readout), hard cuts between grounds, chrome that implies a tool, more than one entry point.
**Nav, hero, close:** minimal fixed bar with wordmark and one CTA, full-bleed hero and a resolved closing frame.
**Set piece:** a continuous visual progression. Pin it when the source supports holding the stage.
**Burden of proof:** this is the shape every build drifts into. Choosing it means saying in the report why the other seven did not fit.

### 2.2 Chaptered editorial

**Fits:** long-form substance; a method, a founder story, research-backed products.
**Feels like:** turning pages. Intertitles between chapters, dense asymmetric spreads, hard cuts.
**Forbids:** a continuous background gradient across chapters, a full-bleed video hero, pinned crossfading type, media bleeding under body text (media sits in its own column with a caption).
**Nav, hero, close:** no fixed bar; a margin folio (chapter number and title) that updates as chapters pass. The hero is a frontispiece: a full-width photograph of the subject in its place with the centered title set in its quiet area, and the plate opens or pushes in as the first page turns. The close is a colophon with the CTA as running text, not a button island.
**Set piece:** one chapter opens into a full-width plate that transforms while its caption holds still. The other chapters' plates use other devices (a page that turns, an exposure that shifts, a pan along a spread).

### 2.3 Live surface

**Fits:** software, tools, dashboards; anything where the honest pitch is "watch what it does".
**Feels like:** operating something. Panels populate, a log fills, a selection moves.
**Forbids:** marketing chrome (wordmark-plus-CTA bar, scrims, full-bleed photography, kinetic headline stacks), and 6rem display headings inside the surface. Copy lives in the surface's own idiom: labels, empty states, status lines.
**Nav, hero, close:** the app's own chrome is the navigation. The hero is the surface already in a state, with the centered headline set above it. The close is a real input (a field, a command line, a first-run step), not a magnetic button.
**Set piece:** the surface pinned while scroll advances its state. This structure *is* the playable instrument; it must compute from real or labeled sample data, never paint a fake.

### 2.4 Continuous world

**Fits:** a journey with real geography: a supply chain, a process with physical stages, a place.
**Feels like:** moving through one space that never cuts.
**Forbids:** section boundaries, a second stage, anything scrolling *over* the canvas. Copy arrives inside the world at waypoints.
**Nav, hero, close:** the nav is a clickable map of waypoints. The hero is an establishing position in the world. The close is arrival at a place, and the CTA is an object there.
**Set piece:** the whole page; one fixed canvas, one scroll track. Built out of separate pinned sections, it reads as stop-start seams, which is a worse page, not a cheaper version. The most expensive and fragile structure: choose it only when the brief is literally travel through a place.

### 2.5 Typographic poster

**Fits:** a brand whose asset is a sentence; manifestos, agencies, one-claim launches; also the answer when there are no good assets.
**Feels like:** words arriving at wildly different scales; rhythm from scale, not motion.
**Forbids:** photographic ground, scrubbed video, cards, decorative motion.
**Nav, hero, close:** the wordmark is set at composition scale, maybe no persistent nav. The hero is one word or line at extreme scale (a real `<h1>`). The close inverts the page: the smallest type on the site, the CTA a plain underlined link.
**Set piece:** type driven by scroll (scale, variable axes, a wipe across letterforms), filling the viewport. The scenes differ by device: `type`, then `zoom through` a counter, `exposure` across a word, `pan` along a line. Tracking and kerning rules tighten at this size: one bad kern is the whole page.

### 2.6 Gallery / catalog

**Fits:** a range; variants, a portfolio, a menu, a materials library, case studies.
**Feels like:** walking a room; objects entering at their own pace, each labeled with fact, not pitch.
**Forbids:** a single hero claim argued over several sections, persuasion in object labels. Every object uses the same label schema (`Cedar. Air-dried 18 months. Kiln-finished.`).
**Nav, hero, close:** the nav is an index of objects that jumps. The hero is object one, already labeled, with the centered title above it. The close is the last object or an inquiry plate typeset like a label.
**Set piece:** the horizontal gallery as the spine, not one section.

### 2.7 Split stage

**Fits:** any argument with two sides: before and after, cost and saving, manual and automated.
**Feels like:** a balance tipping; both halves always present, going toward the moment one side wins.
**Forbids:** full-bleed anything before the resolve, a decorative column (both carry real content the whole way).
**Nav, hero, close:** no bar; the divider is the chrome and carries both labels and the argument's progress. The hero shows the split at 50/50 with one centered headline across the divider. The close is the collapse: the divider travels to one edge and the CTA lives in the winning column.
**Set piece:** the divider position driven by scroll. The collapse should be the most satisfying moment on the page.

### 2.8 Rhythmic cutlist

**Fits:** energy brands; streetwear, sport, events, music, drinks.
**Feels like:** a cut every second; twelve to twenty short sections, each landing whole and gone.
**Forbids:** any section over about 1.4 viewport-heights, pinned sections, slow easing, long crossfades.
**Nav, hero, close:** a loud full-width bar, maybe a marquee, CTA at wordmark weight. The hero cuts to the next screen within one viewport. The close is abrupt: the last cut is the CTA at full bleed.
**Set piece:** lives in the persistent bar or another chrome layer, driven by page scroll so it can hold while sections keep cutting. Entrances are short and front-loaded: a section is legible within the first third of its own scroll.

A new structure is allowed when its navigation, sequence, ending, and bans describe a genuinely different page. A new name on an old shape earns nothing.

## 3. Aesthetic range

Premium-minimal (dark, one accent, air) is a choice, not the default costume. Brutalist, maximalist, playful, retro (a specific decade), dense, and editorial are all available when the brief points there. What does not flex across any of them: the spacing scale, type metrics and measure, measured contrast, transform-and-opacity motion, focus-visible, honest content. A brutalist page still needs 4.5:1 body contrast.

## 4. The build log

For an independent test of the skill, choose a brief that has never been built. Revisiting a previous site can verify a fix on that site. Keep those results separate from the new-brief comparison.

A user-wide log of shipped expressive builds, so each new build is checked against everything already made, across projects.

**Location:** `$FLAGSHIP_BUILD_LOG` if set, otherwise `~/.flagship/BUILDS.md`. Create it on the first build with the header row below. It starts empty; the first build has nothing to clear.

```markdown
| Date | Project | Structure | Nav | Hero construction | Section sequence (count, total vh) | Close | Signature move |
|---|---|---|---|---|---|---|---|
```

**The check, before writing markup:** compare the plan with **every** row on six dimensions: structure, nav treatment, hero construction, section-sequence shape (order of section types, count, total viewport-heights), close pattern, and signature move. The plan should differ from each recent row on most of the six; signature move differs by definition. When the brief leaves no room (a second site for the same client, a component library), say so in the report instead of forcing novelty.

**If the plan fails, change the plan, not the log.** Rewriting a row so a new build fits makes the file worthless; it records what exists.

**After shipping:** append one row and say in the report which columns it shares with earlier rows, because those are what the next build must avoid. Report the check result per row.

## 5. The signature move test

SKILL.md §2 names the micro-interactions. One of them, or the peak section itself, should be a **signature move**: an interaction that exists on this site alone. The test: describe it to someone who has seen the previous builds in the log. If they cannot tell it apart from an effect already used (a recolored spotlight, a retuned tilt, a different ease, more cards in the rail), it is not one. Good shapes: a scroll playhead over a persistent trace that stamps markers as sections pass; a line drawing whose strokes build with scroll, then its dimension lines, then callouts; a running ledger that totals real figures as claims pass; one control that regrades every image, ground, and accent on the page at once.
