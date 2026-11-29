# registerEffect

Package an animation you reuse into a named, configurable effect.

- Group: Core engine
- Size: built into gsap.min.js (71.6 KB)
- Docs: https://gsap.com/docs/v3/GSAP/gsap.registerEffect()

## Good for

- Design systems with a shared motion vocabulary
- Repeated patterns like pulse, shake, pop

## Skip it when

Animations used once.

## Example

```js
gsap.registerEffect({
  name: "pop",
  defaults: { scale: 1.3, duration: 0.25 },
  effect: (targets, config) =>
    gsap.to(targets, { scale: config.scale, duration: config.duration, yoyo: true, repeat: 1 }),
  extendTimeline: true
});
gsap.effects.pop(".badge", { scale: 1.6 });
tl.pop(".badge");   // extendTimeline lets timelines call it too
```
