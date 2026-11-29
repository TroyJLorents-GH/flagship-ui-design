# Scroll experiences

Reveal on scroll, pinned storytelling, horizontal sections, progress bars, snapping chapters, smooth scrolling, anchor links.

## Start with

1. [ScrollTrigger](../plugins/scrolltrigger.md)
2. [ScrollSmoother](../plugins/scrollsmoother.md)
3. [ScrollToPlugin](../plugins/scrollto.md)
4. [Observer](../plugins/observer.md)

## Specific words that point to one tool

| If the brief mentions | Reach for |
| --- | --- |
| smooth scroll | [ScrollSmoother](../plugins/scrollsmoother.md) |
| anchor | [ScrollToPlugin](../plugins/scrollto.md) |
| snap | [ScrollTrigger](../plugins/scrolltrigger.md) |

## Recipes

### Reveal items as they enter

```js
ScrollTrigger.batch(".card", { start: "top 85%",
  onEnter: b => gsap.from(b, { y: 40, autoAlpha: 0, stagger: 0.08 }) });
```

### Pinned story with snapping chapters

```js
gsap.timeline({ scrollTrigger: { trigger: ".story", pin: true, scrub: 1, end: "+=3000", snap: "labels" } })
  .addLabel("a").to(".s1", { autoAlpha: 0 })
  .addLabel("b").from(".s2", { yPercent: 100 })
  .addLabel("c");
```

### Reading progress bar

```js
gsap.to(".progress", { scaleX: 1, ease: "none", transformOrigin: "left", scrollTrigger: { scrub: 0.2 } });
```

### Smooth anchor links

```js
link.onclick = e => {
  e.preventDefault();
  gsap.to(window, { scrollTo: { y: link.hash, offsetY: 72 } });
};
```

### Full-page swipe sections

```js
Observer.create({ type: "wheel,touch", onUp: next, onDown: prev, tolerance: 10, preventDefault: true });
```

## Watch out

Avoid taking over scrolling on content-heavy or accessibility-critical sites. For a simple fade-in with no scrub, IntersectionObserver or CSS scroll-driven animations can be enough.

## Full effects in the showcase

- [Pinned panels with overscroll](../showcase/pinned-panels.md)
- [Horizontal scrolling gallery](../showcase/horizontal-gallery.md)
- [Stagger items in on scroll](../showcase/stagger-batch.md)
- [Scrubbed bento gallery](../showcase/bento.md)

## Words that signal this use case

scroll, scrolling, scrolls, on scroll, pin, pinned, sticky, scrub, storytelling, scrollytelling, horizontal, progress bar, snap, smooth scroll, anchor, fade in, appear, reveal, section, sections, panels, long page, landing page
