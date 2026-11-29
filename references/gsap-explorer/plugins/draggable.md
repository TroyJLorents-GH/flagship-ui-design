# Draggable

Make anything draggable, spinnable or scrollable with mouse and touch. Bounds, snapping, hit testing.

- Group: Drag, throw and physics
- Size: 34.9 KB minified
- Docs: https://gsap.com/docs/v3/Plugins/Draggable

## Good for

- Sliders, knobs and dials
- Drag-and-drop and sortable lists
- Swipeable cards and carousels
- Before/after image comparisons

## Skip it when

Simple scroll containers. Native scrolling is better there.

## Install and register

```js
import gsap from "gsap";
import { Draggable } from "gsap/Draggable";
gsap.registerPlugin(Draggable);
```

Script tag: `<script src="https://cdn.jsdelivr.net/npm/gsap@3.15.1/dist/Draggable.min.js"></script>`

## Example

```js
gsap.registerPlugin(Draggable, InertiaPlugin);
Draggable.create(".card", {
  type: "x,y",
  bounds: ".table",
  inertia: true,              // throw it (needs InertiaPlugin)
  edgeResistance: 0.65,
  onDragEnd() { if (this.hitTest(".bin", "50%")) remove(this.target); }
});
Draggable.create(".knob", { type: "rotation" });
```

## Pairs well with

- [InertiaPlugin](../plugins/inertia.md)
- [Flip](../plugins/flip.md)
- [Observer](../plugins/observer.md)

## Fit by project type

| Project | Fit |
| --- | --- |
| Web app or dashboard | Core of the stack |
| Game, toy or playful widget | Core of the stack |
| Mobile-first touch UI | Core of the stack |
| E-commerce and product pages | Worth adding |
| Portfolio or agency site | Situational |
| Marketing landing page | Situational |
| Scrollytelling story | Situational |
| Data viz and infographics | Situational |
| Canvas or WebGL scene | Situational |
| Logo and SVG illustration | Rarely useful |
