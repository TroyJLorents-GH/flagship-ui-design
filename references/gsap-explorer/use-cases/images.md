# Images and media

Reveal wipes, parallax, zoom on scroll, hover zoom, galleries opening into lightboxes, video scrubbing.

## Start with

1. [Tweens](../plugins/tweens.md)
2. [ScrollTrigger](../plugins/scrolltrigger.md)
3. [ScrollSmoother](../plugins/scrollsmoother.md)
4. [Flip](../plugins/flip.md)
5. [EasePack](../plugins/easepack.md)

## Specific words that point to one tool

| If the brief mentions | Reach for |
| --- | --- |
| lightbox | [Flip](../plugins/flip.md) |
| gallery | [Flip](../plugins/flip.md) |
| thumbnail | [Flip](../plugins/flip.md) |
| bento | [Flip](../plugins/flip.md) |
| parallax | [ScrollSmoother](../plugins/scrollsmoother.md) |
| zoom | [EasePack](../plugins/easepack.md) |

## Recipes

### Clip-path wipe reveal

```js
gsap.from(".photo", { clipPath: "inset(0 100% 0 0)", duration: 1.2, ease: "power4.inOut",
  scrollTrigger: { trigger: ".photo", start: "top 80%" } });
```

### Parallax inside a frame

```js
// image is larger than its container
gsap.to(".frame img", { yPercent: -20, ease: "none", scrollTrigger: { trigger: ".frame", scrub: true } });
// ...or with ScrollSmoother: <img data-speed="auto">
```

### Hover zoom, reversible

```js
const z = gsap.to(".thumb img", { scale: 1.08, paused: true, duration: 0.4 });
thumb.onmouseenter = () => z.play();
thumb.onmouseleave = () => z.reverse();
```

### Thumbnail to lightbox

```js
const state = Flip.getState(img);
lightbox.appendChild(img);
Flip.from(state, { duration: 0.6, ease: "power2.inOut", absolute: true });
```

### Scrub a video with scroll

```js
// encode the video with frequent keyframes
gsap.to(video, { currentTime: video.duration, ease: "none",
  scrollTrigger: { trigger: ".video-sec", pin: true, scrub: true } });
```

### Image-sequence scrub on canvas

```js
const seq = { frame: 0 };
gsap.to(seq, { frame: 147, snap: "frame", ease: "none", onUpdate: render,
  scrollTrigger: { scrub: 0.5, pin: "canvas" } });
```

## Watch out

Don't animate width, height, top or left on images, and avoid animating a blur filter on large images (slow to paint).

## Full effects in the showcase

- [Scrubbed bento gallery](../showcase/bento.md)
- [Image mask on scroll](../showcase/image-mask.md)
- [Horizontal scrolling gallery](../showcase/horizontal-gallery.md)
- [Stagger items in on scroll](../showcase/stagger-batch.md)

## Words that signal this use case

image, images, photo, photos, picture, gallery, lightbox, parallax, zoom, wipe, mask, video, thumbnail, hero image, ken burns, before after, before and after, comparison, sprite, image sequence, bento
