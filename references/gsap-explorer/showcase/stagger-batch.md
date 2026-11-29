# Stagger items in on scroll

A grid of images fades in as you scroll. Images that come into view at the same moment animate as a group, one after another, instead of all at once or one by one.

- Plugins: ScrollTrigger, ScrollTrigger.batch(), stagger
- Credit: [Based on the GSAP demo by GreenSock](https://demos.gsap.com/demo/stagger-items-in-on-scroll/)

## Good for

- Blog and product grids
- Galleries and logo walls
- Any long list of cards

## How it works

- Every image starts invisible (opacity: 0 in the CSS).
- ScrollTrigger.batch() watches all of them with one setup instead of one ScrollTrigger each.
- Images that enter the screen within a short window are collected into one batch.
- onEnter gets that batch and fades it in with a 0.2s stagger, so a row appears left to right.

## What to tweak

- Add y: 40 to the gsap.to() call (and a matching transform in CSS) to slide items up as well as fade.
- Use interval and batchMax options to control how items are grouped.
- Add onLeaveBack to fade items out again when you scroll back up.

## Scripts

```html
<script src="https://cdn.jsdelivr.net/npm/gsap@3.15.1/dist/gsap.min.js"></script>
<script src="https://cdn.jsdelivr.net/npm/gsap@3.15.1/dist/ScrollTrigger.min.js"></script>
```

Image paths such as `demos/img/...` point at placeholder images in the GSAP Explorer site. Swap them for your own.

## HTML

```html
<div class="header">
  <h1>ScrollTrigger.batch()</h1>
  <p>Items that enter the screen around the same time animate together, with a stagger.</p>
</div>
<div class="container">
  <img class="image" src="demos/img/landscape-1.jpg" alt="">
  <img class="image" src="demos/img/landscape-2.jpg" alt="">
  <img class="image" src="demos/img/landscape-3.jpg" alt="">
  <img class="image" src="demos/img/landscape-4.jpg" alt="">
  <img class="image" src="demos/img/landscape-5.jpg" alt="">
  <img class="image" src="demos/img/landscape-6.jpg" alt="">
  <img class="image" src="demos/img/landscape-7.jpg" alt="">
  <img class="image" src="demos/img/landscape-8.jpg" alt="">
  <img class="image" src="demos/img/landscape-1.jpg" alt="">
  <img class="image" src="demos/img/landscape-2.jpg" alt="">
  <img class="image" src="demos/img/landscape-3.jpg" alt="">
  <img class="image" src="demos/img/landscape-4.jpg" alt="">
  <img class="image" src="demos/img/landscape-5.jpg" alt="">
  <img class="image" src="demos/img/landscape-6.jpg" alt="">
  <img class="image" src="demos/img/landscape-7.jpg" alt="">
  <img class="image" src="demos/img/landscape-8.jpg" alt="">
  <img class="image" src="demos/img/landscape-1.jpg" alt="">
  <img class="image" src="demos/img/landscape-2.jpg" alt="">
  <img class="image" src="demos/img/landscape-3.jpg" alt="">
  <img class="image" src="demos/img/landscape-4.jpg" alt="">
  <img class="image" src="demos/img/landscape-5.jpg" alt="">
  <img class="image" src="demos/img/landscape-6.jpg" alt="">
  <img class="image" src="demos/img/landscape-7.jpg" alt="">
  <img class="image" src="demos/img/landscape-8.jpg" alt="">
</div>
```

## CSS

```css
body { margin: 0; display: flex; align-items: center; flex-direction: column; min-height: 100vh; background: #0f1220; color: #e9ecf3; font-family: system-ui, sans-serif; }
.header { text-align: center; max-width: 560px; margin: 2rem 1rem; }
.header h1 { font-weight: 500; font-size: clamp(1.3rem, 3vw, 1.8rem); margin-bottom: 12px; }
.header p { font-size: 0.9rem; color: #8b93ad; line-height: 1.55; }
.container { max-width: 800px; width: 100%; margin: 0 auto 30vh; line-height: 0; display: flex; flex-wrap: wrap; justify-content: center; gap: 1rem; }
img { width: 30%; aspect-ratio: 16 / 9; object-fit: cover; border-radius: 5px; opacity: 0; will-change: transform; }
```

## JavaScript

```js
gsap.registerPlugin(ScrollTrigger);

ScrollTrigger.batch(".image", {
  // interval: 0.1,  // seconds to wait while collecting a batch
  // batchMax: 3,    // most items in one batch
  onEnter: batch => gsap.to(batch, { autoAlpha: 1, stagger: 0.2, duration: 1, ease: "sine.out" })
  // also onLeave, onEnterBack, onLeaveBack, start, end...
});
```
