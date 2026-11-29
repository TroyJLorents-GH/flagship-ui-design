# MotionPathPlugin

Move any element along an SVG path or through a list of points, optionally rotating to face the direction.

- Group: SVG and paths
- Size: 21.5 KB minified
- Docs: https://gsap.com/docs/v3/Plugins/MotionPathPlugin

## Good for

- Paper planes, cars, cursors along a route
- Orbiting elements
- Scroll-driven journeys combined with ScrollTrigger

## Skip it when

Straight-line motion. A normal x/y tween is simpler.

## Install and register

```js
import gsap from "gsap";
import { MotionPathPlugin } from "gsap/MotionPathPlugin";
gsap.registerPlugin(MotionPathPlugin);
```

Script tag: `<script src="https://cdn.jsdelivr.net/npm/gsap@3.15.1/dist/MotionPathPlugin.min.js"></script>`

## Example

```js
gsap.registerPlugin(MotionPathPlugin);
gsap.to(".plane", {
  duration: 4, ease: "power1.inOut",
  motionPath: { path: "#route", align: "#route", alignOrigin: [0.5, 0.5], autoRotate: true }
});
```

## Pairs well with

- [DrawSVGPlugin](../plugins/drawsvg.md)
- [ScrollTrigger](../plugins/scrolltrigger.md)
- [MotionPathHelper](../plugins/motionpathhelper.md)

## Fit by project type

| Project | Fit |
| --- | --- |
| Logo and SVG illustration | Core of the stack |
| Game, toy or playful widget | Core of the stack |
| Scrollytelling story | Worth adding |
| Data viz and infographics | Worth adding |
| Canvas or WebGL scene | Worth adding |
| Portfolio or agency site | Situational |
| Marketing landing page | Situational |
| Mobile-first touch UI | Situational |
| E-commerce and product pages | Rarely useful |
| Web app or dashboard | Rarely useful |
