# Rolling text

Four copies of a word roll around a 3D drum, letter by letter, in an endless loop. SplitText breaks each word into letters and a stagger sends them over one after another.

- Plugins: SplitText, stagger, 3D transforms
- Credit: [Based on the GSAP demo by GreenSock (original idea by Pete Barr)](https://demos.gsap.com/demo/rolling-text/)

## Good for

- Hero headlines and logo intros
- Event and launch pages
- Loading screens

## How it works

- Four identical headings sit on top of each other in the same spot.
- SplitText splits each heading into single letters.
- Each letter rotates from −90° to 90° on the X axis around a point set back in 3D space, so it rolls over a drum.
- stagger: 0.08 starts each letter slightly after the one before it, and each line starts 0.45s after the previous one.
- The timeline repeats forever (repeat: -1), so the drum never stops.

## What to tweak

- Change the word in all four <h1> tags.
- stagger and animTime set the speed: smaller numbers roll faster.
- depth (width / 8) sets the drum size. A bigger number gives a flatter roll.

Note: Plays on its own. Restart replays it.

## Scripts

```html
<script src="https://cdn.jsdelivr.net/npm/gsap@3.15.1/dist/gsap.min.js"></script>
<script src="https://cdn.jsdelivr.net/npm/gsap@3.15.1/dist/SplitText.min.js"></script>
```

Image paths such as `demos/img/...` point at placeholder images in the GSAP Explorer site. Swap them for your own.

## HTML

```html
<div class="container">
  <div class="tube">
    <h1 class="line">SplitText</h1>
    <h1 class="line">SplitText</h1>
    <h1 class="line">SplitText</h1>
    <h1 class="line">SplitText</h1>
  </div>
</div>
```

## CSS

```css
*, *::before, *::after { box-sizing: border-box; }
html, body { height: 100%; width: 100%; margin: 0; background: #0e100f; color: #fffce1; font-family: system-ui, sans-serif; }
.container { display: flex; align-items: center; justify-content: center; width: 100%; height: 100%; visibility: hidden; }
.tube { position: relative; width: 100%; height: 24vw; }
.line {
  position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%);
  margin: 0; line-height: 1; font-size: 18vw; letter-spacing: -0.6vw;
  white-space: nowrap; text-align: center;
}
.line div { backface-visibility: hidden; }
```

## JavaScript

```js
gsap.registerPlugin(SplitText);

// show the text only once it's ready to animate
gsap.set(".container", { visibility: "visible" });

const lines = document.querySelectorAll(".line");
const splits = Array.from(lines).map(line => SplitText.create(line, { type: "chars" }));

// 3D drum: rotate each letter around a point set back from the screen
const depth = -window.innerWidth / 8;
const transformOrigin = "50% 50% " + depth;
gsap.set(lines, { perspective: 700, transformStyle: "preserve-3d" });

const animTime = 0.9;
const tl = gsap.timeline({ repeat: -1 });

splits.forEach((split, index) => {
  tl.fromTo(
    split.chars,
    { rotationX: -90 },
    { rotationX: 90, stagger: 0.08, duration: animTime, ease: "none", transformOrigin },
    index * 0.45   // each line starts a little after the previous one
  );
});
```
