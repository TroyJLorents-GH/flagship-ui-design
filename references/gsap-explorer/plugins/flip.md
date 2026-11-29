# Flip

Record where things are, change the DOM however you like, then animate smoothly from the old layout to the new.

- Group: Layout transitions
- Size: 25 KB minified
- Docs: https://gsap.com/docs/v3/Plugins/Flip

## Good for

- Filtering and sorting product grids
- Grid to list view toggles
- Card that expands into a detail view
- Moving an element into a different parent

## Skip it when

Changes CSS transitions already handle (a color, a single transform).

## Install and register

```js
import gsap from "gsap";
import { Flip } from "gsap/Flip";
gsap.registerPlugin(Flip);
```

Script tag: `<script src="https://cdn.jsdelivr.net/npm/gsap@3.15.1/dist/Flip.min.js"></script>`

## Example

```js
gsap.registerPlugin(Flip);
const state = Flip.getState(".item");
container.classList.toggle("list-view");   // any DOM change
Flip.from(state, {
  duration: 0.6, ease: "power2.inOut", stagger: 0.02, absolute: true,
  onEnter: els => gsap.fromTo(els, { opacity: 0 }, { opacity: 1 }),
  onLeave: els => gsap.to(els, { opacity: 0 })
});
```

## Pairs well with

- [Draggable](../plugins/draggable.md)
- [ScrollTrigger](../plugins/scrolltrigger.md)

## Fit by project type

| Project | Fit |
| --- | --- |
| E-commerce and product pages | Core of the stack |
| Web app or dashboard | Core of the stack |
| Portfolio or agency site | Worth adding |
| Data viz and infographics | Worth adding |
| Mobile-first touch UI | Worth adding |
| Marketing landing page | Situational |
| Scrollytelling story | Situational |
| Game, toy or playful widget | Situational |
| Logo and SVG illustration | Rarely useful |
| Canvas or WebGL scene | Rarely useful |
