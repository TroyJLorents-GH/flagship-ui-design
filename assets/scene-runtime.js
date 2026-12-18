/*
 * scene-runtime.js: pinned and in-flow scroll scenes on native sticky. No dependencies.
 *
 * Paste it into a single-file page or load it with <script src>. It decides four things
 * so each page does not have to get them right again:
 *
 *   1. A pin is CSS position: sticky. The browser owns the scrollbar; nothing is hijacked.
 *   2. The picture follows the scroll with a short catch-up (half the gap every 60 ms),
 *      so wheel notches glide instead of stepping. The scroll position itself is untouched.
 *   3. Copy is never scrubbed. A cue switches on or off at a scroll position and fades on
 *      a timer, so wherever the reader stops the text is either fully there or gone.
 *   4. Reveals fire once, on a timer, and never reverse.
 *
 * Markup
 *   <section data-scene id="harvest" style="--len: 2.5">   track: 2.5 viewports of travel
 *     <div data-stage>                                     sticky, one viewport tall
 *       ...filled layers...
 *       <p data-cue="0 .45">First state</p>                shown from p = 0 to .45
 *       <p data-cue=".45 1">Second state</p>               the last cue ends at 1 and holds
 *     </div>
 *   </section>
 *   <div data-scene="flow">...</div>                       not pinned: p runs 0 to 1 while
 *                                                          the element crosses the viewport
 *   <div data-reveal>...</div>                             enters once
 *
 * Script
 *   Scenes.add('#harvest', { render(p, s) { ... }, still: 1 });
 *   Scenes.add('#range', { pan: '.rail' });                sideways rail, 1 px per 1 px
 *   Scenes.start();
 *
 * render(p, s) is a pure function of p: the same p always draws the same picture, whether
 * the reader arrived from above or below. s has { el, stage, w, h }. Write transform,
 * opacity, clip-path or a canvas; never layout properties. Every scene also publishes --p.
 * Divide the whole 0 to 1 range between moves with seg(); a stretch no seg() covers is a
 * stretch where the wheel turns and nothing happens.
 *
 * With GSAP on the page the catch-up runs on gsap.ticker, so there is one loop. Give the
 * runtime the scroll-driven properties and GSAP the timed ones; never the same property.
 *
 * Reduced motion: no pin and no catch-up. Each scene is drawn once at `still` (default 1)
 * with every cue visible. Without JavaScript the page is a normal document.
 *
 * Patterns adapted from the author's own Multiplane Scroll Hero and Casa Sol components
 * (sticky stage, half-life smoothing, progress-posed layers).
 */
const Scenes = (() => {
  const CSS = `
  .scenes [data-scene]:not([data-scene="flow"]){position:relative;height:calc((1 + var(--len,2)) * 100svh)}
  .scenes [data-stage]{position:sticky;top:0;height:100svh;overflow:clip}
  .scenes [data-cue]{transition:opacity .16s ease-in,transform .16s ease-in;opacity:0;transform:translateY(-8px);pointer-events:none}
  .scenes [data-cue].soon{transform:translateY(12px)}
  .scenes [data-cue].on{opacity:1;transform:none;pointer-events:auto;transition:opacity .32s .1s cubic-bezier(.16,1,.3,1),transform .42s .1s cubic-bezier(.16,1,.3,1)}
  .scenes [data-reveal]{opacity:0;transform:translateY(24px);transition:opacity .6s cubic-bezier(.16,1,.3,1),transform .7s cubic-bezier(.16,1,.3,1);transition-delay:calc(var(--i,0) * 50ms)}
  .scenes [data-reveal].in{opacity:1;transform:none}
  .scenes.still [data-scene]:not([data-scene="flow"]){height:auto}
  .scenes.still [data-stage]{position:relative;height:auto;min-height:100svh}
  .scenes.still :is([data-cue],[data-reveal]){opacity:1;transform:none;transition:none;pointer-events:auto}`;

  const HALF_LIFE = 0.06; // seconds for the picture to close half the gap to the scroll
  const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
  const smooth = (t) => t * t * (3 - 2 * t);
  const line = (t) => t;
  /** 0 before a, 1 after b, eased between. The unit every scene is built from. */
  const seg = (p, a, b, ease = smooth) => ease(clamp((p - a) / (b - a)));
  const mix = (a, b, t) => a + (b - a) * t;

  const list = [];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  let running = false, last = 0, started = false;

  function add(target, opts = {}) {
    const el = typeof target === 'string' ? document.querySelector(target) : target;
    if (!el) throw new Error('Scenes.add: nothing matches ' + target);
    const known = list.find((s) => s.el === el);
    if (known) return Object.assign(known, opts);
    const s = { el, stage: el.querySelector('[data-stage]') || el, flow: el.dataset.scene === 'flow', still: 1, shown: -1, ...opts };
    s.cues = [...el.querySelectorAll('[data-cue]')].map((c) => {
      const [from, to = 1] = c.dataset.cue.trim().split(/\s+/).map(Number);
      return { c, from, to };
    });
    // a pinned stretch with no readable copy is a stop with nothing to read
    if (s.cues.length) {
      let covered = 0;
      for (const { from, to } of [...s.cues].sort((a, b) => a.from - b.from)) {
        if (from > covered + 0.02) console.warn(`Scenes: no cue between ${covered} and ${from} in`, el);
        covered = Math.max(covered, to);
      }
      if (covered < 1) console.warn(`Scenes: the last cue ends at ${covered}; let it hold to 1 in`, el);
    }
    list.push(s);
    return s;
  }

  function measure() {
    for (const s of list) if (s.pan && !reduce.matches) {
      const rail = s.el.querySelector(s.pan);
      s.rail = rail;
      s.travel = Math.max(0, rail.scrollWidth - s.stage.clientWidth);
      if (s.travel < innerWidth * 0.3) console.warn('Scenes: this rail barely overflows, so the pin would hold a still picture', s.el);
      s.el.style.height = s.stage.offsetHeight + s.travel + 'px'; // one pixel down is one pixel across
    }
    for (const s of list) {
      const r = s.el.getBoundingClientRect();
      s.top = r.top + scrollY;
      s.len = r.height;
      s.w = s.stage.clientWidth;
      s.h = s.stage.clientHeight;
    }
  }

  function goal(s) {
    if (s.flow) return clamp((scrollY + innerHeight - s.top) / (s.len + innerHeight));
    return clamp((scrollY - s.top) / Math.max(1, s.len - s.h));
  }

  function draw(s, p) {
    s.shown = p;
    s.el.style.setProperty('--p', p.toFixed(4));
    if (s.rail) s.rail.style.transform = `translate3d(${(-p * s.travel).toFixed(1)}px,0,0)`;
    for (const { c, from, to } of s.cues) {
      c.classList.toggle('on', p >= from && (p < to || to >= 1));
      c.classList.toggle('soon', p < from);
    }
    if (s.render) s.render(p, s);
  }

  function tick() {
    const now = performance.now(), dt = Math.min(0.1, (now - last) / 1000);
    last = now;
    let moving = false;
    for (const s of list) {
      const near = s.top < scrollY + innerHeight * 1.5 && s.top + s.len > scrollY - innerHeight * 0.5;
      const g = goal(s);
      if (g === s.shown) continue;
      if (!near) { draw(s, g); continue; } // off screen: arrive without animating
      let p = s.shown + (g - s.shown) * (1 - 0.5 ** (dt / HALF_LIFE));
      if (Math.abs(g - p) < 0.0004) p = g;
      draw(s, p);
      if (p !== g) moving = true;
    }
    if (!moving) { running = false; if (window.gsap) gsap.ticker.remove(tick); }
    else if (!window.gsap) requestAnimationFrame(tick);
  }

  function wake() {
    if (running || reduce.matches) return;
    running = true;
    last = performance.now();
    if (window.gsap) gsap.ticker.add(tick); // one loop per page
    else requestAnimationFrame(tick);
  }

  function layout() {
    document.documentElement.classList.toggle('still', reduce.matches);
    for (const s of list) if (s.pan && reduce.matches) { s.el.style.height = ''; if (s.rail) s.rail.style.transform = ''; s.rail = null; }
    measure();
    for (const s of list) draw(s, reduce.matches ? s.still : goal(s));
  }

  async function start() {
    if (started) return;
    started = true;
    const style = document.createElement('style');
    style.textContent = CSS;
    document.head.prepend(style); // at equal specificity the page's own CSS wins
    document.documentElement.classList.add('scenes');
    for (const el of document.querySelectorAll('[data-scene]')) add(el);
    layout();
    addEventListener('scroll', wake, { passive: true });
    reduce.addEventListener('change', layout);
    // re-measure when fonts, images or a rotation change the page height
    let width = innerWidth, height = document.documentElement.scrollHeight;
    new ResizeObserver(() => {
      const h = document.documentElement.scrollHeight;
      if (innerWidth === width && Math.abs(h - height) < 2) return;
      width = innerWidth;
      layout();
      height = document.documentElement.scrollHeight;
    }).observe(document.body);
    const seen = new IntersectionObserver((entries) => {
      for (const e of entries) if (e.isIntersecting || e.boundingClientRect.top < 0) { e.target.classList.add('in'); seen.unobserve(e.target); }
    }, { rootMargin: '0px 0px -12% 0px' });
    document.querySelectorAll('[data-reveal]').forEach((el) => seen.observe(el));
    if (document.fonts) { await document.fonts.ready; layout(); }
  }

  return { add, start, refresh: layout, seg, mix, clamp, smooth, line, get reduced() { return reduce.matches; } };
})();
if (typeof window !== 'undefined') window.Scenes = Scenes;
