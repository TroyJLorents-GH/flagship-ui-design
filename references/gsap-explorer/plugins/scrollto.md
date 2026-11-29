# ScrollToPlugin

Animate the scroll position of the window or any scrollable element.

- Group: Scroll
- Size: 4 KB minified
- Docs: https://gsap.com/docs/v3/Plugins/ScrollToPlugin

## Good for

- Smooth anchor links and back-to-top buttons
- Scrolling inside carousels and panels
- Jumping to a section with an offset for a sticky header

## Skip it when

Plain anchor jumps where CSS scroll-behavior: smooth is enough.

## Install and register

```js
import gsap from "gsap";
import { ScrollToPlugin } from "gsap/ScrollToPlugin";
gsap.registerPlugin(ScrollToPlugin);
```

Script tag: `<script src="https://cdn.jsdelivr.net/npm/gsap@3.15.1/dist/ScrollToPlugin.min.js"></script>`

## Example

```js
gsap.registerPlugin(ScrollToPlugin);
gsap.to(window, { duration: 1, scrollTo: { y: "#pricing", offsetY: 80 } });
gsap.to(".list", { duration: 0.8, scrollTo: { y: "max" } });
```

## Pairs well with

- [ScrollTrigger](../plugins/scrolltrigger.md)
- [Observer](../plugins/observer.md)

## Fit by project type

| Project | Fit |
| --- | --- |
| Portfolio or agency site | Worth adding |
| Marketing landing page | Worth adding |
| Scrollytelling story | Worth adding |
| E-commerce and product pages | Worth adding |
| Mobile-first touch UI | Worth adding |
| Web app or dashboard | Situational |
| Data viz and infographics | Situational |
| Logo and SVG illustration | Rarely useful |
| Game, toy or playful widget | Rarely useful |
| Canvas or WebGL scene | Rarely useful |
