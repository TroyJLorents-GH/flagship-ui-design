# CSSRulePlugin

Animate styles inside a CSS rule, including ::before and ::after. Legacy: CSS variables do this better now.

- Group: Canvas renderers
- Size: 1.7 KB minified
- Docs: https://gsap.com/docs/v3/Plugins/CSSRulePlugin
- Legacy: still works, but newer options usually fit better.

## Good for

- Older codebases that already use it

## Skip it when

New work. Tween a CSS custom property instead (the second bar in the demo).

## Install and register

```js
import gsap from "gsap";
import { CSSRulePlugin } from "gsap/CSSRulePlugin";
gsap.registerPlugin(CSSRulePlugin);
```

Script tag: `<script src="https://cdn.jsdelivr.net/npm/gsap@3.15.1/dist/CSSRulePlugin.min.js"></script>`

## Example

```js
// legacy way
const rule = CSSRulePlugin.getRule(".tag::before");
gsap.to(rule, { cssRule: { width: "100%" }, duration: 1 });

// modern way: .tag::before { width: var(--fill); }
gsap.to(".tag", { "--fill": "100%", duration: 1 });
```

## Fit by project type

| Project | Fit |
| --- | --- |
| Portfolio or agency site | Rarely useful |
| Marketing landing page | Rarely useful |
| Scrollytelling story | Rarely useful |
| E-commerce and product pages | Rarely useful |
| Web app or dashboard | Rarely useful |
| Data viz and infographics | Rarely useful |
| Logo and SVG illustration | Rarely useful |
| Game, toy or playful widget | Rarely useful |
| Mobile-first touch UI | Rarely useful |
| Canvas or WebGL scene | Rarely useful |
