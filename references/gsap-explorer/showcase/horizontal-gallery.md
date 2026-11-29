# Horizontal scrolling gallery

Scrolling down pins a row of images and moves it sideways, then releases the page once the last image is in view. ScrollSmoother adds a soft, eased feel to the whole page.

- Plugins: ScrollTrigger, ScrollSmoother, invalidateOnRefresh
- Credit: [Based on the GSAP demo by GreenSock](https://demos.gsap.com/demo/horizontal-scrolling-gallery/)

## Good for

- Portfolios and project lists
- Product ranges and collections
- Timelines and step-by-step stories

## How it works

- ScrollSmoother wraps the page (#smooth-wrapper > #smooth-content) and smooths all scrolling.
- The strip's full width is measured, minus the window width: that's how far it has to slide.
- One tween moves the strip left by that amount, with a ScrollTrigger that pins the section and scrubs the tween.
- end is set to the strip's width, so sideways movement keeps pace with vertical scrolling.
- On refresh (resize) the widths are measured again, and invalidateOnRefresh recalculates the tween.

## What to tweak

- Change .project-wrap width (33vw) to show more or fewer images at once.
- Remove the ScrollSmoother lines if you want plain native scrolling. The gallery still works.
- Put text cards or video in .project-wrap instead of images.

## Scripts

```html
<script src="https://cdn.jsdelivr.net/npm/gsap@3.15.1/dist/gsap.min.js"></script>
<script src="https://cdn.jsdelivr.net/npm/gsap@3.15.1/dist/ScrollTrigger.min.js"></script>
<script src="https://cdn.jsdelivr.net/npm/gsap@3.15.1/dist/ScrollSmoother.min.js"></script>
```

Image paths such as `demos/img/...` point at placeholder images in the GSAP Explorer site. Swap them for your own.

## HTML

```html
<div id="smooth-wrapper">
  <div id="smooth-content">
    <section class="panel"><h2>Scroll down for the gallery</h2></section>

    <section id="portfolio">
      <div class="horiz-gallery-wrapper">
        <div class="horiz-gallery-strip">
          <div class="project-wrap"><img src="demos/img/portrait-1.jpg" alt=""></div>
          <div class="project-wrap"><img src="demos/img/portrait-2.jpg" alt=""></div>
          <div class="project-wrap"><img src="demos/img/portrait-3.jpg" alt=""></div>
          <div class="project-wrap"><img src="demos/img/portrait-4.jpg" alt=""></div>
          <div class="project-wrap"><img src="demos/img/portrait-5.jpg" alt=""></div>
          <div class="project-wrap"><img src="demos/img/portrait-6.jpg" alt=""></div>
          <div class="project-wrap"><img src="demos/img/portrait-7.jpg" alt=""></div>
          <div class="project-wrap"><img src="demos/img/portrait-8.jpg" alt=""></div>
        </div>
      </div>
    </section>

    <section class="panel"><h2>That's it!</h2></section>
  </div>
</div>
```

## CSS

```css
body { margin: 0; overflow-x: hidden; background: #0f1220; color: #e9ecf3; font-family: system-ui, sans-serif; }
section { position: relative; overflow: hidden; text-align: center; }
.panel { min-height: 80vh; display: grid; place-items: center; }
h2 { font-weight: 500; }

.horiz-gallery-wrapper, .horiz-gallery-strip { display: flex; flex-wrap: nowrap; will-change: transform; position: relative; }
.project-wrap { width: 33vw; padding: 2rem; box-sizing: content-box; }
.project-wrap img { width: 100%; aspect-ratio: 1 / 1; object-fit: cover; border-radius: 8px; display: block; }
```

## JavaScript

```js
gsap.registerPlugin(ScrollTrigger, ScrollSmoother);

ScrollSmoother.create({
  wrapper: "#smooth-wrapper",
  content: "#smooth-content",
  smooth: 2,
  normalizeScroll: true,
  ignoreMobileResize: true
});

gsap.utils.toArray(".horiz-gallery-wrapper").forEach(sec => {
  const strip = sec.querySelector(".horiz-gallery-strip");
  let stripWidth, distance;

  function measure() {
    stripWidth = strip.scrollWidth;
    distance = stripWidth - window.innerWidth;   // how far the strip has to slide
  }
  measure();

  gsap.to(strip, {
    x: () => -distance,
    ease: "none",
    scrollTrigger: {
      trigger: sec,
      pin: sec,
      start: "center center",
      end: () => "+=" + stripWidth,
      scrub: true,
      invalidateOnRefresh: true
    }
  });

  ScrollTrigger.addEventListener("refreshInit", measure);
});
```
