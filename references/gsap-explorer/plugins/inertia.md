# InertiaPlugin

Momentum. Keeps a value moving at its current velocity and glides to a stop, with optional snapping.

- Group: Drag, throw and physics
- Size: 7.2 KB minified
- Docs: https://gsap.com/docs/v3/Plugins/InertiaPlugin

## Good for

- Throwable Draggables
- Prize wheels and dials that land on a slot
- Carousels that coast and snap to a card

## Skip it when

Anything not driven by user input velocity.

## Install and register

```js
import gsap from "gsap";
import { InertiaPlugin } from "gsap/InertiaPlugin";
gsap.registerPlugin(InertiaPlugin);
```

Script tag: `<script src="https://cdn.jsdelivr.net/npm/gsap@3.15.1/dist/InertiaPlugin.min.js"></script>`

## Example

```js
gsap.registerPlugin(Draggable, InertiaPlugin);
Draggable.create(".wheel", {
  type: "rotation",
  inertia: true,
  snap: (value) => Math.round(value / 45) * 45   // land on a slice
});
// or track any property and coast: InertiaPlugin.track(obj, "x");
// gsap.to(obj, { inertia: { x: "auto" } });
```

## Pairs well with

- [Draggable](../plugins/draggable.md)

## Fit by project type

| Project | Fit |
| --- | --- |
| Game, toy or playful widget | Core of the stack |
| Mobile-first touch UI | Core of the stack |
| E-commerce and product pages | Worth adding |
| Web app or dashboard | Worth adding |
| Portfolio or agency site | Situational |
| Marketing landing page | Situational |
| Scrollytelling story | Situational |
| Canvas or WebGL scene | Situational |
| Data viz and infographics | Rarely useful |
| Logo and SVG illustration | Rarely useful |
