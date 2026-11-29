# Scrubbed bento gallery

A bento grid of images pins in place and, as you scroll, every tile grows until the grid becomes full-screen photos. Scroll back and it rebuilds.

- Plugins: ScrollTrigger, Flip, EasePack (ExpoScaleEase)
- Credit: [Based on the GSAP demo by GreenSock](https://demos.gsap.com/demo/scrubbed-bento-gallery/)

## Good for

- Portfolio and agency homepages
- Product or campaign launch pages
- Photo-heavy landing pages

## How it works

- Two CSS layouts describe the gallery: a small bento grid, and a 'final' grid where every cell is screen-sized.
- Flip.getState records where each tile sits in the final layout, then the class is removed again.
- Flip.to builds one tween that moves each tile from the bento layout to that final layout.
- The tween goes in a timeline with a ScrollTrigger that pins the gallery and scrubs the tween with scroll.
- On resize the old animation is reverted and rebuilt, so the layouts are measured again.

## What to tweak

- Change grid-template-areas or the nth-child grid-area rules to make your own bento shape.
- end: "+=100%" sets how much scrolling the expansion takes. Try "+=200%" for a slower reveal.
- Swap the demos/img/bento-N.svg placeholders for your own photos. The copied file keeps those paths, so point them at your images.

## Scripts

```html
<script src="https://cdn.jsdelivr.net/npm/gsap@3.15.1/dist/gsap.min.js"></script>
<script src="https://cdn.jsdelivr.net/npm/gsap@3.15.1/dist/ScrollTrigger.min.js"></script>
<script src="https://cdn.jsdelivr.net/npm/gsap@3.15.1/dist/Flip.min.js"></script>
<script src="https://cdn.jsdelivr.net/npm/gsap@3.15.1/dist/EasePack.min.js"></script>
```

Image paths such as `demos/img/...` point at placeholder images in the GSAP Explorer site. Swap them for your own.

## HTML

```html
<section class="intro">
  <h1>Scroll down</h1>
  <p>The gallery pins, then each tile grows until it fills the screen.</p>
</section>

<div class="gallery-wrap">
  <div class="gallery gallery--bento" id="gallery">
    <div class="gallery__item"><img src="demos/img/bento-1.svg" alt=""></div>
    <div class="gallery__item"><img src="demos/img/bento-2.svg" alt=""></div>
    <div class="gallery__item"><img src="demos/img/bento-3.svg" alt=""></div>
    <div class="gallery__item"><img src="demos/img/bento-4.svg" alt=""></div>
    <div class="gallery__item"><img src="demos/img/bento-5.svg" alt=""></div>
    <div class="gallery__item"><img src="demos/img/bento-6.svg" alt=""></div>
    <div class="gallery__item"><img src="demos/img/bento-7.svg" alt=""></div>
    <div class="gallery__item"><img src="demos/img/bento-8.svg" alt=""></div>
  </div>
</div>

<section class="outro">
  <h2>That's the whole effect.</h2>
  <p>Scroll back up to watch the grid rebuild.</p>
</section>
```

## CSS

```css
* { box-sizing: border-box; }
body { margin: 0; background: #0f1220; color: #e9ecf3; font-family: system-ui, sans-serif; }
.intro, .outro { min-height: 70vh; display: grid; place-content: center; text-align: center; padding: 2rem; }
.intro h1 { font-size: clamp(2.5rem, 8vw, 5rem); margin: 0; letter-spacing: -0.03em; }
.intro p, .outro p { color: #8b93ad; }

.gallery-wrap { position: relative; width: 100%; height: 100vh; display: flex; align-items: center; justify-content: center; overflow: hidden; }
.gallery { position: relative; width: 100%; height: 100%; flex: 0 0 auto; }
.gallery__item { position: relative; overflow: hidden; border-radius: 6px; }
.gallery__item img { width: 100%; height: 100%; object-fit: cover; display: block; }

/* Start layout: a small bento grid */
.gallery--bento {
  display: grid;
  gap: 1vh;
  grid-template-columns: repeat(3, 32.5vw);
  grid-template-rows: repeat(4, 23vh);
  place-content: center;
}
/* End layout: same grid, but every cell is screen-sized */
.gallery--final.gallery--bento {
  grid-template-columns: repeat(3, 100vw);
  grid-template-rows: repeat(4, 49.5vh);
}
.gallery--bento .gallery__item:nth-child(1) { grid-area: 1 / 1 / 3 / 2; }
.gallery--bento .gallery__item:nth-child(2) { grid-area: 1 / 2 / 2 / 3; }
.gallery--bento .gallery__item:nth-child(3) { grid-area: 2 / 2 / 4 / 3; }
.gallery--bento .gallery__item:nth-child(4) { grid-area: 1 / 3 / 3 / 4; }
.gallery--bento .gallery__item:nth-child(5) { grid-area: 3 / 1 / 4 / 2; }
.gallery--bento .gallery__item:nth-child(6) { grid-area: 3 / 3 / 5 / 4; }
.gallery--bento .gallery__item:nth-child(7) { grid-area: 4 / 1 / 5 / 2; }
.gallery--bento .gallery__item:nth-child(8) { grid-area: 4 / 2 / 5 / 3; }
```

## JavaScript

```js
gsap.registerPlugin(ScrollTrigger, Flip);

const gallery = document.querySelector("#gallery");
const items = gallery.querySelectorAll(".gallery__item");
let ctx;

function build() {
  ctx && ctx.revert();                       // undo the previous build (on resize)
  gallery.classList.remove("gallery--final");

  ctx = gsap.context(() => {
    // 1. Measure the final layout, then go back to the bento layout
    gallery.classList.add("gallery--final");
    const state = Flip.getState(items);
    gallery.classList.remove("gallery--final");

    // 2. One tween that moves every tile from bento to final
    const flip = Flip.to(state, { simple: true, ease: "expoScale(1, 5)" });

    // 3. Pin the gallery and scrub that tween with scroll
    gsap.timeline({
      scrollTrigger: {
        trigger: gallery,
        start: "center center",
        end: "+=100%",
        scrub: true,
        pin: gallery.parentNode
      }
    }).add(flip);

    return () => gsap.set(items, { clearProps: "all" });
  });
}

build();
let t;
addEventListener("resize", () => { clearTimeout(t); t = setTimeout(build, 200); });
```
