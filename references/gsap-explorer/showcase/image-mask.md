# Image mask on scroll

A before/after comparison. The section pins and a second image wipes across the first as you scroll, like dragging a comparison slider.

- Plugins: ScrollTrigger, pin, scrub
- Credit: [Based on the GSAP demo by GreenSock](https://demos.gsap.com/demo/image-mask-on-scroll/)

## Good for

- Before/after showcases (renovations, photo edits, redesigns)
- Product comparisons
- Case studies

## How it works

- Both images sit on top of each other. The 'after' image lives in a container with overflow: hidden.
- The container slides in from the right (xPercent 100 → 0) while the image inside slides the opposite way (−100 → 0).
- Those two opposite moves cancel out, so the image stays still and only the visible edge moves: that's the mask.
- The timeline pins the section and is scrubbed by scroll. end is set to the section's width so the wipe speed matches the scroll speed.

## What to tweak

- Swap the two images for your own before/after pair. Keep them the same size.
- Use yPercent instead of xPercent on both tweens for a top-to-bottom wipe.
- Add a thin line or label at the edge by animating an extra element with the container.

## Scripts

```html
<script src="https://cdn.jsdelivr.net/npm/gsap@3.15.1/dist/gsap.min.js"></script>
<script src="https://cdn.jsdelivr.net/npm/gsap@3.15.1/dist/ScrollTrigger.min.js"></script>
```

Image paths such as `demos/img/...` point at placeholder images in the GSAP Explorer site. Swap them for your own.

## HTML

```html
<section class="panel">
  <h2>Scroll to see the before and after</h2>
</section>

<section class="comparisonSection">
  <div class="comparisonImage beforeImage">
    <img src="demos/img/before.jpg" alt="Before">
  </div>
  <div class="comparisonImage afterImage">
    <img src="demos/img/after.jpg" alt="After">
  </div>
</section>

<section class="panel">
  <h2>Scroll back up to undo it.</h2>
</section>
```

## CSS

```css
* { box-sizing: border-box; }
body { margin: 0; background: #0f1220; color: #e9ecf3; font-family: system-ui, sans-serif; overflow-x: hidden; }
h2 { font-weight: 500; text-align: center; padding: 0 1rem; }
.panel { display: flex; align-items: center; justify-content: center; min-height: 90vh; }

.comparisonSection { position: relative; padding-bottom: 56.25%; /* keeps a 16:9 shape */ }
.comparisonImage { width: 100%; height: 100%; }
.comparisonImage img { width: 100%; height: 100%; position: absolute; top: 0; object-fit: cover; }
.afterImage { position: absolute; overflow: hidden; top: 0; transform: translate(100%, 0); }
.afterImage img { transform: translate(-100%, 0); }
```

## JavaScript

```js
gsap.registerPlugin(ScrollTrigger);

gsap.utils.toArray(".comparisonSection").forEach(section => {
  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: section,
      start: "center center",
      // scroll distance = section width, so the wipe moves at scroll speed
      end: () => "+=" + section.offsetWidth,
      scrub: true,
      pin: true,
      anticipatePin: 1
    },
    defaults: { ease: "none" }
  });

  // slide the container one way...
  tl.fromTo(section.querySelector(".afterImage"), { xPercent: 100, x: 0 }, { xPercent: 0 })
    // ...and the image inside it the opposite way, at the same time
    .fromTo(section.querySelector(".afterImage img"), { xPercent: -100, x: 0 }, { xPercent: 0 }, 0);
});
```
