# Mouse, touch and drag

Custom cursors, magnetic buttons, tilt cards, draggable sliders and carousels, knobs, sortable lists, swipe gestures.

## Start with

1. [quickTo and quickSetter](../plugins/quickto.md)
2. [Draggable](../plugins/draggable.md)
3. [InertiaPlugin](../plugins/inertia.md)
4. [Observer](../plugins/observer.md)
5. [gsap.utils](../plugins/utils.md)

## Specific words that point to one tool

| If the brief mentions | Reach for |
| --- | --- |
| drag | [Draggable](../plugins/draggable.md) |
| draggable | [Draggable](../plugins/draggable.md) |
| dragging | [Draggable](../plugins/draggable.md) |
| slider | [Draggable](../plugins/draggable.md) |
| knob | [Draggable](../plugins/draggable.md) |
| dial | [Draggable](../plugins/draggable.md) |
| sortable | [Draggable](../plugins/draggable.md) |
| drop | [Draggable](../plugins/draggable.md) |
| throw | [InertiaPlugin](../plugins/inertia.md) |
| momentum | [InertiaPlugin](../plugins/inertia.md) |
| flick | [InertiaPlugin](../plugins/inertia.md) |
| swipe | [Observer](../plugins/observer.md) |
| gesture | [Observer](../plugins/observer.md) |

## Recipes

### Custom cursor

```js
const xTo = gsap.quickTo(".cursor", "x", { duration: 0.3 });
const yTo = gsap.quickTo(".cursor", "y", { duration: 0.3 });
addEventListener("pointermove", e => { xTo(e.clientX); yTo(e.clientY); });
```

### Magnetic button

```js
btn.onpointermove = e => {
  const r = btn.getBoundingClientRect();
  gsap.to(btn, { x: (e.clientX - r.left - r.width / 2) * 0.3, y: (e.clientY - r.top - r.height / 2) * 0.3 });
};
btn.onpointerleave = () => gsap.to(btn, { x: 0, y: 0, ease: "elastic.out(1, 0.4)" });
```

### 3D tilt card

```js
const map = gsap.utils.mapRange(0, 1, -12, 12);
card.onpointermove = e => {
  const r = card.getBoundingClientRect();
  gsap.to(card, { rotationY: map((e.clientX - r.left) / r.width),
    rotationX: -map((e.clientY - r.top) / r.height), transformPerspective: 800 });
};
```

### Draggable carousel with momentum and snapping

```js
Draggable.create(".track", { type: "x", bounds: ".viewport", inertia: true,
  snap: x => gsap.utils.snap(320, x) });
```

## Words that signal this use case

mouse, cursor, hover, magnetic, tilt, drag, draggable, dragging, drop, throw, swipe, gesture, touch, slider, knob, dial, sortable, follow, pointer, momentum, flick
