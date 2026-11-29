# Particles, physics and playful motion

Confetti, sparks, bouncing balls, falling items, spinning wheels, game-like feel.

## Start with

1. [Physics2DPlugin](../plugins/physics2d.md)
2. [PhysicsPropsPlugin](../plugins/physicsprops.md)
3. [CustomBounce](../plugins/custombounce.md)
4. [CustomWiggle](../plugins/customwiggle.md)
5. [Function-based, random and relative values](../plugins/dynamic.md)

## Specific words that point to one tool

| If the brief mentions | Reach for |
| --- | --- |
| bounce | [CustomBounce](../plugins/custombounce.md) |
| bouncing | [CustomBounce](../plugins/custombounce.md) |
| ball | [CustomBounce](../plugins/custombounce.md) |
| squash | [CustomBounce](../plugins/custombounce.md) |
| wheel | [PhysicsPropsPlugin](../plugins/physicsprops.md) |
| spin the wheel | [PhysicsPropsPlugin](../plugins/physicsprops.md) |

## Recipes

### Confetti burst

```js
const bits = gsap.utils.toArray(".confetti");
gsap.fromTo(bits, { x: 0, y: 0, autoAlpha: 1 }, {
  duration: 2.5, autoAlpha: 0, rotation: "random(-720, 720)",
  physics2D: { velocity: "random(300, 600)", angle: "random(240, 300)", gravity: 700 } });
```

### Bouncing ball with squash

```js
CustomBounce.create("ball", { strength: 0.6, squash: 3 });
gsap.timeline()
  .to(".ball", { y: 300, ease: "ball", duration: 2 })
  .to(".ball", { scaleY: 0.6, scaleX: 1.3, ease: "ball-squash", transformOrigin: "bottom", duration: 2 }, 0);
```

### Prize wheel that slows naturally

```js
gsap.to(".wheel", { physicsProps: { rotation: { velocity: 1440, friction: 0.25 } }, duration: 6 });
```

## Words that signal this use case

confetti, particle, particles, physics, gravity, bounce, bouncing, ball, fall, falling, explode, explosion, sparks, wheel, spin the wheel, game, playful, fun, celebrate, celebration, fireworks, squash
