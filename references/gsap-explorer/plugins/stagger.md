# Staggers

Offset the start time of each target. Works on lists and grids.

- Group: Core engine
- Size: built into gsap.min.js (71.6 KB)
- Docs: https://gsap.com/resources/getting-started/Staggers

## Good for

- Lists, grids, letters, icons entering together
- Ripple effects from a point with grid staggers

## Skip it when

When elements must start together.

## Example

```js
gsap.to(".dot", {
  scale: 0.2,
  stagger: { each: 0.04, grid: "auto", from: "center", ease: "power2.in" },
  yoyo: true, repeat: 1
});
```
