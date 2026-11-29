# CustomEase

Any ease you can draw: SVG path data or a cubic-bezier, including overshoots.

- Group: Custom easing
- Size: 7 KB minified
- Docs: https://gsap.com/docs/v3/Eases/CustomEase

## Good for

- Matching a motion spec from a designer (cubic-bezier values from Figma or After Effects)
- Signature brand motion
- Ease curves with multiple bumps

## Skip it when

When power, back, expo already feel right.

## Install and register

```js
import gsap from "gsap";
import { CustomEase } from "gsap/CustomEase";
gsap.registerPlugin(CustomEase);
```

Script tag: `<script src="https://cdn.jsdelivr.net/npm/gsap@3.15.1/dist/CustomEase.min.js"></script>`

## Example

```js
gsap.registerPlugin(CustomEase);
CustomEase.create("brand", "0.7, 0, 0.2, 1");   // cubic-bezier values
CustomEase.create("hop", "M0,0 C0.2,0.6 0.3,1.2 0.5,1 0.7,0.9 0.8,1 1,1");
gsap.to(".box", { x: 300, ease: "brand" });
```

## Pairs well with

- [CustomBounce](../plugins/custombounce.md)
- [CustomWiggle](../plugins/customwiggle.md)

## Fit by project type

| Project | Fit |
| --- | --- |
| Portfolio or agency site | Worth adding |
| Marketing landing page | Worth adding |
| Scrollytelling story | Worth adding |
| Web app or dashboard | Worth adding |
| Logo and SVG illustration | Worth adding |
| Game, toy or playful widget | Worth adding |
| E-commerce and product pages | Situational |
| Data viz and infographics | Situational |
| Mobile-first touch UI | Situational |
| Canvas or WebGL scene | Situational |
