# gsap.context and gsap.matchMedia

Clean up everything at once, and run different animations per breakpoint or for reduced motion.

- Group: Core engine
- Size: built into gsap.min.js (71.6 KB)
- Docs: https://gsap.com/docs/v3/GSAP/gsap.matchMedia()

## Good for

- React, Vue, Svelte components (cleanup on unmount)
- Desktop-only scroll effects
- Respecting prefers-reduced-motion

## Skip it when

Static pages with a handful of animations that never need reverting.

## Example

```js
const mm = gsap.matchMedia();
mm.add({
  isDesktop: "(min-width: 800px)",
  reduce: "(prefers-reduced-motion: reduce)"
}, (ctx) => {
  const { isDesktop, reduce } = ctx.conditions;
  gsap.to(".hero", { x: isDesktop ? 300 : 80, duration: reduce ? 0 : 1 });
  // everything here reverts automatically when conditions change
});
```
