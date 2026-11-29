# Built-in eases

Change the feel of motion without changing anything else.

- Group: Core engine
- Size: built into gsap.min.js (71.6 KB)
- Docs: https://gsap.com/docs/v3/Eases

## Good for

- power2.out for most UI entrances
- back.out for playful overshoot
- elastic and bounce for toy-like feedback
- "none" for scrubbed or constant-speed motion

## Skip it when

Nothing to skip. Just avoid default-everything; pick an ease on purpose.

## Example

```js
gsap.to(".ball", { x: 300, ease: "power3.inOut" });
gsap.to(".ball", { x: 300, ease: "back.out(1.7)" });
gsap.to(".ball", { x: 300, ease: "elastic.out(1, 0.3)" });
gsap.to(".ball", { x: 300, ease: "steps(6)" });
```
