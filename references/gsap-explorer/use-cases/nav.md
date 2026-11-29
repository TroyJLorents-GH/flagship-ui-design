# Navigation, menus and modals

Hamburger menus, full-screen overlays, dropdowns, side drawers, modals, toasts.

## Start with

1. [Timelines and the position parameter](../plugins/timeline.md)
2. [Playback control and callbacks](../plugins/control.md)
3. [Staggers](../plugins/stagger.md)
4. [ScrollToPlugin](../plugins/scrollto.md)

## Recipes

### Full-screen menu that opens and reverses

```js
const menu = gsap.timeline({ paused: true, defaults: { ease: "power3.inOut" } })
  .to(".overlay", { clipPath: "circle(150% at 95% 5%)", duration: 0.7 })
  .from(".overlay li", { y: 40, autoAlpha: 0, stagger: 0.06 }, "-=0.3");
toggle.onclick = () => menu.reversed() || !menu.progress() ? menu.play() : menu.reverse();
```

### Toast

```js
gsap.timeline()
  .from(".toast", { y: 80, autoAlpha: 0 })
  .to(".toast", { y: 80, autoAlpha: 0 }, "+=3");
```

## Full effects in the showcase

- [Curve swipe transition](../showcase/curve-swipe.md)

## Words that signal this use case

menu, nav, navigation, navbar, hamburger, overlay, dropdown, drawer, sidebar, modal, popup, dialog, toast, notification, tooltip, open and close, sheet
