# SplitText

Split text into lines, words and characters so each can animate. Handles masks, resizing and screen readers.

- Group: Text
- Size: 7.8 KB minified
- Docs: https://gsap.com/docs/v3/Plugins/SplitText

## Good for

- Headline reveals line by line
- Character staggers
- Masked text that slides up into view

## Skip it when

Body copy. Animating every paragraph by character hurts readability and performance.

## Install and register

```js
import gsap from "gsap";
import { SplitText } from "gsap/SplitText";
gsap.registerPlugin(SplitText);
```

Script tag: `<script src="https://cdn.jsdelivr.net/npm/gsap@3.15.1/dist/SplitText.min.js"></script>`

## Example

```js
gsap.registerPlugin(SplitText);
SplitText.create(".headline", {
  type: "lines, words",
  mask: "lines",          // clip each line for a reveal
  autoSplit: true,        // re-split on resize / font load
  onSplit: (self) => gsap.from(self.words, {
    yPercent: 110, stagger: 0.04, duration: 0.7, ease: "power3.out"
  })
});
```

## Pairs well with

- [ScrollTrigger](../plugins/scrolltrigger.md)
- [ScrambleTextPlugin](../plugins/scrambletext.md)

## Fit by project type

| Project | Fit |
| --- | --- |
| Portfolio or agency site | Core of the stack |
| Marketing landing page | Core of the stack |
| Scrollytelling story | Core of the stack |
| E-commerce and product pages | Situational |
| Web app or dashboard | Situational |
| Data viz and infographics | Situational |
| Logo and SVG illustration | Situational |
| Game, toy or playful widget | Situational |
| Mobile-first touch UI | Situational |
| Canvas or WebGL scene | Rarely useful |
