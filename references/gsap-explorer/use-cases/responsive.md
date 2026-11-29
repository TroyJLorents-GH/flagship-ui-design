# Responsive and reduced motion

Different animations on phone and desktop, turning heavy effects off on small screens, respecting reduced-motion settings.

## Start with

1. [gsap.context and gsap.matchMedia](../plugins/context.md)

## Recipes

### Different motion per screen size, and less for reduced motion

```js
const mm = gsap.matchMedia();
mm.add({ isDesktop: "(min-width: 800px)", reduce: "(prefers-reduced-motion: reduce)" }, ctx => {
  const { isDesktop, reduce } = ctx.conditions;
  gsap.from(".panel", { x: reduce ? 0 : isDesktop ? 200 : 50, autoAlpha: 0, duration: reduce ? 0 : 1 });
});
```

## Full effects in the showcase

- [Responsive animation with matchMedia](../showcase/responsive.md)

## Words that signal this use case

responsive, mobile, phone, tablet, desktop, breakpoint, screen size, reduced motion, accessibility, accessible, media query, matchmedia
