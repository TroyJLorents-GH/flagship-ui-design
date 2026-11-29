# PixiPlugin

Animate PixiJS display objects with friendly property names, including color filters and blur.

- Group: Canvas renderers
- Size: 6.4 KB minified
- Docs: https://gsap.com/docs/v3/Plugins/PixiPlugin
- Needs the PixiJS library on the page.

## Good for

- WebGL 2D scenes with thousands of sprites
- Games and interactive banners built on PixiJS
- Color effects: hue, saturation, brightness, tint

## Skip it when

If you are not already using PixiJS. GSAP can animate canvas objects directly without it.

## Example

```js
gsap.registerPlugin(PixiPlugin);
PixiPlugin.registerPIXI(PIXI);
gsap.to(sprite, {
  pixi: { x: 300, rotation: 180, scale: 1.5, hue: 120, blur: 4 },
  duration: 2
});
```

## Pairs well with

- [MotionPathPlugin](../plugins/motionpath.md)
- [Physics2DPlugin](../plugins/physics2d.md)

## Fit by project type

| Project | Fit |
| --- | --- |
| Game, toy or playful widget | Core of the stack |
| Canvas or WebGL scene | Core of the stack |
| Data viz and infographics | Situational |
| Portfolio or agency site | Rarely useful |
| Marketing landing page | Rarely useful |
| Scrollytelling story | Rarely useful |
| E-commerce and product pages | Rarely useful |
| Web app or dashboard | Rarely useful |
| Logo and SVG illustration | Rarely useful |
| Mobile-first touch UI | Rarely useful |
