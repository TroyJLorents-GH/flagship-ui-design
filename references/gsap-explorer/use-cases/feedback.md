# Feedback and micro-interactions

Form error shakes, success checkmarks, button presses, like/heart pops, copied confirmations.

## Start with

1. [CustomWiggle](../plugins/customwiggle.md)
2. [Built-in eases](../plugins/eases.md)
3. [DrawSVGPlugin](../plugins/drawsvg.md)
4. [Timelines and the position parameter](../plugins/timeline.md)

## Specific words that point to one tool

| If the brief mentions | Reach for |
| --- | --- |
| checkmark | [DrawSVGPlugin](../plugins/drawsvg.md) |
| check mark | [DrawSVGPlugin](../plugins/drawsvg.md) |
| success | [DrawSVGPlugin](../plugins/drawsvg.md) |
| heart | [Built-in eases](../plugins/eases.md) |
| like | [Built-in eases](../plugins/eases.md) |
| pop | [Built-in eases](../plugins/eases.md) |

## Recipes

### Shake a field with an error

```js
CustomWiggle.create("shake", { wiggles: 6, type: "easeOut" });
gsap.to(".field.invalid", { x: 8, ease: "shake", duration: 0.45 });
```

### Heart pop

```js
gsap.timeline()
  .to(".heart", { scale: 1.4, duration: 0.15 })
  .to(".heart", { scale: 1, ease: "elastic.out(1, 0.3)", duration: 0.6 });
```

### Draw a success checkmark

```js
gsap.from(".check path", { drawSVG: 0, duration: 0.4, ease: "power2.out" });
```

## Watch out

For plain hover and press states, a CSS transition is enough.

## Words that signal this use case

feedback, micro, microinteraction, micro-interaction, shake, error, form, success, checkmark, check mark, button, press, click, like, heart, pop, wiggle, validation, add to cart, badge
