# quickTo and quickSetter

Fast reusable setters for values that change many times a second.

- Group: Core engine
- Size: built into gsap.min.js (71.6 KB)
- Docs: https://gsap.com/docs/v3/GSAP/gsap.quickTo()

## Good for

- Cursor followers and magnetic buttons
- Mouse parallax
- Anything wired to pointermove

## Skip it when

One-off tweens. Use gsap.to() there.

## Example

```js
const xTo = gsap.quickTo(".follower", "x", { duration: 0.5, ease: "power3" });
const yTo = gsap.quickTo(".follower", "y", { duration: 0.5, ease: "power3" });
window.addEventListener("pointermove", e => { xTo(e.clientX); yTo(e.clientY); });
```
