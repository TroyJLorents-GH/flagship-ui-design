# Curve swipe transition

Click and a curved wave of colour sweeps up and covers the screen; click again and it drains away. Two MorphSVG tweens bend one path from flat, to curved, to full.

- Plugins: MorphSVGPlugin, timeline, reverse()
- Credit: [Based on the GSAP demo by GreenSock](https://demos.gsap.com/demo/curve-swipe/)

## Good for

- Page transitions
- Menu overlays and full-screen nav
- Section reveals and intro screens

## How it works

- One SVG path starts as a flat line along the bottom of the screen.
- The first tween morphs it into a curved hump (ease power2.in, so it speeds up).
- The second tween morphs it into a full rectangle (ease power2.out, so it settles).
- The timeline is built reversed, then each click flips tl.reversed(), so it plays forward or backward from wherever it is.

## What to tweak

- Change the Q 50 0 point in the start path to move or sharpen the curve.
- Swap the gradient colours to match your brand.
- To use it as a page transition, play it on link click and change the page in the timeline's onComplete.

Note: Click inside the frame to play it, click again to reverse.

## Scripts

```html
<script src="https://cdn.jsdelivr.net/npm/gsap@3.15.1/dist/gsap.min.js"></script>
<script src="https://cdn.jsdelivr.net/npm/gsap@3.15.1/dist/MorphSVGPlugin.min.js"></script>
```

Image paths such as `demos/img/...` point at placeholder images in the GSAP Explorer site. Swap them for your own.

## HTML

```html
<p class="label">Click me</p>
<div class="wrapper">
  <svg class="transition" viewBox="0 0 100 100" preserveAspectRatio="xMidYMin slice">
    <defs>
      <linearGradient id="grad" x1="0" y1="0" x2="99" y2="99" gradientUnits="userSpaceOnUse">
        <stop offset="0.2" stop-color="rgb(255, 135, 9)" />
        <stop offset="0.7" stop-color="rgb(247, 189, 248)" />
      </linearGradient>
    </defs>
    <path class="path" stroke="url(#grad)" fill="url(#grad)" stroke-width="2px"
      vector-effect="non-scaling-stroke" d="M 0 100 V 100 Q 50 100 100 100 V 100 z" />
  </svg>
</div>
```

## CSS

```css
* { padding: 0; margin: 0; }
html { overflow: hidden; background: #0e100f; cursor: pointer; font-family: system-ui, sans-serif; }
.label { position: fixed; top: 50%; left: 50%; transform: translate(-50%, -50%); color: #fffce1; z-index: 2; font-size: 1.4rem; pointer-events: none; }
.wrapper { display: flex; justify-content: center; align-items: center; min-height: 100vh; }
.transition { position: absolute; inset: 0; width: 100%; height: 100%; }
```

## JavaScript

```js
gsap.registerPlugin(MorphSVGPlugin);

const path = document.querySelector(".path");
const curve = "M 0 100 V 50 Q 50 0 100 50 V 100 z";   // curved hump
const full  = "M 0 100 V 0 Q 50 0 100 0 V 100 z";     // whole screen

const tl = gsap.timeline()
  .to(path, { morphSVG: curve, ease: "power2.in" })
  .to(path, { morphSVG: full, ease: "power2.out" })
  .reverse();   // start at the beginning, waiting

document.body.addEventListener("click", () => tl.reversed(!tl.reversed()));
```
