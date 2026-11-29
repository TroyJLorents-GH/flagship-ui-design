# DrawSVGPlugin

Draw and erase SVG strokes. Animate which segment of a line is visible.

- Group: SVG and paths
- Size: 4.2 KB minified
- Docs: https://gsap.com/docs/v3/Plugins/DrawSVGPlugin

## Good for

- Signatures and handwriting
- Line-art illustrations and icons drawing in
- Chart lines and progress rings
- Underlines and connectors driven by scroll

## Skip it when

Filled shapes. It only affects strokes.

## Install and register

```js
import gsap from "gsap";
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin";
gsap.registerPlugin(DrawSVGPlugin);
```

Script tag: `<script src="https://cdn.jsdelivr.net/npm/gsap@3.15.1/dist/DrawSVGPlugin.min.js"></script>`

## Example

```js
gsap.registerPlugin(DrawSVGPlugin);
gsap.from("#signature path", { drawSVG: 0, duration: 2, stagger: 0.3 });
gsap.to("#ring", { drawSVG: "20% 80%" });   // visible segment
gsap.fromTo(".dash", { drawSVG: "0% 10%" }, { drawSVG: "90% 100%", repeat: -1 });
```

## Pairs well with

- [ScrollTrigger](../plugins/scrolltrigger.md)
- [MorphSVGPlugin](../plugins/morphsvg.md)
- [MotionPathPlugin](../plugins/motionpath.md)

## Fit by project type

| Project | Fit |
| --- | --- |
| Data viz and infographics | Core of the stack |
| Logo and SVG illustration | Core of the stack |
| Portfolio or agency site | Worth adding |
| Marketing landing page | Worth adding |
| Scrollytelling story | Worth adding |
| E-commerce and product pages | Situational |
| Web app or dashboard | Situational |
| Game, toy or playful widget | Situational |
| Mobile-first touch UI | Situational |
| Canvas or WebGL scene | Rarely useful |
