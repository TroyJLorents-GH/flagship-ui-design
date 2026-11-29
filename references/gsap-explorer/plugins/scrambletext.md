# ScrambleTextPlugin

Replace text with a decoding, randomized-character effect.

- Group: Text
- Size: 11.4 KB minified
- Docs: https://gsap.com/docs/v3/Plugins/ScrambleTextPlugin

## Good for

- Tech, crypto and hacker aesthetics
- Status labels that change (Saving, Saved)
- Hover effects on nav links

## Skip it when

Long sentences people need to read quickly.

## Install and register

```js
import gsap from "gsap";
import { ScrambleTextPlugin } from "gsap/ScrambleTextPlugin";
gsap.registerPlugin(ScrambleTextPlugin);
```

Script tag: `<script src="https://cdn.jsdelivr.net/npm/gsap@3.15.1/dist/ScrambleTextPlugin.min.js"></script>`

## Example

```js
gsap.registerPlugin(ScrambleTextPlugin);
gsap.to(".status", {
  duration: 1.2,
  scrambleText: { text: "ACCESS GRANTED", chars: "01", revealDelay: 0.3, speed: 0.4 }
});
```

## Pairs well with

- [SplitText](../plugins/splittext.md)
- [TextPlugin](../plugins/textplugin.md)

## Fit by project type

| Project | Fit |
| --- | --- |
| Portfolio or agency site | Worth adding |
| Game, toy or playful widget | Worth adding |
| Marketing landing page | Situational |
| Scrollytelling story | Situational |
| Web app or dashboard | Situational |
| Data viz and infographics | Situational |
| E-commerce and product pages | Rarely useful |
| Logo and SVG illustration | Rarely useful |
| Mobile-first touch UI | Rarely useful |
| Canvas or WebGL scene | Rarely useful |
