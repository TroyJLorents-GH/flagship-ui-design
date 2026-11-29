# When to use GSAP, and habits for every project

## When you don't need GSAP

Plain CSS or a browser feature is lighter for these.

| Situation | Use instead |
| --- | --- |
| A simple hover or focus change | A CSS transition. |
| A looping spinner or ambient background effect | CSS @keyframes. It can run without touching your page's JavaScript. |
| A basic fade-in on scroll, with no scrubbing or pinning | IntersectionObserver plus a CSS class, or CSS scroll-driven animations. |
| A simple cross-fade between pages | The View Transitions API. |
| Enter/exit animations driven by React state | Motion (formerly Framer Motion) can be more natural there. |
| One small tween on a page with a tight size budget | CSS. GSAP's core is about 25 KB gzipped. |

## On every project

- **Reduced motion.** Wrap animations in gsap.matchMedia() with (prefers-reduced-motion: reduce) and shorten or skip motion for people who ask for less.
- **Cleanup.** Use useGSAP in React and gsap.context() elsewhere, then revert() when the component or page goes away.
- **Performance.** Animate transforms and opacity, use autoAlpha for fades, and use quickTo for things that update many times a second.
- **Responsive.** Use gsap.matchMedia() for different animations per screen size, and invalidateOnRefresh on ScrollTriggers that depend on size.
