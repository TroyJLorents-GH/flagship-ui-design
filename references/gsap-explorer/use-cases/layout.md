# Layout and UI state changes

Grid/list toggles, filtering and sorting cards, accordions, tabs, expanding cards, reordering lists.

## Start with

1. [Flip](../plugins/flip.md)
2. [Timelines and the position parameter](../plugins/timeline.md)
3. [Tweens](../plugins/tweens.md)

## Recipes

### Filter cards

```js
const state = Flip.getState(".card");
cards.forEach(c => c.hidden = !c.matches(filter));
Flip.from(state, { duration: 0.5, absolute: true, scale: true,
  onEnter: e => gsap.fromTo(e, { autoAlpha: 0, scale: 0.8 }, { autoAlpha: 1, scale: 1 }),
  onLeave: e => gsap.to(e, { autoAlpha: 0, scale: 0.8 }) });
```

### Accordion

```js
gsap.to(panel, { height: open ? "auto" : 0, duration: 0.35, ease: "power2.inOut", overwrite: "auto" });
```

### Tab underline that slides to the active tab

```js
Flip.fit(".underline", activeTab, { duration: 0.3, ease: "power3.out" });
```

## Full effects in the showcase

- [Scrubbed bento gallery](../showcase/bento.md)

## Words that signal this use case

layout, grid, list, filter, filtering, sort, sorting, reorder, accordion, tabs, tab, expand, collapse, cards, card, shared element, shuffle, dashboard, toggle view, masonry, faq
