# MotionPathHelper

Edit a motion path visually in the browser by dragging anchors, then copy the path data into your code.

- Group: Development tools
- Size: 43.3 KB minified
- Docs: https://gsap.com/docs/v3/Plugins/MotionPathHelper
- Needs [MotionPathPlugin](../plugins/motionpath.md) loaded first.
- Development tool: leave it out of production builds.

## Good for

- Designing a motion path without a vector app
- Tweaking an existing path in place

## Skip it when

Production builds. It is an editor, not a runtime feature.

## Install and register

```js
import gsap from "gsap";
import { MotionPathHelper } from "gsap/MotionPathHelper";
gsap.registerPlugin(MotionPathHelper);
```

Script tag: `<script src="https://cdn.jsdelivr.net/npm/gsap@3.15.1/dist/MotionPathHelper.min.js"></script>`

## Example

```js
gsap.registerPlugin(MotionPathPlugin, MotionPathHelper);
const tween = gsap.to(".dot", { motionPath: { path: "#route" }, duration: 3 });
MotionPathHelper.create(tween);   // drag anchors, then press Copy Motion Path
```

## Pairs well with

- [MotionPathPlugin](../plugins/motionpath.md)

## Fit by project type

| Project | Fit |
| --- | --- |
| Logo and SVG illustration | Worth adding |
| Game, toy or playful widget | Worth adding |
| Portfolio or agency site | Situational |
| Marketing landing page | Situational |
| Scrollytelling story | Situational |
| Data viz and infographics | Situational |
| Canvas or WebGL scene | Situational |
| E-commerce and product pages | Rarely useful |
| Web app or dashboard | Rarely useful |
| Mobile-first touch UI | Rarely useful |
