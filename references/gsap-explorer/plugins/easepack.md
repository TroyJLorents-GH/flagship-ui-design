# EasePack

Three specialty eases: SlowMo, RoughEase and ExpoScaleEase.

- Group: Custom easing
- Size: 2.4 KB minified
- Docs: https://gsap.com/docs/v3/Eases/SlowMo

## Good for

- SlowMo: fast in, slow middle, fast out (text flying past)
- RoughEase: jittery, flickering, glitchy motion
- ExpoScaleEase: zooms that feel even at every scale

## Skip it when

Most projects. Reach for it when one of those three effects is exactly what you need.

## Install and register

```js
import gsap from "gsap";
import { EasePack } from "gsap/EasePack";
gsap.registerPlugin(EasePack);
```

Script tag: `<script src="https://cdn.jsdelivr.net/npm/gsap@3.15.1/dist/EasePack.min.js"></script>`

## Example

```js
gsap.registerPlugin(EasePack);
gsap.to(".word", { x: 400, ease: "slow(0.7, 0.7, false)" });
gsap.to(".flicker", { opacity: 1, ease: RoughEase.config({ points: 30, strength: 2 }) });
gsap.to(".map", { scale: 8, ease: "expoScale(1, 8)" });
```

## Pairs well with

- [CustomEase](../plugins/customease.md)

## Fit by project type

| Project | Fit |
| --- | --- |
| Scrollytelling story | Worth adding |
| Game, toy or playful widget | Worth adding |
| Portfolio or agency site | Situational |
| Marketing landing page | Situational |
| Data viz and infographics | Situational |
| Logo and SVG illustration | Situational |
| Canvas or WebGL scene | Situational |
| E-commerce and product pages | Rarely useful |
| Web app or dashboard | Rarely useful |
| Mobile-first touch UI | Rarely useful |
