# Tweens: to, from, fromTo, set

The building block. Animate any numeric property of any object over time.

- Group: Core engine
- Size: built into gsap.min.js (71.6 KB)
- Docs: https://gsap.com/docs/v3/GSAP/Tween

## Good for

- Animating CSS properties and transforms (x, y, rotation, scale)
- Animating plain JS objects, SVG attributes, CSS variables
- Instantly setting values with gsap.set()

## Skip it when

Never. Every other feature sits on top of this.

## Example

```js
gsap.to(".box", { x: 200, rotation: 360, duration: 1 });
gsap.from(".box", { opacity: 0, y: 40 });       // animate in FROM these values
gsap.fromTo(".box", { scale: 0 }, { scale: 1 }); // define both ends
gsap.set(".box", { xPercent: -50 });            // jump, no animation
```
