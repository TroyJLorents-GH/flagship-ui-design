# SVG, icons and illustrations

Line drawing, signatures, logo builds, icon morphs (play/pause, menu/close), animated diagrams.

## Start with

1. [DrawSVGPlugin](../plugins/drawsvg.md)
2. [MorphSVGPlugin](../plugins/morphsvg.md)
3. [MotionPathPlugin](../plugins/motionpath.md)
4. [Tweens](../plugins/tweens.md)

## Specific words that point to one tool

| If the brief mentions | Reach for |
| --- | --- |
| morph | [MorphSVGPlugin](../plugins/morphsvg.md) |
| blob | [MorphSVGPlugin](../plugins/morphsvg.md) |
| play pause | [MorphSVGPlugin](../plugins/morphsvg.md) |
| hamburger icon | [MorphSVGPlugin](../plugins/morphsvg.md) |

## Recipes

### Draw a logo

```js
gsap.from("#logo path", { drawSVG: 0, duration: 1.5, stagger: 0.15, ease: "power2.inOut" });
```

### Icon morph, toggled

```js
const morph = gsap.to("#menu-icon", { morphSVG: "#close-icon", duration: 0.35, paused: true });
btn.onclick = () => morph.reversed() || !morph.progress() ? morph.play() : morph.reverse();
```

### Spin a gear around its own centre

```js
gsap.to("#gear", { rotation: 360, transformOrigin: "50% 50%", repeat: -1, ease: "none", duration: 4 });
```

### Flowing connector line

```js
gsap.fromTo(".connector", { drawSVG: "0% 15%" }, { drawSVG: "85% 100%", repeat: -1, ease: "none", duration: 2 });
```

## Watch out

Don't run MorphSVG on very complex paths every frame on mobile. Simplify the paths first.

## Full effects in the showcase

- [Curve swipe transition](../showcase/curve-swipe.md)

## Words that signal this use case

svg, icon, icons, logo, draw, drawing, line drawing, signature, stroke, morph, shape, illustration, diagram, outline, handwriting, blob, play pause, hamburger icon
