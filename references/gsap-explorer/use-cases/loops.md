# Loops, marquees and carousels

Logo tickers, infinite carousels, rotating testimonials, ambient background loops.

## Start with

1. [Tweens](../plugins/tweens.md)
2. [gsap.utils](../plugins/utils.md)
3. [Draggable](../plugins/draggable.md)
4. [Timelines and the position parameter](../plugins/timeline.md)
5. [ScrollTrigger](../plugins/scrolltrigger.md)

## Specific words that point to one tool

| If the brief mentions | Reach for |
| --- | --- |
| carousel | [Draggable](../plugins/draggable.md) |
| slideshow | [Timelines and the position parameter](../plugins/timeline.md) |
| testimonial | [Timelines and the position parameter](../plugins/timeline.md) |
| testimonials | [Timelines and the position parameter](../plugins/timeline.md) |

## Recipes

### Seamless marquee

```js
const w = track.scrollWidth / 2;   // content duplicated once
gsap.to(track, { x: -w, duration: 20, ease: "none", repeat: -1,
  modifiers: { x: gsap.utils.unitize(x => parseFloat(x) % w) } });
```

### Speed up the marquee while scrolling

```js
ScrollTrigger.create({
  onUpdate: s => gsap.to(marquee, { timeScale: 1 + Math.abs(s.getVelocity() / 300), overwrite: true })
});
```

### Testimonial rotator using labels

```js
next.onclick = () => tl.tweenTo(tl.nextLabel() || "start");
```

## Watch out

For a simple decorative loop with no interaction, CSS @keyframes is enough.

## Full effects in the showcase

- [Rolling text](../showcase/rolling-text.md)

## Words that signal this use case

loop, looping, marquee, ticker, carousel, infinite, testimonial, testimonials, slideshow, slides, rotating, endless, logo wall, banner, autoplay
