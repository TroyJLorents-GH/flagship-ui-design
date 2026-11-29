# MorphSVGPlugin

Morph any SVG shape into any other, even with different point counts.

- Group: SVG and paths
- Size: 20.7 KB minified
- Docs: https://gsap.com/docs/v3/Plugins/MorphSVGPlugin

## Good for

- Icon transitions (play to pause, menu to close)
- Logo reveals and shape-shifting illustrations
- Blobs and organic backgrounds

## Skip it when

Simple icon swaps where a crossfade reads fine. Very complex paths can be heavy to compute.

## Install and register

```js
import gsap from "gsap";
import { MorphSVGPlugin } from "gsap/MorphSVGPlugin";
gsap.registerPlugin(MorphSVGPlugin);
```

Script tag: `<script src="https://cdn.jsdelivr.net/npm/gsap@3.15.1/dist/MorphSVGPlugin.min.js"></script>`

## Example

```js
gsap.registerPlugin(MorphSVGPlugin);
MorphSVGPlugin.convertToPath("circle, rect");
gsap.to("#play", { morphSVG: "#pause", duration: 0.4 });
gsap.to("#blob", { morphSVG: { shape: "#star", type: "rotational" } });
```

## Pairs well with

- [DrawSVGPlugin](../plugins/drawsvg.md)
- [MotionPathPlugin](../plugins/motionpath.md)

## Fit by project type

| Project | Fit |
| --- | --- |
| Logo and SVG illustration | Core of the stack |
| Portfolio or agency site | Worth adding |
| Web app or dashboard | Worth adding |
| Marketing landing page | Situational |
| Scrollytelling story | Situational |
| E-commerce and product pages | Situational |
| Data viz and infographics | Situational |
| Game, toy or playful widget | Situational |
| Mobile-first touch UI | Situational |
| Canvas or WebGL scene | Situational |
