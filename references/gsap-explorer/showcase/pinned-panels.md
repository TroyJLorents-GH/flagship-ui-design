# Pinned panels with overscroll

Full-screen panels stack like cards: each one pins, shrinks and fades as the next slides over it. A panel taller than the screen scrolls its own content first, so nothing gets cut off.

- Plugins: ScrollTrigger, pin, pinSpacing: false, scrub
- Credit: [Based on the GSAP demo by GreenSock](https://demos.gsap.com/demo/pinned-panels-with-overscroll/)

## Good for

- Feature walkthroughs and product tours
- Case studies told in chapters
- Landing pages with stacked sections

## How it works

- Every panel except the last gets its own scrubbed timeline that pins it when its bottom reaches the bottom of the screen.
- pinSpacing: false means no extra space is added, so the next panel slides up over the pinned one.
- While pinned, the panel scales down to 0.7 and fades, which gives the 'stacking cards' look.
- If a panel's content is taller than the screen, the timeline first scrolls that content up (the 'fake scroll'), then shrinks it.
- A bottom margin is added to that tall panel so the next panel arrives at the right moment.

## What to tweak

- Change scale: 0.7 and opacity: 0.5 for a deeper or flatter stack.
- Give each .section its own background colour or image.
- Put any amount of content in a panel. The overscroll logic handles tall ones automatically.

## Scripts

```html
<script src="https://cdn.jsdelivr.net/npm/gsap@3.15.1/dist/gsap.min.js"></script>
<script src="https://cdn.jsdelivr.net/npm/gsap@3.15.1/dist/ScrollTrigger.min.js"></script>
```

Image paths such as `demos/img/...` point at placeholder images in the GSAP Explorer site. Swap them for your own.

## HTML

```html
<div class="slides-wrapper">
  <section class="section section-1">
    <div class="section-content"><div class="section-inner">
      <h1>Section 1</h1>
      <img class="image" src="demos/img/portrait-3.jpg" alt="">
    </div></div>
  </section>
  <section class="section section-2">
    <div class="section-content"><div class="section-inner">
      <h1>Section 2</h1>
      <p>This panel is taller than the screen, so its text scrolls up first, before the next panel comes in.</p>
      <p>Keep scrolling. The panel stays pinned while you read to the end.</p>
      <p>This is how you avoid cutting off long content inside pinned sections.</p>
      <p>The timeline works out how much extra scrolling it needs from the content height.</p>
      <p>Then it scales and fades the panel like the others.</p>
      <p>Long sections like this are common: pricing tables, feature lists, FAQs.</p>
      <p>Without this trick, the bottom of the text would be hidden behind the next panel.</p>
      <p>Keep going, there is a little more to read.</p>
      <p>Almost there.</p>
      <p>This is the end of section 2.</p>
    </div></div>
  </section>
  <section class="section section-3">
    <div class="section-content"><div class="section-inner">
      <h1>Section 3</h1>
      <img class="image" src="demos/img/portrait-4.jpg" alt="">
    </div></div>
  </section>
  <section class="section section-4">
    <div class="section-content"><div class="section-inner">
      <h1>Section 4</h1>
      <img class="image" src="demos/img/portrait-2.jpg" alt="">
    </div></div>
  </section>
</div>
```

## CSS

```css
html, body { margin: 0; }
body { overflow-x: hidden; background: #0f1220; font-family: system-ui, sans-serif; }
.section {
  width: 100%; height: 100vh;
  display: flex; justify-content: center;
  text-align: center; font-weight: 600; font-size: 1.3em;
  position: relative; overflow: hidden; border-radius: 12px;
}
.section-inner { height: 100%; overflow: hidden; display: flex; flex-direction: column; align-items: center; }
.section-2 .section-inner { height: auto; padding-bottom: 20vh; }
.section-1 { background: #e9ecf3; color: #151a2c; }
.section-2 { background: #ffd0b0; color: #151a2c; }
.section-3 { background: #3046ff; color: #fff; }
.section-4 { background: #3ccf91; color: #151a2c; }
.section h1 { font-size: clamp(3rem, 12vw, 9rem); margin: 0; }
.section p { max-width: 36ch; padding: 1.5rem 1rem 0; margin: 0; }
.image { width: min(50%, 360px); aspect-ratio: 1 / 1; object-fit: cover; margin-top: 2rem; border-radius: 8px; }
```

## JavaScript

```js
gsap.registerPlugin(ScrollTrigger);

const panels = gsap.utils.toArray(".section");
panels.pop();   // the last panel doesn't need to pin

panels.forEach(panel => {
  const inner = panel.querySelector(".section-inner");
  const panelHeight = inner.offsetHeight;
  const difference = panelHeight - window.innerHeight;

  // share of the timeline spent scrolling tall content (0 if it fits)
  const fakeScrollRatio = difference > 0 ? difference / (difference + window.innerHeight) : 0;

  // tall panels need extra room so the next panel arrives on time
  if (fakeScrollRatio) panel.style.marginBottom = panelHeight * fakeScrollRatio + "px";

  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: panel,
      start: "bottom bottom",
      end: () => fakeScrollRatio ? "+=" + inner.offsetHeight : "bottom top",
      pinSpacing: false,
      pin: true,
      scrub: true
    }
  });

  // 1. scroll the tall content up (only when needed)
  if (fakeScrollRatio) {
    tl.to(inner, { yPercent: -100, y: window.innerHeight, duration: 1 / (1 - fakeScrollRatio) - 1, ease: "none" });
  }
  // 2. shrink and fade as the next panel covers it
  tl.fromTo(panel, { scale: 1, opacity: 1 }, { scale: 0.7, opacity: 0.5, duration: 0.9 })
    .to(panel, { opacity: 0, duration: 0.1 });
});
```
