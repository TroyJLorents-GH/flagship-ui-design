# Keyframes

Several steps for one target inside a single tween.

- Group: Core engine
- Size: built into gsap.min.js (71.6 KB)
- Docs: https://gsap.com/resources/keyframes

## Good for

- Paths through multiple values without building a timeline
- Percent-based keyframes like CSS @keyframes

## Skip it when

When steps involve different targets. Use a timeline.

## Example

```js
gsap.to(".box", {
  keyframes: {
    "0%":   { x: 0,   y: 0 },
    "25%":  { x: 200, y: 0,   rotation: 90 },
    "50%":  { x: 200, y: 100 },
    "75%":  { x: 0,   y: 100, rotation: 180 },
    "100%": { x: 0,   y: 0 },
    easeEach: "power2.inOut"
  },
  duration: 3
});
```
