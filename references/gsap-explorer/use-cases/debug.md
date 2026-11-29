# Debugging and tuning

Tuning timing, scrubbing through long sequences, checking scroll start and end positions.

## Start with

1. [GSDevTools](../plugins/gsdevtools.md)
2. [ScrollTrigger](../plugins/scrolltrigger.md)
3. [MotionPathHelper](../plugins/motionpathhelper.md)

## Recipes

### Scrubber, markers and slow motion

```js
GSDevTools.create({ animation: tl });                    // scrubber UI
ScrollTrigger.create({ trigger: ".x", markers: true });  // start/end markers
gsap.globalTimeline.timeScale(0.2);                      // slow everything down
```

## Watch out

Remove all of these before the site goes live.

## Words that signal this use case

debug, debugging, tune, timing, scrubber, markers, slow motion, inspect, devtools, not working, test
