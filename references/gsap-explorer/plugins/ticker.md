# gsap.ticker

GSAP's requestAnimationFrame loop. Hook your own per-frame code into it.

- Group: Core engine
- Size: built into gsap.min.js (71.6 KB)
- Docs: https://gsap.com/docs/v3/GSAP/gsap.ticker

## Good for

- Canvas drawing synced with GSAP
- Game loops and lerp-based smoothing
- Lowering frame rate with gsap.ticker.fps()

## Skip it when

Normal DOM animation. Tweens already run on the ticker.

## Example

```js
function draw(time, deltaTime, frame) {
  ctx.clearRect(0, 0, w, h);
  // draw using time (seconds)
}
gsap.ticker.add(draw);
// later: gsap.ticker.remove(draw);
```
