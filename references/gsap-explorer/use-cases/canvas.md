# Canvas, WebGL, three.js and Pixi

3D product viewers, shader effects, generative art, games, charts drawn on canvas.

## Start with

1. [Tweens](../plugins/tweens.md)
2. [gsap.ticker](../plugins/ticker.md)
3. [PixiPlugin](../plugins/pixi.md)
4. [ScrollTrigger](../plugins/scrolltrigger.md)
5. [EaselPlugin](../plugins/easel.md)

## Recipes

### three.js camera move on scroll

```js
gsap.timeline({ scrollTrigger: { trigger: ".scene", scrub: 1, pin: true } })
  .to(camera.position, { z: 3, y: 1 })
  .to(mesh.rotation, { y: Math.PI }, "<");
```

### Animate a shader value

```js
gsap.to(material.uniforms.uProgress, { value: 1, duration: 1.5, ease: "power2.inOut" });
```

### Use GSAP's ticker as the render loop

```js
gsap.ticker.add(() => renderer.render(scene, camera));
```

### Pixi sprite

```js
gsap.to(sprite, { pixi: { scale: 1.2, rotation: 45, tint: 0x66ccff, blur: 2 } });
```

## Full effects in the showcase

- [Shader on scroll](../showcase/shader-scroll.md)

## Words that signal this use case

canvas, webgl, three, three.js, threejs, 3d, shader, shaders, pixi, pixijs, camera, mesh, uniform, generative, product viewer, glsl, createjs
