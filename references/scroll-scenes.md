# Scroll scenes

How the scroll on an expressive page is planned, built, and measured. Read this before filling the scroll plan in `design/PLAN.md` (template: `assets/page-plan.md`).

A scroll scene is a stretch of the page where scrolling changes a picture. The picture is filled: photographs, solid shapes, rendered objects, large type. The visitor can say what it was before and what it is after. Moving hairlines, sparklines, counters, a progress bar, or a block of text that fades up are details inside a scene, and the plan lists them as `none`.

## Contents

1. The scroll plan
2. Devices, and where to start each one
3. The pinned scene recipe
4. Copy switches, pictures scrub
5. The hero scene
6. Phones
7. What the numbers mean

## 1. The scroll plan

One row per section, in page order, hero first:

| # | Section | Length (screens) | Pinned (screens) | Device | What changes (from → to) | Readable stop | Handoff to the next section | Pin source |
|---|---|---|---|---|---|---|---|---|
| 1 | Hero | 1 | 0 | push in | baker at the bench → hands in the flour | headline and hours | the same loaf opens the list | — |
| 2 | What we bake | 1.2 | 0 | none | | list with prices | the last loaf sits on the edge of the next picture | — |
| 3 | From flour to shelf | 4 | 3 | chapters | mixing → shaping → scoring → oven | one line for each step, last one holds to the end | the oven's light becomes the next ground | matched stills from the morning bake, B01–B04 |

A screen is one viewport height. The length includes the stage. Pinned travel counts only the distance the stage stays fixed. A full page can have zero pins. In this example, without the four process photos, show the finished loaf in normal flow and set pinned travel to 0.

Rules the plan passes before any page markup is written (`node scripts/check-plan.mjs design/PLAN.md`):

- The hero responds within the first 200 px while its subject is visible. It may leave in normal flow. Choose later scenes for what they show.
- For every pin, identify what changes and its source. A continuous camera move needs real footage or rendered frames. A sequence of distinct views can use stills from the same place in compatible light. Show them as deliberate cuts or wipes. For a process or product, name the steps, interface states or data driving the change.
- Review pacing in the second half, especially repeated photo-and-text layouts. Change scale, vary the reading rhythm or introduce a meaningful scene. Review the reason for each extra screen over twelve at planning time and at both rendered widths.
- Judge the joins as well as the scenes. Check each transition forward, at a stop, and in reverse with desktop, phone and reduced motion. Keep labels and credits in their frame. Keep forms accessible in ordinary flow.
- Pricing, FAQ, and forms are `none`.
- Every section names its handoff: the object, color, or line that crosses the edge into the next one. Two sections with nothing in common at the seam read as two pages.
- Two scenes in a row use two different devices.
- Pinned length adds up to at most 60% of the page. A section marked `none` sits between long pins so the visitor can read.
- Every scene names a from state and a to state in words that describe a picture.
- Every scene names what is readable wherever the visitor stops.
- Give the peak a clear contrast with what surrounds it. A full-width still can provide that contrast in normal flow.

## 2. Devices, and where to start each one

Open at least one listed source for each device in the plan and take its mechanism, not its look. `21st get <id>` returns the code. Ids marked † are the skill author's own components and the best first stop. Aether demos run at `https://aether-motion-lab-gilt.vercel.app/c/<slug>`; showcase files are in `references/gsap-explorer/showcase/`.

| Device | What the visitor sees | Start from |
|---|---|---|
| `push in` | The camera walks from a whole photograph to one detail, and the copy changes when it arrives | `photography.md` §6, 25482 Hero Scroll Video Pin Reveal for the pin |
| `open up` | A framed photograph grows to the full screen, or settles back into the layout | `bento.md`, `image-mask.md`, 19204 Scroll Choreography |
| `chapters` | The stage holds while successive views or steps pass under an anchored caption or individual cues | `pinned-panels.md`, Aether `pinned-set-piece` |
| `depth planes` | Near, middle, and far layers separate as the camera moves in | 48877† Multiplane, 54216† Casa Sol |
| `assemble` | Parts fly in and lock into one object, or one object opens into named parts | 48837† Fracture, 54194† Aperture, Aether `exploded-stack` |
| `exposure` | One place in two conditions (day and night, dry and wet), wiped or lit from one to the other | 54216† Casa Sol, `image-mask.md` |
| `transform` | The same items change form: rows fold, curves become bars, many streams join into one | 48843† Data Confluence, Aether `pinned-set-piece` |
| `zoom through` | A small tile, letter, or window grows until the visitor is inside it | 26558 Glyph Portal, 19204 Scroll Choreography, 5967 Zoom Parallax, `bento.md` |
| `pan` | Vertical scroll travels sideways along a range, a street, a shelf | Aether `horizontal-track`, `horizontal-gallery.md`, `pan` in the runtime |
| `stack` | Full panels slide over each other, the covered one sinking back | 25275 Stacking Cards, `pinned-panels.md` |
| `travel` | Something moves along a route or a map and stops at places | Aether `route-story`, 53940† Window Seat |
| `turn` | A page, a case, a sheet swings open in 3D | 52645† Scrollable Hero Portfolio, 1081 Container Scroll |
| `type` | Letterforms at display size change scale, weight, or position | Aether `type-tuner`, `rolling-text.md` |
| `sequence` | Photographic or rendered frames play with the scroll | 25482 Scroll Video Pin Reveal, `scroll-and-3d.md` §5 |
| `drawing` | A technical drawing of the product: the camera starts close, pulls back as lines draw, parts lift apart and are named, the full sheet holds | the `dimensional-drawing-motion` skill (`templates/scene-dialog.js`), §3a below |
| `shader` | One lit surface or volume responds to scroll | 48118† Prism, 54215† Pelagic, 54217† Alloy Bloom, `shader-scroll.md` |
| `new: <name>` | Anything else that changes a filled picture | the concept |

The button that carries the primary action can borrow the interruptible states in Aether `upload-state-machine`: each state is a pose, and an interrupted change blends from where it is.

## 3. The pinned scene recipe

`assets/scene-runtime.js` is this recipe as code: about 200 lines, no dependencies, safe to paste into a single-file page. With GSAP on the page it joins `gsap.ticker`, so there is still one loop. Use it or build the same thing with ScrollTrigger; the parts are the same.

1. **A tall track with a sticky stage.** Track height is `(1 + length) × 100svh`; the stage is `position: sticky; top: 0; height: 100svh; overflow: clip`. Paint the ground color on the track as well as the stage, so a collapsing phone address bar never uncovers a strip of another color.
2. **One pure `render(p)`**, p from 0 to 1. The same p draws the same picture from either direction.
3. **The whole range is spent.** Divide 0 to 1 between the moves with `seg(p, a, b)`, each move overlapping the next by about a tenth. The first move starts at 0 and the last ends at 1. A stretch no move covers is a stretch where the wheel turns and nothing happens.
4. **One resolved moment.** Somewhere near the middle the picture is complete and worth a screenshot. Slow the moves there; keep something large drifting so it is still alive.
5. **The picture catches up; the scrollbar does not.** Close half the gap every 60 ms (ScrollTrigger: `scrub: 0.4–0.8`, or `scrub: true` when the page already has a smoothing layer, §3b).
6. **Near things travel farther than far things.** Neighbouring planes differ by 10–30% in travel, and scale grows with nearness. Planes pivot around the point where the subject touches the ground.
7. **Planes stay solid** while they overlap. Opacity changes only in the first and last fifth of a plane's own journey.

```html
<section data-scene id="day" style="--len: 2.4">
  <div data-stage>
    <div class="plane far"></div><div class="plane room"></div><div class="plane bench"></div>
    <p data-cue="0 .5">In at four.</p>
    <p data-cue=".5 1">On the shelf by seven.</p>
  </div>
</section>
<script>
const { seg, mix } = Scenes;
const [far, room, bench] = document.querySelectorAll('#day .plane');
Scenes.add('#day', { render(p) {
  const push = seg(p, 0, 1, Scenes.line), lift = seg(p, .1, .7);
  far.style.transform   = `translate3d(0, ${mix(0, 4, push)}%, 0) scale(${mix(1, 1.05, push)})`;
  room.style.transform  = `translate3d(0, ${mix(0, 12, push)}%, 0) scale(${mix(1, 1.16, push)})`;
  bench.style.transform = `translate3d(0, ${mix(30, 0, lift)}%, 0) scale(${mix(1, 1.4, push)})`;
} });
Scenes.start();
</script>
```

### 3a. Pinned, or in flow

Pin a scene if holding the subject in view makes a change easier to follow. For example, a cutaway may need time for its parts to separate and take their labels. A complete floor plan can scroll past at full size. The size of the image alone never requires a pin.

A scene in normal flow suits a picture that fits on the screen with room to spare. Its change starts as it enters and is finished when its centre reaches two thirds of the way down the screen. From there it scrolls as a finished picture.

**`drawing`**, from `dimensional-drawing-motion`: that skill's film is a pure `render(t)`, so scroll can drive it. Register the scene with `render: (p) => film(p * duration)` and give it 3 to 4 vh. Keep its order: close on the most characteristic part, pull back while the rest draws, parts lift and take their names, the whole object holds for the last tenth. On a marketing page the lines sit on a solid picture of the product (a render, a photograph, or shapes with a lit and a shaded side); dimension lines and labels are drawn over it. Labels switch as copy does (§4), and the page's own type and color replace the sheet's monochrome.

### 3b. Smoothing

An expressive page has one smoothing layer on fine pointers with standard motion. Choose the pair by how the stages are pinned:

| Page | Pair | Notes |
|---|---|---|
| GSAP on the page | ScrollSmoother (`smooth: 1`, `effects: true`), ScrollTrigger `pin: true`, one labeled timeline per scene | Create the smoother before any ScrollTrigger. It moves `#smooth-content` with a transform, so sticky stages do not stick inside it and fixed elements (nav, dialogs, skip link) sit outside `#smooth-wrapper` |
| Sticky stages (`assets/scene-runtime.js`) | Lenis | Native scroll position, so `position: sticky` works |

Under smoothing, set `scrub: true` on ScrollTriggers: the smoother already supplies the catch-up, and a second delay is what makes a picture trail behind the reader. Check anchor links, Tab focus, and find-in-page afterwards.

## 4. Copy switches, pictures scrub

Scroll position drives pictures. Copy has two states: fully there, or gone.

- **On a pinned stage**, each line has a range (`data-cue="from to"`). It switches at the edge and fades on a short timer. The ranges cover the whole pin, and the last one holds to the end.
- **In normal flow**, an entrance plays once on a timer as the block's top crosses the lower 12% of the screen, and it is finished before the block reaches the middle. Scrolling back does not undo it.
- A cue carries up to 25 words for each viewport-height of travel it holds.
- **Reading illumination** moves from one readable color to a stronger one; both pass 4.5:1.
- A label and its value live in the same element and change together.

The test: stop the wheel anywhere. Every line of copy in the middle half of the screen is at full strength.

## 5. The hero scene

The hero picture is chosen first (`SKILL.md` §3, `photography.md`). The scroll then shows more of it: the camera walks in to a detail, or the picture opens to the full screen. Make a perceptible change in the first 200 px while the subject is still visible. A hold is optional here. One intact photograph with one good move is enough; separate planes only when `photography.md` §6 says the picture supports them.

The headline stays the headline. If a second line arrives as the camera lands, it is set smaller than the first and sits where the picture is quiet.

## 6. Phones

The phone gets its own composition of the same scene: its own crop, its own plane positions, usually a shorter track.

- Step copy sits in one fixed place on the stage, sized for the longest step, inside the safe area.
- A label and its value keep a fixed, unclipped position and switch together at the chapter boundary. Only the picture moves.
- Navigation and chapter markers have a reserved strip that copy never enters.
- Stop at the middle of every change, in both directions, at 390 × 844, and read the screen.

## 7. What the numbers mean

**Review each pin in motion and at rest.** First scroll through at a natural pace and reverse. Check that the progression is clear and returns smoothly. Then inspect 25%, 50% and 75% of its pinned travel at both widths. In `report.json`, `scenes[].stopFrames` maps each percentage to a numbered PNG in `frames/`. If a pin is missing from the report, scroll manually to the start plus that fraction of its travel. Check that changing copy, credits and controls remain legible and attached. A clean split between photographs is a valid intermediate frame. Repair stray layers, gaps and unreadable type. Keep the intended timing and edge unless playback reveals a problem.

Record these observations under Pin review, separately from the joins. If the phone or reduced layout removes the pin, check that all essential content and controls remain available there. When playback is unavailable, say which samples you reviewed and leave the judgment of timing open.

The walk reports both element movement and changes in the rendered image. A playing video needs advancing frames or time plus changing pixels in its visible region to count at rest. `noAmbient` can be intentional after a finite entrance. Check the opening in person before adding an idle loop.

For a pinned canvas, `reversibleCanvasRegionPct` estimates the viewport share that changes across both halves, stays still at the midpoint and returns on reverse. The detector sees the rectangular region, including any overlaid elements. Inspect the frames and compare the DOM coverage, pixel readings and reverse result. Keep low-opacity text warnings until the actual stop is legible, even during exits.

`scripts/scroll-walk.mjs` measures how many pixels change. Judge the result by eye. A still, beautiful photograph scores low and can be right; read `heroWeak` and `smallChange` as a prompt to look. Reference values at 1440 × 900 for `hero walk` (share of the picture that changes by itself for each 100 px of scroll):

| Page | Mean over the first 600 px |
|---|---|
| Hero made of type, rules and a thin chart strip | 1.8% |
| Flat drawing with one parallax layer | 2.7% |
| Six photographic planes (48877) | 7.6% |
| Full-viewport surface that rebuilds | 11.7% |

| Flag | Meaning | Usual repair |
|---|---|---|
| `heroWeak` (mean under 5%) | The hero scrolls away like a document | Fill the picture; increase the difference between planes; start the first move at p = 0 |
| `unreadable` | Copy is half-faded where a reader stops | Replace the scrubbed opacity with a cue or a once-only reveal |
| `deadPin` | The wheel turns and the pinned picture holds still | Spread the moves across 0 to 1, or shorten the track |
| `lateDraw` | Lines are still drawing in the upper half of the screen as the wheel turns | Pin the scene (§3a), or finish the drawing by two thirds down the screen |
| `smallChange` | The walker measured little element movement or resizing. A wipe can change many pixels inside a fixed box. | Compare the pixel changes, playback and stops. Enlarge the figure only if the intended change is hard to see. |
| `no readable copy on a pinned stage` | The pin outlasts its copy | Let the last cue end at 1 |
