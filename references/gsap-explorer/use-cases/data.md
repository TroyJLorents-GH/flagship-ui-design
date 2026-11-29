# Numbers, data and charts

KPI counters, animated bar and line charts, progress rings, stat dashboards, price changes.

## Start with

1. [Tweens](../plugins/tweens.md)
2. [Function-based, random and relative values](../plugins/dynamic.md)
3. [gsap.utils](../plugins/utils.md)
4. [DrawSVGPlugin](../plugins/drawsvg.md)
5. [Staggers](../plugins/stagger.md)

## Specific words that point to one tool

| If the brief mentions | Reach for |
| --- | --- |
| progress ring | [DrawSVGPlugin](../plugins/drawsvg.md) |
| pie | [DrawSVGPlugin](../plugins/drawsvg.md) |

## Recipes

### Counter that counts up

```js
gsap.from(".stat", { textContent: 0, duration: 2, snap: { textContent: 1 }, ease: "power1.out",
  scrollTrigger: ".stats" });
```

### Bars grow from the baseline

```js
gsap.from(".bar", { scaleY: 0, transformOrigin: "bottom", stagger: 0.05, ease: "back.out(1.4)" });
```

### Progress ring to 72%

```js
gsap.fromTo(".ring", { drawSVG: "0%" }, { drawSVG: "72%", duration: 1.2 });
```

### Drive a chart library value

```js
const v = { val: oldVal };
gsap.to(v, { val: newVal, onUpdate: () => chart.update(v.val) });
```

## Words that signal this use case

number, numbers, counter, count up, counting, stat, stats, statistics, chart, charts, graph, bar chart, progress ring, percentage, kpi, data, price, metric, infographic, pie
