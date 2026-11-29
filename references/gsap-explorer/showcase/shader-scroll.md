# Shader on scroll

Each image is drawn by a small WebGL shader. Scroll fast and the images ripple and split into colour; stop and they settle back. GSAP measures scroll speed and feeds it to the shader.

- Plugins: ScrollTrigger, getVelocity(), gsap.ticker, Three.js shaders
- Credit: [Based on the GSAP demo by GreenSock (shader approach credited to Jan Kohlbach)](https://demos.gsap.com/demo/shader-on-scroll/)

## Good for

- Creative portfolios and agency sites
- Fashion, music and art galleries
- Anywhere you want scrolling to feel physical

## How it works

- One ScrollTrigger covers the whole page and reads self.getVelocity() on every scroll update.
- The speed is clamped, turned into a 0–1 strength, and stored on a plain object (velocityProxy).
- Each time scrolling gets faster, a GSAP tween eases that strength back to 0, so the effect fades out smoothly.
- Every .frame gets its own tiny Three.js scene: one flat plane with your image as a texture and a custom shader.
- gsap.ticker redraws each canvas every frame and passes the current strength to the shader, which bends the image and splits red, green and blue.

## What to tweak

- Change amt = 0.03 in the shader for a stronger or subtler ripple.
- Raise the tween's duration (0.8) to make the ripple linger longer after you stop scrolling.
- Many canvases cost memory. For long galleries, use fewer frames or one shared canvas.

Note: Scroll quickly inside the frame to see the ripple.

## Scripts

```html
<script src="https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.min.js"></script>
<script src="https://cdn.jsdelivr.net/npm/gsap@3.15.1/dist/gsap.min.js"></script>
<script src="https://cdn.jsdelivr.net/npm/gsap@3.15.1/dist/ScrollTrigger.min.js"></script>
```

Image paths such as `demos/img/...` point at placeholder images in the GSAP Explorer site. Swap them for your own.

## HTML

```html
<header class="panel">
  <h1>Scroll fast</h1>
  <p>Each image is its own WebGL canvas. GSAP feeds scroll speed to the shader.</p>
</header>

<div class="frame" data-img="demos/img/landscape-1.jpg"></div>
<div class="frame" data-img="demos/img/landscape-2.jpg"></div>
<div class="frame" data-img="demos/img/landscape-3.jpg"></div>
<div class="frame" data-img="demos/img/landscape-4.jpg"></div>
<div class="frame" data-img="demos/img/landscape-5.jpg"></div>
<div class="frame" data-img="demos/img/landscape-6.jpg"></div>
<div class="frame" data-img="demos/img/landscape-7.jpg"></div>
<div class="frame" data-img="demos/img/landscape-8.jpg"></div>
<div class="spacer"></div>
```

## CSS

```css
body { margin: 0; background: #0b0d18; color: #e9ecf3; font-family: system-ui, sans-serif; }
.panel { min-height: 50vh; display: flex; flex-direction: column; align-items: center; justify-content: center; text-align: center; padding: 0 1rem; }
.panel h1 { font-size: clamp(2.2rem, 7vw, 4rem); margin: 0; }
.panel p { color: #8b93ad; max-width: 40ch; }
.frame { position: relative; width: 80vw; max-width: 600px; aspect-ratio: 16 / 9; margin: 14vh auto; outline: dashed 2px #2c3350; border-radius: 10px; }
/* each frame holds its own WebGL canvas, which scrolls with the page */
.frame canvas { position: absolute; inset: 0.5rem; width: calc(100% - 1rem); height: calc(100% - 1rem); display: block; }
.spacer { height: 10vh; }
```

## JavaScript

```js
gsap.registerPlugin(ScrollTrigger);

// Shared scroll-speed state for every canvas
const velocityProxy = { v: 0, s: 0 };          // v = signed speed, s = strength 0..1
const clamp = gsap.utils.clamp(-2000, 2000);

// One ScrollTrigger reads the scroll speed; a tween eases it back to 0
ScrollTrigger.create({
  start: 0,
  end: () => document.documentElement.scrollHeight - window.innerHeight,
  onUpdate(self) {
    const norm = clamp(self.getVelocity()) / 1000;   // about -2..2
    const strength = Math.min(1, Math.abs(norm));
    if (strength > velocityProxy.s) {
      velocityProxy.v = norm;
      velocityProxy.s = strength;
      gsap.to(velocityProxy, { v: 0, s: 0, duration: 0.8, ease: "sine.inOut", overwrite: true });
    }
  }
});

// Vertex shader: fits the image like CSS object-fit: cover
const vert = [
  "varying vec2 vUvCover;",
  "uniform vec2 uTextureSize;",
  "uniform vec2 uQuadSize;",
  "void main() {",
  "  float texR = uTextureSize.x / uTextureSize.y;",
  "  float quadR = uQuadSize.x / uQuadSize.y;",
  "  vec2 s = vec2(1.0);",
  "  if (quadR > texR) { s.y = texR / quadR; } else { s.x = quadR / texR; }",
  "  vUvCover = uv * s + (1.0 - s) * 0.5;",
  "  gl_Position = vec4(position, 1.0);",
  "}"
].join("\n");

// Fragment shader: ripples and splits colour by scroll strength
const frag = [
  "precision highp float;",
  "uniform sampler2D uTexture;",
  "uniform float uTime;",
  "uniform float uScrollVelocity;",
  "uniform float uVelocityStrength;",
  "varying vec2 vUvCover;",
  "void main() {",
  "  vec2 tc = vUvCover;",
  "  float amt = 0.03 * uVelocityStrength;",
  "  float t = uTime * 0.8;",
  "  tc.y += sin(tc.x * 8.0 + t) * amt;",
  "  tc.x += cos(tc.y * 6.0 - t * 0.8) * amt * 0.6;",
  "  float dir = sign(uScrollVelocity);",
  "  float r = texture2D(uTexture, tc + vec2( amt * 0.50 * dir, 0.0)).r;",
  "  float g = texture2D(uTexture, tc + vec2( amt * 0.25 * dir, 0.0)).g;",
  "  float b = texture2D(uTexture, tc + vec2(-amt * 0.35 * dir, 0.0)).b;",
  "  gl_FragColor = vec4(r, g, b, 1.0);",
  "}"
].join("\n");

document.querySelectorAll(".frame").forEach(initFrame);

function initFrame(frameEl) {
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  frameEl.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  const uniforms = {
    uTexture: { value: null },
    uTextureSize: { value: new THREE.Vector2(1, 1) },
    uQuadSize: { value: new THREE.Vector2(1, 1) },
    uTime: { value: 0 },
    uScrollVelocity: { value: 0 },
    uVelocityStrength: { value: 0 }
  };
  const material = new THREE.ShaderMaterial({ uniforms, vertexShader: vert, fragmentShader: frag, transparent: true });
  scene.add(new THREE.Mesh(new THREE.PlaneGeometry(2, 2), material));

  new THREE.TextureLoader().load(frameEl.dataset.img, tex => {
    tex.colorSpace = THREE.SRGBColorSpace;
    uniforms.uTexture.value = tex;
    uniforms.uTextureSize.value.set(tex.image.width, tex.image.height);
    layout();
  });

  function layout() {
    const { width, height } = frameEl.getBoundingClientRect();
    renderer.setSize(width, height, false);
    uniforms.uQuadSize.value.set(width, height);
  }
  addEventListener("resize", layout);

  // Redraw on GSAP's ticker with the latest scroll strength
  gsap.ticker.add((time, deltaTime) => {
    uniforms.uTime.value += deltaTime / 1000;
    uniforms.uScrollVelocity.value = velocityProxy.v;
    uniforms.uVelocityStrength.value = velocityProxy.s;
    renderer.render(scene, camera);
  });
}
```
