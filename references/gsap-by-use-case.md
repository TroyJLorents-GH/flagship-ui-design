# GSAP by Use Case

Which GSAP feature or plugin to reach for, grouped by what you're animating. It's a companion to gsap-field-guide.md; full API details are there. All plugins ship free in the gsap package (3.13+).

## Quick picker

| You're animating | Reach for |
|---|---|
| Text | SplitText, TextPlugin, ScrambleTextPlugin, staggers |
| Images & media | core tweens (transforms, clipPath, filter), ScrollTrigger, ScrollSmoother data-speed, Flip |
| SVG & icons | DrawSVG, MorphSVG, MotionPath, core (svgOrigin) |
| Scroll experiences | ScrollTrigger, ScrollSmoother, ScrollTo, Observer |
| Layout & UI state | Flip, timelines, height:"auto", quickTo |
| Interaction (mouse/touch/drag) | Draggable, Inertia, Observer, quickTo, quickSetter |
| Navigation, menus, modals | timelines + reverse(), ScrollTo, Flip |
| Page loads & transitions | timelines, labels, await / then(), Flip |
| Numbers, data & charts | tweening plain objects, snap, onUpdate, DrawSVG |
| Particles, physics & fun | Physics2D, PhysicsProps, CustomBounce, CustomWiggle, random() |
| Canvas / WebGL / three.js / Pixi | tweening objects, PixiPlugin, EaselPlugin, gsap.ticker |
| Paths & motion along curves | MotionPathPlugin, MotionPathHelper |
| Loops, marquees & carousels | repeat:-1, utils.wrap, modifiers, Draggable |
| Feedback & micro-interactions | CustomWiggle, back/elastic eases, yoyo |
| Debugging & tooling | GSDevTools, markers, MotionPathHelper, id |

## 1. Text

**Use for:** headline reveals, line-by-line intros, typewriter effects, decoding/"hacker" effects, counters in copy, kinetic typography, scroll-scrubbed text.

**Tools:** SplitText (chars/words/lines + masks), TextPlugin (replace text), ScrambleTextPlugin (scramble/decode), staggers, ScrollTrigger.

```js
// Masked line reveal, re-splits on resize and font load
SplitText.create(".hero h1", {
  type: "lines", mask: "lines", autoSplit: true,
  onSplit: s => gsap.from(s.lines, { yPercent: 100, stagger: 0.1, duration: 0.9, ease: "expo.out" })
});
// Character wave
const split = SplitText.create(".wave", { type: "chars" });
gsap.to(split.chars, { y: -12, stagger: { each: 0.04, repeat: -1, yoyo: true }, ease: "sine.inOut" });
// Typewriter
gsap.to(".type", { text: "Building agentic systems.", duration: 2, ease: "none" });
// Decode effect
gsap.to(".code", { scrambleText: { text: "ACCESS GRANTED", chars: "01", revealDelay: 0.3 }, duration: 1.5 });
// Words light up as you scroll
const words = SplitText.create(".manifesto", { type: "words" }).words;
gsap.from(words, { opacity: 0.15, stagger: 0.1, scrollTrigger: { trigger: ".manifesto", start: "top 70%", end: "bottom 40%", scrub: true } });
```

**Avoid:** splitting long paragraphs into chars (too many DOM nodes). Split words or lines instead. Keep SplitText's default aria:"auto" so screen readers still read the full text.

## 2. Images & media

**Use for:** reveal wipes, parallax, zoom-on-scroll, hover zoom, galleries opening into lightboxes, Ken Burns effects, video scrubbing.

**Tools:** core tweens (scale, clipPath, filter, xPercent/yPercent), ScrollTrigger, ScrollSmoother data-speed, Flip (thumbnail → fullscreen), ExpoScaleEase.

```js
// Clip-path wipe reveal
gsap.from(".photo", { clipPath: "inset(0 100% 0 0)", duration: 1.2, ease: "power4.inOut",
  scrollTrigger: { trigger: ".photo", start: "top 80%" } });
// Parallax inside a frame (image larger than container)
gsap.to(".frame img", { yPercent: -20, ease: "none", scrollTrigger: { trigger: ".frame", scrub: true } });
// …or with ScrollSmoother: <img data-speed="auto">
// Hover zoom, reversible
const z = gsap.to(".thumb img", { scale: 1.08, paused: true, duration: 0.4 });
thumb.onmouseenter = () => z.play(); thumb.onmouseleave = () => z.reverse();
// Thumbnail → lightbox
const state = Flip.getState(img);
lightbox.appendChild(img);
Flip.from(state, { duration: 0.6, ease: "power2.inOut", absolute: true });
// Scrub a video with scroll (encode with frequent keyframes)
gsap.to(video, { currentTime: video.duration, ease: "none", scrollTrigger: { trigger: ".video-sec", pin: true, scrub: true } });
// Image-sequence (canvas) scrub
const seq = { frame: 0 };
gsap.to(seq, { frame: 147, snap: "frame", ease: "none", onUpdate: render, scrollTrigger: { scrub: 0.5, pin: "canvas" } });
// Sprite sheet
gsap.to(".sprite", { backgroundPosition: "-1600px 0", ease: "steps(16)", repeat: -1, duration: 1 });
```

**Avoid:** animating width/height/top/left on images, and animating filter: blur() on large images (expensive to paint).

## 3. SVG, icons & illustrations

**Use for:** line drawing, signatures, logo builds, icon morphs (play↔pause, menu↔close), animated diagrams, charts, illustrated scenes.

**Tools:** DrawSVGPlugin, MorphSVGPlugin, MotionPathPlugin, core with transformOrigin / svgOrigin.

```js
// Draw a logo
gsap.from("#logo path", { drawSVG: 0, duration: 1.5, stagger: 0.15, ease: "power2.inOut" });
// Icon morph, toggled
const morph = gsap.to("#menu-icon", { morphSVG: "#close-icon", duration: 0.35, paused: true });
btn.onclick = () => morph.reversed() || !morph.progress() ? morph.play() : morph.reverse();
// Rotate a gear around its own center
gsap.to("#gear", { rotation: 360, transformOrigin: "50% 50%", repeat: -1, ease: "none", duration: 4 });
// Flowing dashed connector (diagram)
gsap.fromTo(".connector", { drawSVG: "0% 15%" }, { drawSVG: "85% 100%", repeat: -1, ease: "none", duration: 2 });
```

**Avoid:** MorphSVG on very complex paths every frame on mobile. Simplify the paths first.

## 4. Scroll experiences

**Use for:** reveal-on-scroll, pinned storytelling, horizontal scroll sections, progress bars, scroll-snapping chapters, smooth scrolling, anchor links, full-page swipe slideshows.

**Tools:** ScrollTrigger, ScrollSmoother, ScrollToPlugin, Observer.

```js
// Reveal batch
ScrollTrigger.batch(".card", { start: "top 85%", onEnter: b => gsap.from(b, { y: 40, autoAlpha: 0, stagger: 0.08 }) });
// Pinned story with snapping chapters
gsap.timeline({ scrollTrigger: { trigger: ".story", pin: true, scrub: 1, end: "+=3000", snap: "labels" } })
  .addLabel("a").to(".s1", { autoAlpha: 0 }).addLabel("b").from(".s2", { yPercent: 100 }).addLabel("c");
// Reading progress bar
gsap.to(".progress", { scaleX: 1, ease: "none", transformOrigin: "left", scrollTrigger: { scrub: 0.2 } });
// Smooth anchor links
link.onclick = e => { e.preventDefault(); gsap.to(window, { scrollTo: { y: link.hash, offsetY: 72 } }); };
// Full-page swipe sections without native scroll
Observer.create({ type: "wheel,touch", onUp: next, onDown: prev, tolerance: 10, preventDefault: true });
```

**Avoid:** scroll-jacking on content-heavy or accessibility-critical sites. For a simple fade-in with no scrub, IntersectionObserver or CSS scroll-driven animations can be enough.

## 5. Layout & UI state changes

**Use for:** grid ↔ list toggles, filtering and sorting cards, accordions, tabs, expanding cards, reordering lists, shared-element transitions.

**Tools:** Flip, height:"auto", timelines, overwrite:"auto".

```js
// Filter cards
const state = Flip.getState(".card");
cards.forEach(c => c.hidden = !c.matches(filter));
Flip.from(state, { duration: 0.5, absolute: true, scale: true,
  onEnter: e => gsap.fromTo(e, { autoAlpha: 0, scale: 0.8 }, { autoAlpha: 1, scale: 1 }),
  onLeave: e => gsap.to(e, { autoAlpha: 0, scale: 0.8 }) });
// Accordion
gsap.to(panel, { height: open ? "auto" : 0, duration: 0.35, ease: "power2.inOut", overwrite: "auto" });
// Tab underline that slides to the active tab
Flip.fit(".underline", activeTab, { duration: 0.3, ease: "power3.out" });
```


## 6. Interaction: mouse, touch & drag

**Use for:** custom cursors, magnetic buttons, tilt cards, sliders/carousels you can drag, knobs, sortable lists, drag-and-drop, swipe gestures.

**Tools:** quickTo, quickSetter, Draggable, InertiaPlugin, Observer, utils.mapRange.

```js
// Custom cursor
const xTo = gsap.quickTo(".cursor", "x", { duration: 0.3 }), yTo = gsap.quickTo(".cursor", "y", { duration: 0.3 });
addEventListener("pointermove", e => { xTo(e.clientX); yTo(e.clientY); });
// Magnetic button
btn.onpointermove = e => { const r = btn.getBoundingClientRect();
  gsap.to(btn, { x: (e.clientX - r.left - r.width / 2) * 0.3, y: (e.clientY - r.top - r.height / 2) * 0.3 }); };
btn.onpointerleave = () => gsap.to(btn, { x: 0, y: 0, ease: "elastic.out(1, 0.4)" });
// 3D tilt card
const map = gsap.utils.mapRange(0, 1, -12, 12);
card.onpointermove = e => { const r = card.getBoundingClientRect();
  gsap.to(card, { rotationY: map((e.clientX - r.left) / r.width), rotationX: -map((e.clientY - r.top) / r.height), transformPerspective: 800 }); };
// Draggable carousel with momentum and snapping
Draggable.create(".track", { type: "x", bounds: ".viewport", inertia: true, snap: x => gsap.utils.snap(320, x) });
```


## 7. Navigation, menus & modals

**Use for:** hamburger menus, full-screen overlays, dropdowns, side drawers, modals, toasts.

**Tools:** paused timelines with play()/reverse(), staggers, autoAlpha, ScrollTo.

```js
const menu = gsap.timeline({ paused: true, defaults: { ease: "power3.inOut" } })
  .to(".overlay", { clipPath: "circle(150% at 95% 5%)", duration: 0.7 })
  .from(".overlay li", { y: 40, autoAlpha: 0, stagger: 0.06 }, "-=0.3");
toggle.onclick = () => menu.reversed() || !menu.progress() ? menu.play() : menu.reverse();
// Toast
gsap.timeline().from(".toast", { y: 80, autoAlpha: 0 }).to(".toast", { y: 80, autoAlpha: 0 }, "+=3");
```


## 8. Page loads & route transitions

**Use for:** intro sequences, staged hero builds, real loading states on slow media, SPA route transitions (Next/React/Angular).

**Tools:** timelines, labels, the position parameter, await tl, Flip for shared elements, gsap.context / useGSAP for cleanup.

```js
// Staged hero build: figure leads, headline follows. The nav and CTA are never hidden.
gsap.timeline({ defaults: { ease: "expo.out" } })
  .from(".hero .figure", { scale: 0.96, autoAlpha: 0, duration: 0.9 })
  .from(".hero h1 .line", { yPercent: 120, stagger: 0.09, duration: 0.9 }, "-=0.55")
  .from(".hero .cta", { y: 12, duration: 0.5 }, "-=0.4");
// Real loading state, on the one asset that is slow (resolves when the image is actually decoded)
img.decode().then(() => gsap.to(img, { autoAlpha: 1, duration: 0.4 }));
// Route leave (await before navigating)
async function leave() { await gsap.to("main", { autoAlpha: 0, y: -20, duration: 0.3 }); router.push(next); }
```

**Avoid:** a preloader that counts 0 → 100 on a timer and then lifts a curtain. The number is not measuring anything, so it can read 100% before the media is ready, and it blocks the headline, nav and CTA while it runs.

**Consider instead:** the View Transitions API for simple cross-fades between routes.

## 9. Numbers, data & charts

**Use for:** KPI counters, animated bar/line charts, progress rings, stat dashboards, price changes.

**Tools:** tweening plain objects, snap, onUpdate, DrawSVG for rings, scaleY for bars, staggers.

```js
// Counter with snapping
gsap.from(".stat", { textContent: 0, duration: 2, snap: { textContent: 1 }, ease: "power1.out",
  scrollTrigger: ".stats" });
// Bars grow from baseline
gsap.from(".bar", { scaleY: 0, transformOrigin: "bottom", stagger: 0.05, ease: "back.out(1.4)" });
// Progress ring to 72%
gsap.fromTo(".ring", { drawSVG: "0%" }, { drawSVG: "72%", duration: 1.2 });
// Drive a chart library value
const v = { val: oldVal };
gsap.to(v, { val: newVal, onUpdate: () => chart.update(v.val) });
```


## 10. Particles, physics & playful motion

**Use for:** confetti, sparks, bouncing balls, falling items, spinning wheels, game-like feel.

**Tools:** Physics2DPlugin, PhysicsPropsPlugin, CustomBounce (+ squash), CustomWiggle, random() strings, utils.distribute.

```js
// Confetti burst
const bits = gsap.utils.toArray(".confetti");
gsap.fromTo(bits, { x: 0, y: 0, autoAlpha: 1 }, {
  duration: 2.5, autoAlpha: 0, rotation: "random(-720, 720)",
  physics2D: { velocity: "random(300, 600)", angle: "random(240, 300)", gravity: 700 } });
// Ball with squash
CustomBounce.create("ball", { strength: 0.6, squash: 3 });
gsap.timeline().to(".ball", { y: 300, ease: "ball", duration: 2 })
  .to(".ball", { scaleY: 0.6, scaleX: 1.3, ease: "ball-squash", transformOrigin: "bottom", duration: 2 }, 0);
// Prize wheel spin that slows naturally
gsap.to(".wheel", { physicsProps: { rotation: { velocity: 1440, friction: 0.25 } }, duration: 6 });
```


## 11. Canvas, WebGL, three.js & Pixi

**Use for:** 3D product viewers, shader uniforms, generative art, games, data viz on canvas.

**Tools:** tweening any object or property, gsap.ticker as the render loop, PixiPlugin, EaselPlugin (legacy CreateJS), ScrollTrigger to drive scenes.

```js
// three.js camera move on scroll
gsap.timeline({ scrollTrigger: { trigger: ".scene", scrub: 1, pin: true } })
  .to(camera.position, { z: 3, y: 1 })
  .to(mesh.rotation, { y: Math.PI }, "<");
// Shader uniform
gsap.to(material.uniforms.uProgress, { value: 1, duration: 1.5, ease: "power2.inOut" });
// Use GSAP's ticker as your render loop
gsap.ticker.add(() => renderer.render(scene, camera));
// Pixi
gsap.to(sprite, { pixi: { scale: 1.2, rotation: 45, tint: 0x66ccff, blur: 2 } });
```


## 12. Paths & motion along curves

**Use for:** planes and cars following routes, orbiting elements, maps, timelines that follow a curve, "drawn" journeys.

**Tools:** MotionPathPlugin (+ DrawSVG to draw the route at the same time), MotionPathHelper while authoring.

```js
gsap.timeline({ scrollTrigger: { trigger: ".map", scrub: true, pin: true } })
  .from("#route", { drawSVG: 0, ease: "none" })
  .to(".plane", { motionPath: { path: "#route", align: "#route", autoRotate: true, alignOrigin: [0.5, 0.5] }, ease: "none" }, 0);
// While designing the curve (remove in prod):
MotionPathHelper.create(".plane", { path: "#route" });
```


## 13. Loops, marquees & carousels

**Use for:** logo tickers, infinite carousels, rotating testimonials, ambient background loops.

**Tools:** repeat:-1, ease:"none", utils.wrap + modifiers, Draggable, timeline labels with tweenTo.

```js
// Seamless marquee
const w = track.scrollWidth / 2;                // content duplicated once
gsap.to(track, { x: -w, duration: 20, ease: "none", repeat: -1,
  modifiers: { x: gsap.utils.unitize(x => parseFloat(x) % w) } });
// Speed up the marquee while scrolling
ScrollTrigger.create({ onUpdate: s => gsap.to(marquee, { timeScale: 1 + Math.abs(s.getVelocity() / 300), overwrite: true }) });
// Testimonial rotator by labels
next.onclick = () => tl.tweenTo(tl.nextLabel() || "start");
```

**Consider instead:** CSS @keyframes for a simple decorative loop with no interaction.

## 14. Feedback & micro-interactions

**Use for:** form error shakes, success checkmarks, button presses, like/heart pops, copied-to-clipboard confirmations.

**Tools:** CustomWiggle, back/elastic eases, yoyo, DrawSVG for checkmarks, short timelines.

```js
CustomWiggle.create("shake", { wiggles: 6, type: "easeOut" });
gsap.to(".field.invalid", { x: 8, ease: "shake", duration: 0.45 });
gsap.timeline().to(".heart", { scale: 1.4, duration: 0.15 }).to(".heart", { scale: 1, ease: "elastic.out(1, 0.3)", duration: 0.6 });
gsap.from(".check path", { drawSVG: 0, duration: 0.4, ease: "power2.out" });
```

**Consider instead:** a CSS transition for plain hover and press states.

## 15. Debugging & tooling

**Use for:** tuning timing, scrubbing through long sequences, checking scroll positions, authoring paths.

**Tools:** GSDevTools, ScrollTrigger markers, MotionPathHelper, id on animations, gsap.globalTimeline.timeScale().

```js
GSDevTools.create({ animation: tl });                  // scrubber UI
ScrollTrigger.create({ trigger: ".x", markers: true }); // start/end markers
gsap.globalTimeline.timeScale(0.2);                     // slow everything down
```

Remove all of these before shipping.

## Cross-cutting: always do these

- **Reduced motion:** wrap animations in gsap.matchMedia() with (prefers-reduced-motion: reduce) and shorten or skip motion.
- **Cleanup:** use useGSAP in React and gsap.context() elsewhere, then revert() on unmount or route change.
- **Performance:** animate transforms and opacity, use autoAlpha for fades, and use quickTo for high-frequency updates.
- **Responsive:** use gsap.matchMedia() for different animations per breakpoint, plus invalidateOnRefresh on size-based ScrollTriggers.