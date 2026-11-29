# Responsive animation with matchMedia

Different animations for different screen sizes. Narrow screens get a tall card spinning one way; wide screens get a wide card spinning the other. When the size crosses the breakpoint, GSAP removes one set and builds the other.

- Plugins: gsap.matchMedia(), conditions, automatic cleanup
- Credit: [Based on the GSAP demo by GreenSock](https://demos.gsap.com/demo/responsive-animation/)

## Good for

- Any site with separate mobile and desktop motion
- Turning heavy effects off on phones
- Respecting prefers-reduced-motion

## How it works

- gsap.matchMedia() is like CSS media queries for animations.
- mm.add() takes named conditions (isSmall, isLarge) and a function that builds the animations.
- Inside, c.conditions says which ones match right now, so you pick which animation to create.
- When the screen crosses a breakpoint, GSAP reverts everything that function created and runs it again. No manual cleanup.
- Add a condition like reduceMotion: "(prefers-reduced-motion: reduce)" to tone motion down for people who ask for less.

## What to tweak

- Change the 600px breakpoint to match your site's CSS.
- Add more conditions, e.g. isTablet: "(min-width: 601px) and (max-width: 1024px)".
- Put ScrollTriggers inside mm.add() too. They get cleaned up the same way.

Note: Switch between Narrow and Wide to watch the animation change.

## Scripts

```html
<script src="https://cdn.jsdelivr.net/npm/gsap@3.15.1/dist/gsap.min.js"></script>
```

Image paths such as `demos/img/...` point at placeholder images in the GSAP Explorer site. Swap them for your own.

## HTML

```html
<div class="box small">
  <svg class="spinner" viewBox="0 0 100 100" aria-hidden="true"><path d="M50 4 61 39 96 50 61 61 50 96 39 61 4 50 39 39z" /></svg>
</div>
<div class="box large">
  <svg class="spinner" viewBox="0 0 100 100" aria-hidden="true"><path d="M50 4 61 39 96 50 61 61 50 96 39 61 4 50 39 39z" /></svg>
</div>
<p class="text">Resize the window. <span class="which"></span></p>
```

## CSS

```css
html, body { margin: 0; padding: 0; width: 100%; height: 100vh; }
body {
  display: flex; flex-direction: column; align-items: center; justify-content: center;
  background: #0e100f; color: #fffce1; text-align: center; font-family: system-ui, sans-serif;
}
.box { background: #fffce1; border-radius: 10px; display: flex; align-items: center; justify-content: center; opacity: 0; }
.small { aspect-ratio: 9 / 16; width: 40%; }
.large { aspect-ratio: 16 / 9; width: 50%; }
.spinner { width: 33%; fill: #ff7a2f; }
.large .spinner { fill: #3046ff; }
.text { position: fixed; bottom: 1.5rem; margin: 0; }
.which { color: #ff7a2f; }
```

## JavaScript

```js
gsap.set(".box", { opacity: 1 });

const mm = gsap.matchMedia();

mm.add({
  isSmall: "(max-width: 600px)",
  isLarge: "(min-width: 601px)"
}, (c) => {
  const { isSmall, isLarge } = c.conditions;

  if (isSmall) {
    document.querySelector(".which").textContent = "Narrow layout";
    gsap.set(".large", { display: "none" });
    gsap.from(".small", { scale: 0, ease: "back.out" });
    gsap.to(".small .spinner", { rotation: 360, repeat: -1, ease: "none", duration: 1 });
  }

  if (isLarge) {
    document.querySelector(".which").textContent = "Wide layout";
    gsap.set(".small", { display: "none" });
    gsap.from(".large", { scale: 0, ease: "back.out" });
    gsap.to(".large .spinner", { rotation: -360, repeat: -1, ease: "none", duration: 1 });
  }
  // Everything above is reverted automatically when the other condition matches.
});
```
