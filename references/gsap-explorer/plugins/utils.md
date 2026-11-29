# gsap.utils

Small math and array helpers: clamp, mapRange, snap, wrap, interpolate, random, distribute and more.

- Group: Core engine
- Size: built into gsap.min.js (71.6 KB)
- Docs: https://gsap.com/docs/v3/GSAP/UtilityMethods

## Good for

- Mapping scroll or pointer values to animation values
- Snapping to a grid, wrapping infinite carousels
- Mixing colors with interpolate

## Skip it when

Nothing to load. They ship with core.

## Example

```js
const toDeg = gsap.utils.mapRange(0, 1, -30, 30); // omit the value to get a function
toDeg(0.75);                                      // 15
gsap.utils.snap(25, 61);                          // 50
gsap.utils.wrap(0, 5, 7);                          // 2
gsap.utils.interpolate("#ff7a2f", "#3046ff", 0.5);
gsap.utils.toArray(".card");
```
