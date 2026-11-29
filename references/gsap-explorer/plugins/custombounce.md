# CustomBounce

Bounce eases you can tune, plus a matching squash-and-stretch ease.

- Group: Custom easing
- Size: 2 KB minified
- Docs: https://gsap.com/docs/v3/Eases/CustomBounce
- Needs [CustomEase](../plugins/customease.md) loaded first.

## Good for

- Balls, coins, icons landing with personality
- Squash and stretch in cartoon motion

## Skip it when

Serious, corporate UI.

## Install and register

```js
import gsap from "gsap";
import { CustomBounce } from "gsap/CustomBounce";
gsap.registerPlugin(CustomBounce);
```

Script tag: `<script src="https://cdn.jsdelivr.net/npm/gsap@3.15.1/dist/CustomBounce.min.js"></script>`

## Example

```js
gsap.registerPlugin(CustomEase, CustomBounce);
CustomBounce.create("myBounce", { strength: 0.6, squash: 3, squashID: "myBounce-squash" });
gsap.from(".ball", { y: -300, duration: 1.5, ease: "myBounce" });
gsap.to(".ball", { scaleX: 1.4, scaleY: 0.6, duration: 1.5, ease: "myBounce-squash",
  transformOrigin: "center bottom" });
```

## Pairs well with

- [CustomEase](../plugins/customease.md)
- [CustomWiggle](../plugins/customwiggle.md)

## Fit by project type

| Project | Fit |
| --- | --- |
| Game, toy or playful widget | Core of the stack |
| Logo and SVG illustration | Worth adding |
| Portfolio or agency site | Situational |
| Marketing landing page | Situational |
| E-commerce and product pages | Situational |
| Web app or dashboard | Situational |
| Mobile-first touch UI | Situational |
| Canvas or WebGL scene | Situational |
| Scrollytelling story | Rarely useful |
| Data viz and infographics | Rarely useful |
