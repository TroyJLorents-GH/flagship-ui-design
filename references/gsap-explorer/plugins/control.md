# Playback control and callbacks

Every animation can play, pause, reverse, seek and report its progress.

- Group: Core engine
- Size: built into gsap.min.js (71.6 KB)
- Docs: https://gsap.com/docs/v3/GSAP/Tween

## Good for

- Hover and toggle animations (play forward, reverse back)
- Syncing UI to animation progress with onUpdate
- Running code when something finishes with onComplete

## Skip it when

Fire-and-forget entrances where nobody touches the animation again.

## Example

```js
const anim = gsap.to(".panel", {
  x: 300, paused: true,
  onUpdate: () => label.textContent = anim.progress().toFixed(2),
  onComplete: () => console.log("done")
});
button.onclick = () => anim.reversed() ? anim.play() : anim.reverse();
```
