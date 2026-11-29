# GSAP eases: picking, drawing, and the ease plugins

The ease sets the personality of a motion more than the duration does. Pick it on purpose, graph it when tuning, and never ship the library default (`power1.out`) by accident. API tables are in `gsap-field-guide.md` (Eases); this file holds the working demos from the GSAP docs, condensed and adapted.

Live versions of every demo here are in lab section 19 (ssets/motion-lab-reference.html, #easelab-section; write-up in ether-lab-guide.md §21).

Sources: gsap.com/docs/v3/Eases (Ease Visualizer, CustomEase, CustomBounce, CustomWiggle, ExpoScaleEase). The lab pins GSAP 3.15.1; the field guide was written against 3.13 and the APIs below are unchanged.

## Loading

```html
<script src="https://cdn.jsdelivr.net/npm/gsap@3.15.1/dist/gsap.min.js"></script>
<script src="https://cdn.jsdelivr.net/npm/gsap@3.15.1/dist/CustomEase.min.js"></script>
<script src="https://cdn.jsdelivr.net/npm/gsap@3.15.1/dist/CustomBounce.min.js"></script>  <!-- needs CustomEase -->
<script src="https://cdn.jsdelivr.net/npm/gsap@3.15.1/dist/CustomWiggle.min.js"></script>  <!-- needs CustomEase -->
<script src="https://cdn.jsdelivr.net/npm/gsap@3.15.1/dist/EasePack.min.js"></script>      <!-- ExpoScale, Rough, SlowMo -->
<script>gsap.registerPlugin(CustomEase, CustomBounce, CustomWiggle, ExpoScaleEase, RoughEase, SlowMo);</script>
```

npm: `import { CustomEase } from "gsap/CustomEase"` and so on; `ExpoScaleEase, RoughEase, SlowMo` come from `"gsap/EasePack"`.

## Choosing an ease

| Motion | Ease | Why |
|---|---|---|
| Something arriving (reveal, modal open, card in) | `power3.out` / `expo.out` | Fast start, soft landing: reads as responsive |
| Something leaving | `power2.in` | Accelerates away; short duration |
| Moving across the screen, layout changes, Flip | `power2.inOut` / `power3.inOut` | Starts and stops gently at both ends |
| Scrubbed by scroll, constant rotation, marquees | `none` | The scroll or loop supplies the timing; any curve fights it |
| Playful UI (toggle, like, badge pop) | `back.out(1.7)`, `elastic.out(1, 0.4)` | One overshoot reads as springy; keep it to small elements |
| Clocks, sprite sheets, typewriter, counters by step | `steps(n)` | Discrete frames |
| Physical drop with squash | CustomBounce + its `-squash` ease | Bounce and deformation stay in sync |
| Error shake, alert, nudge | CustomWiggle `easeOut` | Oscillates and returns home |
| Zooms over a big scale range (1 to 8+) | `expoScale(start, end, template)` | Makes the zoom look constant-speed to the eye |
| Brand signature curve | CustomEase from SVG path data | One recognisable curve reused everywhere |

Pick one house curve per page (often a CustomEase) and set it with `gsap.defaults({ ease, duration })`; deviate only for a reason in the table.

## Graphing an ease (tuning tool)

`CustomEase.getSVGData(ease, { width, height, x, y, path })` writes any ease, built-in or custom, into an SVG `<path>`. Use it while tuning, and in lab or docs pages that teach motion.

```js
// Draw every candidate ease side by side to compare
["power2.out", "expo.out", "back.out(1.7)", "myBounce"].forEach((name, i) => {
  CustomEase.getSVGData(name, { width: 240, height: 120, path: `#curve-${i}` });
});
```

## CustomEase: draw your own curve

```js
CustomEase.create("house", "M0,0 C0.22,0.9 0.36,1 1,1");   // SVG path data in a 1x1 box
gsap.defaults({ ease: "house", duration: 0.8 });
// Build the path in the Ease Visualizer (gsap.com/docs/v3/Eases), then copy it here.
```

## CustomBounce: bounce with matching squash

Demo: a ball drops and bounces; a second tween uses the generated `-squash` ease to flatten it on each impact. Both curves are graphed.

```js
CustomBounce.create("myBounce", { strength: 0.7, squash: 3 });   // strength 0–1; squash creates "myBounce-squash"
const tl = gsap.timeline({ onUpdate: () => slider.value = tl.progress() });
tl.to("#ball", { y: 550, duration: 3, ease: "myBounce" })
  .to("#ball", { scaleY: 0.5, scaleX: 1.3, duration: 3, ease: "myBounce-squash", transformOrigin: "bottom" }, 0);

CustomEase.getSVGData("myBounce",        { path: "#bounce", width: 700, height: 500 });
CustomEase.getSVGData("myBounce-squash", { path: "#squash", width: 700, height: 500 });

slider.addEventListener("input", () => tl.progress(slider.value).pause());   // scrub the timeline
playBtn.onclick = () => tl.progress() === 1 ? tl.restart() : tl.play();
```

Options: `strength` (0–1, bounciness), `squash` (frames of squash per impact), `squashID` (name for the squash ease), `endAtStart` (end the tween where it began; good for a ball that lands back on a shelf).

Use for: things that fall or drop into place (an item into a cart, a notification badge, a pin onto a map). Avoid on text and large panels.

## CustomWiggle: oscillate and return home

Demo: five balls, one per wiggle type, each with its curve graphed above it; click a box to replay that type.

```js
const wiggles = 10;
["easeOut", "easeInOut", "anticipate", "uniform", "random"].forEach(type => {
  CustomWiggle.create("Wiggle." + type, { wiggles, type });
  CustomEase.getSVGData("Wiggle." + type, { width: 248, height: 73, x: 1, y: 2, path: `#${type}SVG` });
});
gsap.to("#easeOutBall", { x: 100, duration: 2, ease: "Wiggle.easeOut" });
// The tween's end value is the swing amplitude; the element returns to its start.
```

| type | Shape | Use |
|---|---|---|
| `easeOut` | Big swings decaying to rest | Form error shake, "wrong password" |
| `easeInOut` | Grows then decays | Attention nudge on an idle button |
| `anticipate` | Pulls back, then fast oscillation | Something about to launch or open |
| `uniform` | Constant amplitude | Ringing bell, vibrating phone (looped) |
| `random` | Irregular | Glitch, nervous energy |

Options: `wiggles` (count), `type`, `invert: true` (start in the opposite direction), `amplitudeEase` and `timingEase` (full control of the envelope). Keep shakes under 0.5 s and amplitude small (6–10 px) in UI.

## ExpoScaleEase: zooms that look constant-speed

A linear scale from 1 to 8 looks fast at first and then crawls, because each step is a smaller fraction of the current size. `expoScale(start, end, template)` corrects for that.

```js
gsap.to(".map", { scale: 8, duration: 4, ease: "expoScale(1, 8, power1.inOut)" });
```

Demo, infinite zoom: a stack of images, each a close crop of the next; each image scales 1 → 2 with `expoScale(1, 2)` while the next fades in at the same apparent size, so the zoom never ends. The GSAP demo puts it next to a linear version so the difference is obvious.

```js
const imgs = gsap.utils.toArray("#zoom img"), fade = 0.5, dur = 1;
const partial = 2 + ExpoScaleEase.config(2, 4)(fade / dur) * 2;  // v3: config() returns the ease function   // keep scaling the outgoing image
const tl = gsap.timeline({ repeat: -1 });
imgs.forEach((img, i) => {
  if (i) tl.to(imgs[i - 1], { duration: fade, scale: partial, ease: `expoScale(2, ${partial})` })
           .set(imgs[i - 1], { visibility: "hidden" });
  tl.to(img, { duration: fade, autoAlpha: 1 }, "-=" + fade)
    .to(img, { duration: dur, scale: 2, ease: "expoScale(1, 2)" }, "-=" + fade);
});
tl.duration(20);
```

Use for: map dives, "zoom into the product" heroes, infinite-zoom storytelling, scale-on-scroll with `scrub` (the ease still applies inside the scrubbed tween).

## RoughEase and SlowMo

```js
gsap.to(".flicker", { autoAlpha: 0.2, duration: 1, ease: "rough({ template: none.out, strength: 1, points: 20, taper: 'none', randomize: true, clamp: true })" });
gsap.to(".title", { x: 600, duration: 3, ease: "slow(0.7, 0.7, false)" });   // fast in, slow middle, fast out
```

## Reduced motion

Under `prefers-reduced-motion: reduce`, bounce, wiggle, rough and elastic become instant state changes (or a short opacity fade); zooms jump to the end frame. Wrap them in `gsap.matchMedia()` like everything else.
