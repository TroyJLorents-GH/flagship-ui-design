# EaselPlugin

Adapter for EaselJS (CreateJS) color filters and frames. Legacy.

- Group: Canvas renderers
- Size: 4.7 KB minified
- Docs: https://gsap.com/docs/v3/Plugins/EaselPlugin
- Needs the EaselJS library on the page.
- Legacy: still works, but newer options usually fit better.

## Good for

- Maintaining older Adobe Animate / CreateJS HTML5 exports

## Skip it when

New projects. EaselJS is no longer actively developed. Use PixiJS or plain canvas.

## Example

```js
gsap.registerPlugin(EaselPlugin);
EaselPlugin.registerCreateJS(createjs);
shape.cache(-40, -40, 80, 80);   // filters need a cache
gsap.to(shape, { x: 300, easel: { tint: "#3046ff", tintAmount: 0.8 }, duration: 1 });
```

## Fit by project type

| Project | Fit |
| --- | --- |
| Game, toy or playful widget | Situational |
| Canvas or WebGL scene | Situational |
| Portfolio or agency site | Rarely useful |
| Marketing landing page | Rarely useful |
| Scrollytelling story | Rarely useful |
| E-commerce and product pages | Rarely useful |
| Web app or dashboard | Rarely useful |
| Data viz and infographics | Rarely useful |
| Logo and SVG illustration | Rarely useful |
| Mobile-first touch UI | Rarely useful |
