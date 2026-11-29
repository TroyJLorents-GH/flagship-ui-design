# Page loads and transitions

Preloaders, intro sequences, route transitions in React or Next, staged hero builds.

## Start with

1. [Timelines and the position parameter](../plugins/timeline.md)
2. [Playback control and callbacks](../plugins/control.md)
3. [Flip](../plugins/flip.md)
4. [gsap.context and gsap.matchMedia](../plugins/context.md)

## Recipes

### Preloader counter, then reveal

```js
const n = { v: 0 };
await gsap.timeline()
  .to(n, { v: 100, duration: 1.8, ease: "power2.inOut", onUpdate: () => pct.textContent = Math.round(n.v) + "%" })
  .to(".loader", { yPercent: -100, duration: 0.8, ease: "expo.inOut" })
  .from(".hero > *", { y: 40, autoAlpha: 0, stagger: 0.1 }, "-=0.3");
```

### Animate out before changing page

```js
async function leave() {
  await gsap.to("main", { autoAlpha: 0, y: -20, duration: 0.3 });
  router.push(next);
}
```

## Watch out

For a simple cross-fade between pages, the browser's View Transitions API may be enough.

## Full effects in the showcase

- [Curve swipe transition](../showcase/curve-swipe.md)
- [Rolling text](../showcase/rolling-text.md)

## Words that signal this use case

page load, preloader, loader, loading, intro, page transition, transition, route, splash, entrance, hero, first load, on load, sequence, next.js, react, spa
