# GSDevTools

A scrubber, play controls, speed and loop range for any timeline while you build.

- Group: Development tools
- Size: 60.7 KB minified
- Docs: https://gsap.com/docs/v3/Plugins/GSDevTools
- Development tool: leave it out of production builds.

## Good for

- Fine-tuning timing of long timelines
- Reviewing a sequence frame by frame with a client

## Skip it when

Production builds. Remove it before shipping.

## Install and register

```js
import gsap from "gsap";
import { GSDevTools } from "gsap/GSDevTools";
gsap.registerPlugin(GSDevTools);
```

Script tag: `<script src="https://cdn.jsdelivr.net/npm/gsap@3.15.1/dist/GSDevTools.min.js"></script>`

## Example

```js
gsap.registerPlugin(GSDevTools);
const tl = gsap.timeline({ id: "intro" });
// ...build timeline
GSDevTools.create({ animation: tl });
```

## Pairs well with

- [Timelines and the position parameter](../plugins/timeline.md)

## Fit by project type

| Project | Fit |
| --- | --- |
| Portfolio or agency site | Situational |
| Marketing landing page | Situational |
| Scrollytelling story | Situational |
| E-commerce and product pages | Situational |
| Web app or dashboard | Situational |
| Data viz and infographics | Situational |
| Logo and SVG illustration | Situational |
| Game, toy or playful widget | Situational |
| Mobile-first touch UI | Situational |
| Canvas or WebGL scene | Situational |
