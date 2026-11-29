# CustomWiggle

Wiggle and shake eases that oscillate and return to the start.

- Group: Custom easing
- Size: 2.2 KB minified
- Docs: https://gsap.com/docs/v3/Eases/CustomWiggle
- Needs [CustomEase](../plugins/customease.md) loaded first.

## Good for

- Wrong-password shake
- Attention nudges on a cart or bell icon
- Jelly and wobble effects

## Skip it when

Anything that should settle somewhere new. Wiggles return to where they started.

## Install and register

```js
import gsap from "gsap";
import { CustomWiggle } from "gsap/CustomWiggle";
gsap.registerPlugin(CustomWiggle);
```

Script tag: `<script src="https://cdn.jsdelivr.net/npm/gsap@3.15.1/dist/CustomWiggle.min.js"></script>`

## Example

```js
gsap.registerPlugin(CustomEase, CustomWiggle);
CustomWiggle.create("shake", { wiggles: 6, type: "easeOut" });
gsap.to(".field", { x: 14, duration: 0.6, ease: "shake" });  // returns to x: 0
gsap.to(".bell", { rotation: 25, duration: 1, ease: "shake" });
```

## Pairs well with

- [CustomEase](../plugins/customease.md)
- [CustomBounce](../plugins/custombounce.md)

## Fit by project type

| Project | Fit |
| --- | --- |
| Game, toy or playful widget | Core of the stack |
| E-commerce and product pages | Worth adding |
| Web app or dashboard | Worth adding |
| Logo and SVG illustration | Worth adding |
| Portfolio or agency site | Situational |
| Marketing landing page | Situational |
| Mobile-first touch UI | Situational |
| Canvas or WebGL scene | Situational |
| Scrollytelling story | Rarely useful |
| Data viz and infographics | Rarely useful |
