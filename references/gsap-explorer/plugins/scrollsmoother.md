# ScrollSmoother

Buttery momentum scrolling on top of native scroll, plus easy parallax with data attributes.

- Group: Scroll
- Size: 13.1 KB minified
- Docs: https://gsap.com/docs/v3/Plugins/ScrollSmoother
- Needs [ScrollTrigger](../plugins/scrolltrigger.md) loaded first.

## Good for

- Portfolios and brand sites that want a premium feel
- Parallax with data-speed and data-lag
- Pages already using ScrollTrigger heavily

## Skip it when

Content-heavy pages, forms and apps. Some users find smoothed scroll slow; keep it optional or subtle. Needs a wrapper structure around your whole page.

## Install and register

```js
import gsap from "gsap";
import { ScrollSmoother } from "gsap/ScrollSmoother";
gsap.registerPlugin(ScrollSmoother);
```

Script tag: `<script src="https://cdn.jsdelivr.net/npm/gsap@3.15.1/dist/ScrollSmoother.min.js"></script>`

## Example

```js
<!-- structure -->
<div id="smooth-wrapper"><div id="smooth-content"> ...page... </div></div>

gsap.registerPlugin(ScrollTrigger, ScrollSmoother);
ScrollSmoother.create({ smooth: 1.2, effects: true });
<!-- parallax with attributes -->
<img data-speed="0.8"> <h2 data-lag="0.3">
```

## Pairs well with

- [ScrollTrigger](../plugins/scrolltrigger.md)

## Fit by project type

| Project | Fit |
| --- | --- |
| Portfolio or agency site | Core of the stack |
| Marketing landing page | Worth adding |
| Scrollytelling story | Worth adding |
| E-commerce and product pages | Situational |
| Mobile-first touch UI | Situational |
| Canvas or WebGL scene | Situational |
| Web app or dashboard | Rarely useful |
| Data viz and infographics | Rarely useful |
| Logo and SVG illustration | Rarely useful |
| Game, toy or playful widget | Rarely useful |
