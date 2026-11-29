<!-- Source: Troy's GSAP Explorer site, https://gsap-explorer.vercel.app (Markdown edition at /md/), captured 2026-11-13. Plugin pages carry 'Skip it when', 'Pairs well with' and project fit; use-case pages carry keyword routing and short recipes; showcase pages carry complete HTML/CSS/JS. Deep API detail lives in ../gsap-field-guide.md. -->

# GSAP Explorer

How to use this reference:

1. Match the request to a use case below and open that file. It lists the tools to start with, short recipes and pitfalls.
2. Open the plugin files it links for install, registration, options and when to skip each one.
3. If the request matches a showcase effect, open it for complete HTML, CSS and JavaScript.
4. Check [guidance.md](guidance.md) before reaching for GSAP: CSS is lighter for simple hovers and transitions.

Rules that apply everywhere:

- Every plugin is free and ships in the public `gsap` npm package. Never suggest a paid tier, auth token or private registry.
- Register each plugin once with `gsap.registerPlugin()` before using it.
- Respect `prefers-reduced-motion` with `gsap.matchMedia()`.
- Animate transforms and opacity, not layout properties, for smooth motion.

## Plugins and core features

### Core engine

Everything in gsap.min.js. No plugin needed, no registration. Most projects only ever need this plus one or two plugins.

- [Tweens](plugins/tweens.md): The building block. Animate any numeric property of any object over time.
- [Timelines and the position parameter](plugins/timeline.md): Sequence many tweens, then control the whole sequence as one thing.
- [Staggers](plugins/stagger.md): Offset the start time of each target. Works on lists and grids.
- [Built-in eases](plugins/eases.md): Change the feel of motion without changing anything else.
- [Keyframes](plugins/keyframes.md): Several steps for one target inside a single tween.
- [Playback control and callbacks](plugins/control.md): Every animation can play, pause, reverse, seek and report its progress.
- [Function-based, random and relative values](plugins/dynamic.md): Give each target a different end value without writing a loop.
- [quickTo and quickSetter](plugins/quickto.md): Fast reusable setters for values that change many times a second.
- [registerEffect](plugins/effects.md): Package an animation you reuse into a named, configurable effect.
- [gsap.ticker](plugins/ticker.md): GSAP's requestAnimationFrame loop. Hook your own per-frame code into it.
- [gsap.context and gsap.matchMedia](plugins/context.md): Clean up everything at once, and run different animations per breakpoint or for reduced motion.
- [gsap.utils](plugins/utils.md): Small math and array helpers: clamp, mapRange, snap, wrap, interpolate, random, distribute and more.

### Scroll

Tie animation to scroll position, smooth the scroll itself, or react to wheel and swipe input.

- [ScrollTrigger](plugins/scrolltrigger.md): Start, scrub, pin and snap animations based on scroll position.
- [ScrollSmoother](plugins/scrollsmoother.md): Buttery momentum scrolling on top of native scroll, plus easy parallax with data attributes.
- [ScrollToPlugin](plugins/scrollto.md): Animate the scroll position of the window or any scrollable element.
- [Observer](plugins/observer.md): One API for wheel, touch and pointer input. Tells you direction and velocity.

### Text

Split, type, and scramble text.

- [SplitText](plugins/splittext.md): Split text into lines, words and characters so each can animate. Handles masks, resizing and screen readers.
- [ScrambleTextPlugin](plugins/scrambletext.md): Replace text with a decoding, randomized-character effect.
- [TextPlugin](plugins/textplugin.md): Swap text content character by character or word by word. The classic typewriter.

### SVG and paths

Draw strokes, morph shapes, and move things along curves.

- [DrawSVGPlugin](plugins/drawsvg.md): Draw and erase SVG strokes. Animate which segment of a line is visible.
- [MorphSVGPlugin](plugins/morphsvg.md): Morph any SVG shape into any other, even with different point counts.
- [MotionPathPlugin](plugins/motionpath.md): Move any element along an SVG path or through a list of points, optionally rotating to face the direction.

### Drag, throw and physics

Direct manipulation with momentum, plus physics-based motion without a physics engine.

- [Draggable](plugins/draggable.md): Make anything draggable, spinnable or scrollable with mouse and touch. Bounds, snapping, hit testing.
- [InertiaPlugin](plugins/inertia.md): Momentum. Keeps a value moving at its current velocity and glides to a stop, with optional snapping.
- [Physics2DPlugin](plugins/physics2d.md): Launch elements with velocity, angle, gravity and friction. Instant particle effects.
- [PhysicsPropsPlugin](plugins/physicsprops.md): Give any individual property its own velocity, acceleration and friction.

### Layout transitions

Animate between two DOM states that CSS cannot transition.

- [Flip](plugins/flip.md): Record where things are, change the DOM however you like, then animate smoothly from the old layout to the new.

### Custom easing

When the built-in eases are close but not quite the feel you want.

- [CustomEase](plugins/customease.md): Any ease you can draw: SVG path data or a cubic-bezier, including overshoots.
- [CustomBounce](plugins/custombounce.md): Bounce eases you can tune, plus a matching squash-and-stretch ease.
- [CustomWiggle](plugins/customwiggle.md): Wiggle and shake eases that oscillate and return to the start.
- [EasePack](plugins/easepack.md): Three specialty eases: SlowMo, RoughEase and ExpoScaleEase.

### Canvas renderers

Adapters that let GSAP animate objects in third-party canvas libraries.

- [PixiPlugin](plugins/pixi.md): Animate PixiJS display objects with friendly property names, including color filters and blur.
- [EaselPlugin](plugins/easel.md): Adapter for EaselJS (CreateJS) color filters and frames. Legacy.
- [CSSRulePlugin](plugins/cssrule.md): Animate styles inside a CSS rule, including ::before and ::after. Legacy: CSS variables do this better now.

### Development tools

Use while building. Leave them out of production.

- [GSDevTools](plugins/gsdevtools.md): A scrubber, play controls, speed and loop range for any timeline while you build.
- [MotionPathHelper](plugins/motionpathhelper.md): Edit a motion path visually in the browser by dragging anchors, then copy the path data into your code.

## Use cases

- [Text](use-cases/text.md): Headline reveals, line-by-line intros, typewriter effects, decode effects, kinetic type, scroll-scrubbed text.
- [Images and media](use-cases/images.md): Reveal wipes, parallax, zoom on scroll, hover zoom, galleries opening into lightboxes, video scrubbing.
- [SVG, icons and illustrations](use-cases/svg.md): Line drawing, signatures, logo builds, icon morphs (play/pause, menu/close), animated diagrams.
- [Scroll experiences](use-cases/scroll.md): Reveal on scroll, pinned storytelling, horizontal sections, progress bars, snapping chapters, smooth scrolling, anchor links.
- [Layout and UI state changes](use-cases/layout.md): Grid/list toggles, filtering and sorting cards, accordions, tabs, expanding cards, reordering lists.
- [Mouse, touch and drag](use-cases/interaction.md): Custom cursors, magnetic buttons, tilt cards, draggable sliders and carousels, knobs, sortable lists, swipe gestures.
- [Navigation, menus and modals](use-cases/nav.md): Hamburger menus, full-screen overlays, dropdowns, side drawers, modals, toasts.
- [Page loads and transitions](use-cases/pageload.md): Preloaders, intro sequences, route transitions in React or Next, staged hero builds.
- [Numbers, data and charts](use-cases/data.md): KPI counters, animated bar and line charts, progress rings, stat dashboards, price changes.
- [Particles, physics and playful motion](use-cases/physics.md): Confetti, sparks, bouncing balls, falling items, spinning wheels, game-like feel.
- [Canvas, WebGL, three.js and Pixi](use-cases/canvas.md): 3D product viewers, shader effects, generative art, games, charts drawn on canvas.
- [Motion along paths](use-cases/paths.md): Planes and cars following routes, orbiting elements, maps, journeys drawn along a curve.
- [Loops, marquees and carousels](use-cases/loops.md): Logo tickers, infinite carousels, rotating testimonials, ambient background loops.
- [Feedback and micro-interactions](use-cases/feedback.md): Form error shakes, success checkmarks, button presses, like/heart pops, copied confirmations.
- [Responsive and reduced motion](use-cases/responsive.md): Different animations on phone and desktop, turning heavy effects off on small screens, respecting reduced-motion settings.
- [Debugging and tuning](use-cases/debug.md): Tuning timing, scrubbing through long sequences, checking scroll start and end positions.

## Showcase effects with full code

- [Scrubbed bento gallery](showcase/bento.md): A bento grid of images pins in place and, as you scroll, every tile grows until the grid becomes full-screen photos. Scroll back and it rebuilds.
- [Image mask on scroll](showcase/image-mask.md): A before/after comparison. The section pins and a second image wipes across the first as you scroll, like dragging a comparison slider.
- [Horizontal scrolling gallery](showcase/horizontal-gallery.md): Scrolling down pins a row of images and moves it sideways, then releases the page once the last image is in view. ScrollSmoother adds a soft, eased feel to the whole page.
- [Shader on scroll](showcase/shader-scroll.md): Each image is drawn by a small WebGL shader. Scroll fast and the images ripple and split into colour; stop and they settle back. GSAP measures scroll speed and feeds it to the shader.
- [Pinned panels with overscroll](showcase/pinned-panels.md): Full-screen panels stack like cards: each one pins, shrinks and fades as the next slides over it. A panel taller than the screen scrolls its own content first, so nothing gets cut off.
- [Curve swipe transition](showcase/curve-swipe.md): Click and a curved wave of colour sweeps up and covers the screen; click again and it drains away. Two MorphSVG tweens bend one path from flat, to curved, to full.
- [Rolling text](showcase/rolling-text.md): Four copies of a word roll around a 3D drum, letter by letter, in an endless loop. SplitText breaks each word into letters and a stagger sends them over one after another.
- [Stagger items in on scroll](showcase/stagger-batch.md): A grid of images fades in as you scroll. Images that come into view at the same moment animate as a group, one after another, instead of all at once or one by one.
- [Responsive animation with matchMedia](showcase/responsive.md): Different animations for different screen sizes. Narrow screens get a tall card spinning one way; wide screens get a wide card spinning the other. When the size crosses the breakpoint, GSAP removes one set and builds the other.

## Guidance

- [Plugin picks by project type](project-types.md)
- [When you don't need GSAP, and habits for every project](guidance.md)
