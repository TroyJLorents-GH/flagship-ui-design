# Physics2DPlugin

Launch elements with velocity, angle, gravity and friction. Instant particle effects.

- Group: Drag, throw and physics
- Size: 2.2 KB minified
- Docs: https://gsap.com/docs/v3/Plugins/Physics2DPlugin

## Good for

- Confetti and celebration bursts
- Sparks, coins and particles
- Thrown objects in games

## Skip it when

Collisions and stacking. Use a real physics engine like Matter.js.

## Install and register

```js
import gsap from "gsap";
import { Physics2DPlugin } from "gsap/Physics2DPlugin";
gsap.registerPlugin(Physics2DPlugin);
```

Script tag: `<script src="https://cdn.jsdelivr.net/npm/gsap@3.15.1/dist/Physics2DPlugin.min.js"></script>`

## Example

```js
gsap.registerPlugin(Physics2DPlugin);
gsap.to(".confetti", {
  duration: 2.5,
  physics2D: { velocity: "random(250, 500)", angle: "random(250, 290)", gravity: 600 },
  rotation: "random(-720, 720)", opacity: 0
});
```

## Pairs well with

- [PhysicsPropsPlugin](../plugins/physicsprops.md)

## Fit by project type

| Project | Fit |
| --- | --- |
| Game, toy or playful widget | Core of the stack |
| Canvas or WebGL scene | Worth adding |
| Marketing landing page | Situational |
| E-commerce and product pages | Situational |
| Web app or dashboard | Situational |
| Logo and SVG illustration | Situational |
| Portfolio or agency site | Rarely useful |
| Scrollytelling story | Rarely useful |
| Data viz and infographics | Rarely useful |
| Mobile-first touch UI | Rarely useful |
