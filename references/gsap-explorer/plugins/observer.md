# Observer

One API for wheel, touch and pointer input. Tells you direction and velocity.

- Group: Scroll
- Size: 9.8 KB minified
- Docs: https://gsap.com/docs/v3/Plugins/Observer

## Good for

- Full-screen slide sections that change on one wheel tick or swipe
- Swipe gestures on mobile
- Custom scroll-jacked experiences

## Skip it when

Normal scrolling pages. ScrollTrigger already watches scroll.

## Install and register

```js
import gsap from "gsap";
import { Observer } from "gsap/Observer";
gsap.registerPlugin(Observer);
```

Script tag: `<script src="https://cdn.jsdelivr.net/npm/gsap@3.15.1/dist/Observer.min.js"></script>`

## Example

```js
gsap.registerPlugin(Observer);
Observer.create({
  target: window,
  type: "wheel,touch,pointer",
  onUp: () => goTo(index - 1),
  onDown: () => goTo(index + 1),
  tolerance: 10,
  preventDefault: true
});
```

## Pairs well with

- [ScrollToPlugin](../plugins/scrollto.md)
- [Draggable](../plugins/draggable.md)

## Fit by project type

| Project | Fit |
| --- | --- |
| Mobile-first touch UI | Core of the stack |
| Portfolio or agency site | Worth adding |
| Scrollytelling story | Worth adding |
| Game, toy or playful widget | Worth adding |
| Canvas or WebGL scene | Worth adding |
| Marketing landing page | Situational |
| E-commerce and product pages | Situational |
| Web app or dashboard | Situational |
| Data viz and infographics | Rarely useful |
| Logo and SVG illustration | Rarely useful |
