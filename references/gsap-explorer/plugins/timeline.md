# Timelines and the position parameter

Sequence many tweens, then control the whole sequence as one thing.

- Group: Core engine
- Size: built into gsap.min.js (71.6 KB)
- Docs: https://gsap.com/docs/v3/GSAP/Timeline

## Good for

- Intro sequences and multi-step reveals
- Anything you want to pause, reverse, scrub or seek
- Overlapping steps with "<", "-=0.3", labels

## Skip it when

A single standalone tween. A timeline adds nothing there.

## Example

```js
const tl = gsap.timeline({ defaults: { duration: 0.6, ease: "power2.out" } });
tl.from(".logo", { y: -40, opacity: 0 })
  .from(".title", { x: -60, opacity: 0 }, "-=0.3") // overlap previous
  .from(".cta", { scale: 0 }, "<0.1")               // 0.1s after previous START
  .addLabel("done");
tl.reverse(); tl.progress(0.5); tl.timeScale(2);
```
