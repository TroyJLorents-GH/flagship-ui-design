# ScrollTrigger

Start, scrub, pin and snap animations based on scroll position.

- Group: Scroll
- Size: 43.7 KB minified
- Docs: https://gsap.com/docs/v3/Plugins/ScrollTrigger

## Good for

- Reveal-on-scroll sections
- Scrubbed animations that follow the scrollbar
- Pinned sections and horizontal scroll galleries
- Progress bars and parallax

## Skip it when

A short page where a simple fade on load is enough. Or app UIs that do not scroll.

## Install and register

```js
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger);
```

Script tag: `<script src="https://cdn.jsdelivr.net/npm/gsap@3.15.1/dist/ScrollTrigger.min.js"></script>`

## Example

```js
gsap.registerPlugin(ScrollTrigger);
gsap.to(".box", {
  x: 300, rotation: 360,
  scrollTrigger: {
    trigger: ".box",
    start: "top 80%",   // when top of box hits 80% of viewport
    end: "top 20%",
    scrub: true,        // tie progress to scrollbar
    // pin: true, snap: 0.25, markers: true
  }
});
```

## Pairs well with

- [ScrollSmoother](../plugins/scrollsmoother.md)
- [SplitText](../plugins/splittext.md)
- [DrawSVGPlugin](../plugins/drawsvg.md)
- [Flip](../plugins/flip.md)

## Fit by project type

| Project | Fit |
| --- | --- |
| Portfolio or agency site | Core of the stack |
| Marketing landing page | Core of the stack |
| Scrollytelling story | Core of the stack |
| E-commerce and product pages | Worth adding |
| Data viz and infographics | Worth adding |
| Mobile-first touch UI | Worth adding |
| Canvas or WebGL scene | Worth adding |
| Web app or dashboard | Situational |
| Logo and SVG illustration | Situational |
| Game, toy or playful widget | Rarely useful |
