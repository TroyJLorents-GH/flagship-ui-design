# Motion along paths

Planes and cars following routes, orbiting elements, maps, journeys drawn along a curve.

## Start with

1. [MotionPathPlugin](../plugins/motionpath.md)
2. [DrawSVGPlugin](../plugins/drawsvg.md)
3. [MotionPathHelper](../plugins/motionpathhelper.md)

## Recipes

### Draw a route and move along it on scroll

```js
gsap.timeline({ scrollTrigger: { trigger: ".map", scrub: true, pin: true } })
  .from("#route", { drawSVG: 0, ease: "none" })
  .to(".plane", { motionPath: { path: "#route", align: "#route", autoRotate: true, alignOrigin: [0.5, 0.5] }, ease: "none" }, 0);
```

### Edit the curve by hand while building

```js
// remove before going live
MotionPathHelper.create(".plane", { path: "#route" });
```

## Words that signal this use case

path, along a path, curve, route, map, orbit, follow a line, journey, plane, car, trajectory, rollercoaster, track
