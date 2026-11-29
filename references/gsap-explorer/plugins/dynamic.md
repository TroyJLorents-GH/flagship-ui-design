# Function-based, random and relative values

Give each target a different end value without writing a loop.

- Group: Core engine
- Size: built into gsap.min.js (71.6 KB)
- Docs: https://gsap.com/docs/v3/GSAP/Tween

## Good for

- Scattered, organic layouts
- Relative moves like x: "+=100"
- "random(-100, 100)" strings and per-index functions

## Skip it when

When every target should land in the same place.

## Example

```js
gsap.to(".chip", {
  x: "random(-140, 140, 10)",          // new random value per target
  y: (i) => i * 6,                      // function: index, target, targets
  rotation: "+=180",                    // relative to current value
  repeatRefresh: true, repeat: -1, repeatDelay: 0.6
});
```
