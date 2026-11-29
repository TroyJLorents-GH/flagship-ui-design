# PhysicsPropsPlugin

Give any individual property its own velocity, acceleration and friction.

- Group: Drag, throw and physics
- Size: 1.9 KB minified
- Docs: https://gsap.com/docs/v3/Plugins/PhysicsPropsPlugin

## Good for

- Things that accelerate or decelerate naturally
- Spinning with friction
- Non-transform properties with physics feel

## Skip it when

2D projectile motion. Physics2DPlugin is simpler for that.

## Install and register

```js
import gsap from "gsap";
import { PhysicsPropsPlugin } from "gsap/PhysicsPropsPlugin";
gsap.registerPlugin(PhysicsPropsPlugin);
```

Script tag: `<script src="https://cdn.jsdelivr.net/npm/gsap@3.15.1/dist/PhysicsPropsPlugin.min.js"></script>`

## Example

```js
gsap.registerPlugin(PhysicsPropsPlugin);
gsap.to(".car", {
  duration: 2,
  physicsProps: {
    x: { velocity: 0, acceleration: 300 },       // speeds up
    rotation: { velocity: 720, friction: 0.2 }   // slows down
  }
});
```

## Pairs well with

- [Physics2DPlugin](../plugins/physics2d.md)

## Fit by project type

| Project | Fit |
| --- | --- |
| Game, toy or playful widget | Worth adding |
| Canvas or WebGL scene | Worth adding |
| Data viz and infographics | Situational |
| Logo and SVG illustration | Situational |
| Portfolio or agency site | Rarely useful |
| Marketing landing page | Rarely useful |
| Scrollytelling story | Rarely useful |
| E-commerce and product pages | Rarely useful |
| Web app or dashboard | Rarely useful |
| Mobile-first touch UI | Rarely useful |
