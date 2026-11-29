# TextPlugin

Swap text content character by character or word by word. The classic typewriter.

- Group: Text
- Size: 10.3 KB minified
- Docs: https://gsap.com/docs/v3/Plugins/TextPlugin

## Good for

- Typewriter headlines
- Rotating words in a hero (we build: apps, sites, games)
- Chat bubble typing

## Skip it when

Counting numbers. Tween a number and round it with snap instead.

## Install and register

```js
import gsap from "gsap";
import { TextPlugin } from "gsap/TextPlugin";
gsap.registerPlugin(TextPlugin);
```

Script tag: `<script src="https://cdn.jsdelivr.net/npm/gsap@3.15.1/dist/TextPlugin.min.js"></script>`

## Example

```js
gsap.registerPlugin(TextPlugin);
gsap.to(".type", { duration: 2, text: "Hello, I build things for the web.", ease: "none" });
gsap.to(".word", { duration: 1, text: { value: "games", delimiter: "" } });
```

## Pairs well with

- [ScrambleTextPlugin](../plugins/scrambletext.md)

## Fit by project type

| Project | Fit |
| --- | --- |
| Data viz and infographics | Worth adding |
| Game, toy or playful widget | Worth adding |
| Portfolio or agency site | Situational |
| Marketing landing page | Situational |
| Scrollytelling story | Situational |
| Web app or dashboard | Situational |
| Mobile-first touch UI | Situational |
| E-commerce and product pages | Rarely useful |
| Logo and SVG illustration | Rarely useful |
| Canvas or WebGL scene | Rarely useful |
