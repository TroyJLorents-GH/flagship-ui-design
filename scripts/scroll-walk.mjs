#!/usr/bin/env node
/**
 * scroll-walk.mjs: walk a page's own scroll, frame by frame, and tile the frames
 * into one contact sheet.
 *
 * Idea adapted from scroll-craft's shoot.mjs (https://github.com/nateherkai/scroll-craft, MIT),
 * rewritten for any page (GSAP/ScrollTrigger, Lenis, CSS scroll-driven, plain sections).
 *
 * A scroll page has no single state. Failures live between the two positions you
 * happened to screenshot, so this samples every top-level section at several
 * points across its own scroll span (pin spacers included), waits for scrubbed
 * motion and video to settle, and reports:
 *
 *   - dead spans:   adjacent frames that barely differ although the page scrolled
 *                   (a pinned stage that stopped animating, an empty ground)
 *   - near-empty:   frames where under 0.2% of pixels differ from the background
 *   - faded text:   text that sits fully in the viewport in some frame but never
 *                   reaches full opacity in any frame (a cue that never lands)
 *   - overflow:     frames where the page is wider than the viewport
 *   - scenes:       pinned or sticky scroll spans (GSAP pin spacers, sticky stages
 *                   in a taller container). Review playback separately from
 *                   the 25, 50 and 75% stills listed in scenes[].stopFrames.
 *                   changedSharePct is how much of the viewport the parts that
 *                   change cover, with plain scrolling, plain pinning and
 *                   at-rest motion removed; smallChange flags a scene under
 *                   --small % (default 40). Pixel differences 10-50, 50-90 and
 *                   10-90 are listed beside it. --scenes N flags a walk that
 *                   finds fewer pins than planned. Omit it for normal flow.
 *   - firstScroll:  large elements that move on their own during the first
 *                   200 px of wheel input, and how far the furthest one travels;
 *                   firstScrollStill flags a hero the first scroll does not change
 *   - ambient:      large elements moving at rest and visible playing video regions
 *   - heroWalk:     the first 600 px in 100 px steps: the share of pixels that match
 *                   neither the previous frame nor the previous frame scrolled by
 *                   100 px, so plain scrolling and plain pinning score 0 and canvas
 *                   counts. heroWeak flags a hero whose average stays under --hero %.
 *                   Desktop only: on phones the number did not separate weak heroes
 *                   from strong ones, so it is printed there without a flag
 *   - unreadable:   text sitting in the middle half of the screen, at rest, under
 *                   90% opacity (a scrubbed reveal that has not finished where the
 *                   reader stops), and pinned positions where no text is readable
 *   - lateDraw:     lines still drawing themselves in the upper half of the screen
 *                   while the wheel is moving (120 px per 90 ms), by section. Flags
 *                   three or more stops: the reader is already past the drawing
 *   - pin travel:   every pinned span walked in ~100 px steps; deadStart, deadEnd
 *                   and longestHold are the stretches where the wheel turns and
 *                   nothing changes. deadPin flags a start over 0.2 vh or any
 *                   other stretch over 0.45 vh
 *
 * Layers under 25% opacity do not count as large movers: a faint texture that
 * drifts is not a scroll effect.
 *
 * The scene, firstScroll, heroWalk, pin and ambient flags are review flags
 * (--quiet and --reduced-motion turn them off). They cannot see inside a canvas, and a scrub
 * in normal flow is not detected as a span.
 *
 * Findings are leads, not verdicts. Authored silence shows up as a dead span too;
 * the brief says which is which. Always read sheet.png yourself.
 *
 * Usage:
 *   node scroll-walk.mjs --url http://localhost:5173 [--out scroll-walk/desktop]
 *   node scroll-walk.mjs --url ... --width 390 --height 844 --out scroll-walk/mobile
 *   node scroll-walk.mjs --url ... --reduced-motion --out scroll-walk/reduced
 *
 * Options:
 *   --per-section N   samples per section (default 6)
 *   --sections SEL    section selector (default: main > section, body > section, [data-section], body > header, body > footer)
 *   --settle MS       wait after each scroll for scrub/lerp to settle (default 900)
 *   --intro MS        wait after load for the hero intro (default 2000)
 *   --dead PCT        share of pixels changed below which two frames count as unchanged (default 0.5)
 *   --max-frames N    cap on total frames (default 90)
 *   --hero PCT        heroWeak threshold (default 5)
 *   --pin-steps N     cap on steps per pinned span (default 36; 0 skips the pin walk)
 *
 * Needs playwright-core (or playwright) resolvable from the current project:
 *   npm i -D playwright-core
 * Uses installed Chrome when present: bundled Chromium lacks the H.264 decoder,
 * so scrubbed MP4s would silently show their posters.
 */
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";

const argv = process.argv.slice(2);
const arg = (n, d) => { const i = argv.indexOf(n); return i > -1 && argv[i + 1] && !argv[i + 1].startsWith("--") ? argv[i + 1] : d; };
const has = (n) => argv.includes(n);

const URL_ = arg("--url");
if (!URL_ || has("--help")) {
  console.log("Usage: node scroll-walk.mjs --url <url> [--out dir] [--width 1440 --height 900] [--reduced-motion] [--per-section 6] [--settle 900]");
  process.exit(URL_ ? 0 : 1);
}
const OUT = path.resolve(arg("--out", "scroll-walk"));
const W = parseInt(arg("--width", "1440"), 10);
const H = parseInt(arg("--height", "900"), 10);
const PER = Math.max(2, parseInt(arg("--per-section", "6"), 10));
const SETTLE = parseInt(arg("--settle", "900"), 10);
const INTRO = parseInt(arg("--intro", "2000"), 10);
const DEAD = parseFloat(arg("--dead", "0.5")) / 100;
const MAX = parseInt(arg("--max-frames", "90"), 10);
const REDUCED = has("--reduced-motion");
const SMALL = parseFloat(arg("--small", "40"));
const PLANNED = parseInt(arg("--scenes", "0"), 10);
const HERO = parseFloat(arg("--hero", "5"));
const PIN_STEPS = parseInt(arg("--pin-steps", "36"), 10);
const QUIET = has("--quiet");
const FLAGS = !REDUCED && !QUIET;

// ---- motion census: who changed between two snapshots, scrolling removed -----
// An element counts when it moved neither with the page nor with the viewport,
// or changed horizontal position, size, opacity or its own short text.
const SNAP = () => {
  const vw = innerWidth, vh = innerHeight, els = [];
  window.__mvIds = window.__mvIds || new WeakMap();
  window.__mvN = window.__mvN || 0;
  const seen = new Map(); // opacity multiplied down the tree, so a faded parent fades its children
  const eff = (el) => {
    if (!el || el.nodeType !== 1) return 1;
    if (!seen.has(el)) seen.set(el, parseFloat(getComputedStyle(el).opacity) * eff(el.parentElement));
    return seen.get(el);
  };
  for (const el of document.querySelectorAll("body *")) {
    const r = el.getBoundingClientRect();
    if (r.width * r.height < 400 || r.bottom < 0 || r.top > vh || r.right < 0 || r.left > vw) continue;
    if (el.checkVisibility && !el.checkVisibility({ checkOpacity: true, checkVisibilityCSS: true })) continue;
    if (!window.__mvIds.has(el)) window.__mvIds.set(el, ++window.__mvN);
    const text = el.firstElementChild ? "" : (el.textContent || "").trim().slice(0, 40);
    els.push([window.__mvIds.get(el), r.left, r.top, r.width, r.height, eff(el), text]);
  }
  return { y: scrollY, vw, vh, els };
};
function census(a, b, { appeared = false, skip = null } = {}) {
  const A = new Map(a.els.map((e) => [e[0], e])), dy = b.y - a.y, vp = a.vw * a.vh;
  const GX = 24, GY = 16, grid = new Uint8Array(GX * GY), ids = new Set();
  const mark = (e) => {
    const x0 = Math.max(0, Math.floor((e[1] / a.vw) * GX)), x1 = Math.min(GX - 1, Math.floor(((e[1] + e[3]) / a.vw) * GX));
    const y0 = Math.max(0, Math.floor((e[2] / a.vh) * GY)), y1 = Math.min(GY - 1, Math.floor(((e[2] + e[4]) / a.vh) * GY));
    for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) grid[y * GX + x] = 1;
  };
  let big = 0, maxTravel = 0;
  for (const e of b.els) {
    if (skip && skip.has(e[0])) continue;
    const p = A.get(e[0]);
    let travel = 0;
    if (!p) { if (!appeared || e[5] < 0.05) continue; }
    else {
      if (p[5] < 0.02 && e[5] < 0.02) continue;
      const dTop = e[2] - p[2], doc = dTop + dy, dx = e[1] - p[1];
      const moved = Math.abs(dTop) > 2 && Math.abs(doc) > 2;
      const changed = moved || Math.abs(dx) > 2 || Math.abs(e[3] - p[3]) > 2 || Math.abs(e[4] - p[4]) > 2 || Math.abs(e[5] - p[5]) > 0.05 || e[6] !== p[6];
      if (!changed) continue;
      travel = Math.hypot(dx, moved ? Math.min(Math.abs(dTop), Math.abs(doc)) : 0);
      if (Math.max(e[5], p[5]) >= 0.25) mark(p);
    }
    ids.add(e[0]);
    if (Math.max(e[5], p ? p[5] : 0) < 0.25) continue; // too faint to read as motion
    mark(e);
    if ((e[3] * e[4]) / vp >= 0.01) { big++; maxTravel = Math.max(maxTravel, travel); }
  }
  return { movers: ids.size, bigMovers: big, maxTravelPx: Math.round(maxTravel), coveragePct: Math.round((100 * grid.reduce((t, v) => t + v, 0)) / grid.length), ids };
}
const SEL = arg("--sections", "main > section, body > section, [data-section], body > header, body > footer");

function loadPlaywright() {
  const roots = [path.join(process.cwd(), "package.json"), import.meta.url];
  for (const root of roots) for (const name of ["playwright-core", "playwright"]) {
    try { return createRequire(root)(name).chromium; } catch {}
  }
  console.error("playwright-core not found. In the project you are testing, run:\n  npm i -D playwright-core");
  process.exit(1);
}

const chromium = loadPlaywright();
let browser;
try { browser = await chromium.launch({ channel: "chrome" }); }
catch {
  browser = await chromium.launch();
  console.warn("note: installed Chrome not found; using bundled Chromium (MP4/H.264 video will not decode)");
}

const mobile = W < 768;
const ctx = await browser.newContext({
  viewport: { width: W, height: H }, deviceScaleFactor: 1,
  reducedMotion: REDUCED ? "reduce" : "no-preference",
  isMobile: mobile, hasTouch: mobile,
});
const page = await ctx.newPage();
const consoleErrors = [];
page.on("pageerror", (e) => consoleErrors.push(String(e.message || e)));
try { await page.goto(URL_, { waitUntil: "networkidle", timeout: 30000 }); }
catch { await page.goto(URL_, { waitUntil: "load", timeout: 30000 }); }
await page.evaluate(() => document.fonts && document.fonts.ready);
await page.waitForTimeout(INTRO);

// ---- plan the sample positions -------------------------------------------
const plan = await page.evaluate(({ SEL, PER, MAX }) => {
  const vh = innerHeight;
  const maxY = Math.max(0, document.documentElement.scrollHeight - vh);
  let secs = [...document.querySelectorAll(SEL)].filter((el) => el.offsetHeight > 0);
  secs = secs.filter((el) => !secs.some((o) => o !== el && o.contains(el)));
  const name = (el, i) => {
    const h = el.querySelector("h1,h2,h3,[aria-label]");
    const t = el.id || (h && (h.getAttribute("aria-label") || h.textContent)) || el.tagName.toLowerCase();
    return `S${i + 1} ${String(t).replace(/\s+/g, " ").trim().slice(0, 32)}`;
  };
  const pos = [];
  window.__swSecs = secs.map((el, i) => [el, name(el, i)]);
  if (secs.length >= 2) {
    let per = PER;
    while (secs.length * per > MAX && per > 2) per--;
    secs.forEach((el, i) => {
      const box = el.parentElement && el.parentElement.classList.contains("pin-spacer") ? el.parentElement : el;
      const r = box.getBoundingClientRect();
      const top = r.top + scrollY, h = r.height;
      const start = Math.min(maxY, Math.max(0, top - vh * 0.35));
      const end = Math.min(maxY, Math.max(start, top + h - vh * 0.65));
      for (let k = 0; k < per; k++) {
        const t = per === 1 ? 0 : k / (per - 1);
        pos.push({ y: Math.round(start + (end - start) * t), section: name(el, i), pct: Math.round(t * 100) });
      }
    });
  } else {
    const n = Math.min(MAX, Math.max(8, Math.ceil((maxY / vh) * 2) + 1));
    for (let k = 0; k < n; k++) pos.push({ y: Math.round((maxY * k) / (n - 1)), section: "page", pct: Math.round((k / (n - 1)) * 100) });
  }
  // Count short explicit pins too. Use the height heuristic for generic sticky layouts.
  const scenes = [];
  window.__swStages = [];
  const addScene = (el, top, travel, kind, stage) => {
    if (travel <= 0 || (kind === "sticky" && !stage.hasAttribute("data-stage") && travel < vh * 0.4)) return;
    if (scenes.some((s) => Math.abs(s.top - top) < vh * 0.25)) return;
    window.__swStages.push(stage);
    const h = el.querySelector("h1,h2,h3,[aria-label]");
    const label = el.id || (h && (h.getAttribute("aria-label") || h.textContent)) || el.className || el.tagName;
    scenes.push({ top: Math.round(top), end: Math.round(top + travel), travelVh: +(travel / vh).toFixed(2), kind, label: String(label).replace(/\s+/g, " ").trim().slice(0, 32) });
  };
  for (const sp of document.querySelectorAll(".pin-spacer")) {
    const r = sp.getBoundingClientRect(), child = sp.firstElementChild || sp;
    addScene(child, r.top + scrollY, r.height - child.getBoundingClientRect().height, "pin", child);
  }
  for (const el of document.querySelectorAll("body *")) {
    const cs = getComputedStyle(el);
    if (cs.position !== "sticky" && cs.position !== "-webkit-sticky") continue;
    const parent = el.parentElement; if (!parent) continue;
    const pr = parent.getBoundingClientRect(), er = el.getBoundingClientRect();
    if (er.height < vh * 0.6 || er.width < innerWidth * 0.6) continue; // a sticky nav or side column, not a stage
    // the span starts where the stage actually sticks, not at its parent's top
    const inset = parseFloat(cs.top) || 0;
    const start = er.top + scrollY - inset;
    addScene(parent, start, pr.top + scrollY + pr.height - er.height - inset - start, "sticky", el);
  }
  scenes.sort((a, b) => a.top - b.top);
  // Sample actual pin travel, which excludes the height of the stage itself.
  for (const [scene, s] of scenes.entries()) for (const pct of [10, 25, 50, 75, 90]) {
    pos.push({ y: Math.round(Math.min(maxY, s.top + (s.end - s.top) * pct / 100)), section: `scene ${s.label}`, pct, scene });
  }
  pos.sort((a, b) => a.y - b.y);
  return { pos, scenes, sections: secs.length, docVh: +(document.documentElement.scrollHeight / vh).toFixed(2) };
}, { SEL, PER, MAX });

// ---- readable text at this scroll position -----------------------------------
const PROBE = () => {
  const vh = innerHeight, vw = innerWidth;
  window.__swIds = window.__swIds || new WeakMap();
  window.__swN = window.__swN || 0;
  const out = [];
  for (const el of document.querySelectorAll("h1,h2,h3,h4,h5,p,li,a,button,blockquote,figcaption,dt,dd,label,td,th")) {
    if (el.closest("[aria-hidden='true'],[hidden],template,noscript")) continue;
    const text = (el.innerText || "").replace(/\s+/g, " ").trim();
    if (text.length < 2) continue;
    const r = el.getBoundingClientRect();
    if (r.width < 2 || r.height < 2 || r.top < 0 || r.bottom > vh || r.left < -1 || r.right > vw + 1) continue;
    const cs = getComputedStyle(el);
    if (cs.visibility === "hidden" || cs.display === "none") continue;
    // skip text clipped out by an inner scroller or overflow box: page scroll cannot reach it
    let clipped = false;
    for (let a = el.parentElement; a && a !== document.body; a = a.parentElement) {
      const ac = getComputedStyle(a);
      if (ac.overflowX === "visible" && ac.overflowY === "visible") continue;
      const ar = a.getBoundingClientRect();
      if (r.top < ar.top - 1 || r.bottom > ar.bottom + 1 || r.left < ar.left - 1 || r.right > ar.right + 1) { clipped = true; break; }
    }
    if (clipped) continue;
    let op = 1;
    for (let n = el; n && n.nodeType === 1; n = n.parentElement) op *= parseFloat(getComputedStyle(n).opacity);
    if (!window.__swIds.has(el)) window.__swIds.set(el, ++window.__swN);
    const owner = (window.__swSecs || []).find(([s]) => s.contains(el));
    const stage = (window.__swStages || []).findIndex((s) => s && s.contains(el));
    const mid = (r.top + r.bottom) / 2 / vh;
    out.push({ id: window.__swIds.get(el), text: text.slice(0, 60), op: +op.toFixed(3), section: owner ? owner[1] : null, stage, centered: mid >= 0.25 && mid <= 0.75 });
  }
  return { y: Math.round(scrollY), vh, overflow: document.documentElement.scrollWidth > innerWidth, texts: out };
};

fs.mkdirSync(path.join(OUT, "frames"), { recursive: true });

// ---- walk ---------------------------------------------------------------
const frames = [];
const textMax = new Map(); // id -> { text, section, max }
const sceneSnaps = new Map(); // frame index -> { snap, rest }
const dimCentered = new Map(); // id -> worst opacity while sitting mid-screen at rest
const mutePins = []; // pinned positions with copy on the stage but none of it readable
function noteText(probe, section) {
  for (const t of probe.texts) {
    const prev = textMax.get(t.id);
    if (!prev) textMax.set(t.id, { text: t.text, section: t.section || section, max: t.op });
    else prev.max = Math.max(prev.max, t.op);
    // on a pinned stage a fully hidden chapter is waiting its turn; a half-faded one is not
    const dim = t.centered && t.op < 0.9 && (t.stage < 0 || t.op > 0.1);
    if (dim) {
      const d = dimCentered.get(t.id);
      if (!d || t.op < d.opacity) dimCentered.set(t.id, { text: t.text, section: t.section || section, opacity: t.op, y: probe.y, pinned: t.stage >= 0 });
    }
  }
  const onStage = probe.texts.filter((t) => t.stage >= 0);
  if (onStage.length && !onStage.some((t) => t.op >= 0.9)) mutePins.push(probe.y);
}
for (let i = 0; i < plan.pos.length; i++) {
  const p = plan.pos[i];
  await page.evaluate((y) => {
    const l = window.lenis || window.__lenis;
    if (l && typeof l.scrollTo === "function") l.scrollTo(y, { immediate: true, force: true });
    window.scrollTo(0, y);
  }, p.y);
  await page.waitForTimeout(SETTLE);
  await page.evaluate(() => Promise.race([
    new Promise((r) => setTimeout(r, 1500)),
    Promise.all([...document.querySelectorAll("video")].map((v) =>
      v.seeking ? new Promise((res) => v.addEventListener("seeked", res, { once: true })) : null)),
  ]).then(() => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)))));

  const file = path.join(OUT, "frames", String(i + 1).padStart(3, "0") + ".png");
  await page.screenshot({ path: file });
  const probe = await page.evaluate(PROBE);
  noteText(probe, p.section);
  frames.push({ n: i + 1, file, section: p.section, pct: p.pct, plannedY: p.y, y: probe.y, overflow: probe.overflow, scene: p.scene });
  if (p.scene !== undefined && [10, 50, 90].includes(p.pct)) {
    const s1 = await page.evaluate(SNAP);
    let rest = null;
    if (p.pct === 50) { await page.waitForTimeout(350); rest = census(s1, await page.evaluate(SNAP)).ids; }
    sceneSnaps.set(i, { snap: s1, rest });
  }
}

// ---- at rest and first scroll: real wheel input from the top -------------------
await page.evaluate(() => { const l = window.lenis || window.__lenis; if (l && l.scrollTo) l.scrollTo(0, { immediate: true, force: true }); window.scrollTo(0, 0); });
await page.waitForTimeout(SETTLE + 400);
// Use rendered pixels so the check works for cross-origin media. A video clock
// alone can advance behind a poster or a fully opaque layer.
const mediaBoxes = tag => page.evaluate(tag => {
  const boxes = [];
  for (const [index, el] of [...document.querySelectorAll(tag)].entries()) {
    if (el.checkVisibility && !el.checkVisibility({checkOpacity:true, checkVisibilityCSS:true})) continue;
    if (tag === "video" && (el.paused || el.ended || el.readyState < 2)) continue;
    const r = el.getBoundingClientRect();
    const x = Math.max(0,r.left), y = Math.max(0,r.top);
    const w = Math.min(innerWidth,r.right)-x, h = Math.min(innerHeight,r.bottom)-y;
    if (w <= 0 || h <= 0 || w*h < innerWidth*innerHeight*.12) continue;
    boxes.push({ index, x:x/innerWidth, y:y/innerHeight, w:w/innerWidth, h:h/innerHeight,
      time: el.currentTime, frames: el.getVideoPlaybackQuality?.().totalVideoFrames });
  }
  return boxes;
},tag);
const videos = await mediaBoxes("video");
const beforeFilm = videos.length ? (await page.screenshot()).toString("base64") : null;
const r0 = await page.evaluate(SNAP);
await page.waitForTimeout(400);
const r1 = await page.evaluate(SNAP);
const atRest = census(r0, r1);
const nowPlaying = videos.length ? await mediaBoxes("video") : [];
const movingVideos = [];
if (nowPlaying.length) {
  const afterFilm = (await page.screenshot()).toString("base64");
  for (const video of nowPlaying) {
    const prev = videos.find(v => v.index === video.index);
    if (!prev || !(video.frames > prev.frames || Math.abs(video.time - prev.time) > .04)) continue;
    const changed = await page.evaluate(async ({beforeFilm,afterFilm,video:b}) => {
      const crop = async png => {
        const img = new Image();
        img.src = "data:image/png;base64," + png;
        await img.decode();
        const g = new OffscreenCanvas(120,80).getContext("2d");
        g.drawImage(img,b.x*img.width,b.y*img.height,b.w*img.width,b.h*img.height,0,0,120,80);
        return g.getImageData(0,0,120,80).data;
      };
      const [a,c] = await Promise.all([crop(beforeFilm),crop(afterFilm)]);
      let n = 0;
      for (let i=0;i<a.length;i+=4) if (Math.abs(c[i]-a[i])+Math.abs(c[i+1]-a[i+1])+Math.abs(c[i+2]-a[i+2])>18) n++;
      return +(100*n/(120*80)).toFixed(2);
    }, {beforeFilm,afterFilm,video});
    if (changed >= .5) movingVideos.push({index:video.index,changedPct:changed});
  }
}
await page.mouse.move(W / 2, H / 2);
for (let k = 0; k < 2; k++) {
  const before = await page.evaluate(() => scrollY);
  await page.mouse.wheel(0, 100);
  await page.waitForTimeout(350);
  if ((await page.evaluate(() => scrollY)) === before) { await page.evaluate(() => window.scrollBy(0, 100)); await page.waitForTimeout(350); }
}
const r2 = await page.evaluate(SNAP);
const first = census(r1, r2);
const toY = async (y, wait) => {
  await page.evaluate((y) => { const l = window.lenis || window.__lenis; if (l && l.scrollTo) l.scrollTo(y, { immediate: true, force: true }); window.scrollTo(0, y); }, y);
  await page.waitForTimeout(wait);
};
// hero walk: each 100 px step on its own, from rest
const heroShots = [];
if (FLAGS) for (let k = 0; k <= 6; k++) {
  await toY(k * 100, SETTLE);
  const y = await page.evaluate(() => Math.round(scrollY));
  if (heroShots.length && y === heroShots[heroShots.length - 1].y) break;
  heroShots.push({ y, png: (await page.screenshot()).toString("base64") });
}
// reading pass: the whole page in 0.25 vh steps, text only, so a reveal that is
// still half-faded where a reader stops is caught between the sampled frames
{
  const maxY = await page.evaluate(() => document.documentElement.scrollHeight - innerHeight);
  const inPin = (y) => plan.scenes.some((sc) => y > sc.top && y < sc.end);
  const stepPx = Math.max(H * 0.25, maxY / 80);
  for (let y = 0; y <= maxY; y += stepPx) if (!inPin(y)) { await toY(y, Math.min(SETTLE, 900)); noteText(await page.evaluate(PROBE), "page"); }
}
// pin walk: small steps through every pinned span, kept as screenshots to diff below
const pinShots = [];
if (FLAGS && PIN_STEPS > 0) for (const sc of plan.scenes) {
  const travel = sc.end - sc.top, n = Math.min(PIN_STEPS, Math.max(4, Math.ceil(travel / 100))), shots = [];
  for (let k = 0; k <= n; k++) {
    const y = Math.round(sc.top + (travel * k) / n);
    await toY(y, SETTLE);
    shots.push({ y, png: (await page.screenshot()).toString("base64") });
    noteText(await page.evaluate(PROBE), "scene " + sc.label);
    if (k === Math.floor(n / 2)) { await page.waitForTimeout(350); shots.rest = (await page.screenshot()).toString("base64"); shots.restOf = k; shots.canvas = await mediaBoxes("canvas"); }
  }
  if (shots.canvas?.length) {
    await toY(shots[shots.restOf].y, SETTLE);
    shots.reversePng = (await page.screenshot()).toString("base64");
  }
  pinShots.push(shots);
}
// late draw: a steady wheel from the top, looking for strokes that finish after the reader has passed
const late = new Map();
if (FLAGS) {
  await toY(0, SETTLE); await page.reload({ waitUntil: "load" }); await page.waitForTimeout(INTRO); await page.mouse.move(W / 2, H / 2);
  const endY = await page.evaluate(() => document.documentElement.scrollHeight - innerHeight);
  for (let n = 0, y = 0; y < endY - 4 && n < 400; n++) {
    await page.mouse.wheel(0, 120); await page.waitForTimeout(90);
    const s = await page.evaluate(() => {
      const hit = new Set();
      for (const e of document.querySelectorAll("path,line,polyline,polygon,circle,ellipse,rect")) {
        const c = getComputedStyle(e), dash = parseFloat(c.strokeDasharray), off = Math.abs(parseFloat(c.strokeDashoffset) || 0);
        if (!(dash > 0) || off / dash < 0.1 || off > dash * 1.05) continue;
        const r = e.getBoundingClientRect(), mid = r.top + r.height / 2;
        if ((!r.width && !r.height) || mid < 0 || mid > innerHeight / 2 || r.height > innerHeight / 2) continue;
        const sec = e.closest("section,[data-section]"); hit.add(sec ? sec.id || sec.className.toString().split(" ")[0] || "section" : "page");
      }
      return { y: scrollY, hit: [...hit] };
    });
    y = s.y; for (const h of s.hit) { const v = late.get(h) || { section: h, stops: 0, from: Math.round(y) }; v.stops++; v.to = Math.round(y); late.set(h, v); }
  }
}
const lateDraw = [...late.values()].filter((v) => v.stops >= 3).sort((a, b) => b.stops - a.stops);
const firstScroll = { scrolledPx: Math.round(r2.y - r1.y), bigMovers: first.bigMovers, maxTravelPx: first.maxTravelPx, coveragePct: first.coveragePct };
const ambient = { movingVideos, bigMovers: atRest.bigMovers, coveragePct: atRest.coveragePct };
const firstScrollStill = FLAGS && (first.bigMovers <= atRest.bigMovers || first.maxTravelPx < 24);
const noAmbient = FLAGS && atRest.bigMovers === 0 && movingVideos.length === 0;

// ---- compare frames and build the contact sheet in a helper page ----------
const thumbW = mobile ? 180 : 360;
const thumbH = Math.round((thumbW * H) / W);
const cols = mobile ? 6 : 4;
const labelH = 20;
const rows = Math.ceil(frames.length / cols);
const helper = await ctx.newPage();
await helper.setViewportSize({ width: 800, height: 600 });
await helper.setContent("<canvas id=s></canvas>");
await helper.evaluate(({ cols, rows, thumbW, thumbH, labelH }) => {
  const c = document.getElementById("s");
  c.width = cols * thumbW; c.height = rows * (thumbH + labelH);
  const g = c.getContext("2d"); g.fillStyle = "#111"; g.fillRect(0, 0, c.width, c.height);
  window.__sigs = [];
}, { cols, rows, thumbW, thumbH, labelH });

for (let i = 0; i < frames.length; i++) {
  const src = "data:image/png;base64," + fs.readFileSync(frames[i].file).toString("base64");
  const stats = await helper.evaluate(async ({ src, i, cols, thumbW, thumbH, labelH }) => {
    const img = new Image(); img.src = src; await img.decode();
    const g = document.getElementById("s").getContext("2d");
    const x = (i % cols) * thumbW, y = Math.floor(i / cols) * (thumbH + labelH);
    g.drawImage(img, x, y, thumbW, thumbH);
    const sw = 240, sh = Math.max(60, Math.round((240 * img.height) / img.width));
    const sc = new OffscreenCanvas(sw, sh), sg = sc.getContext("2d");
    sg.drawImage(img, 0, 0, sw, sh);
    const d = sg.getImageData(0, 0, sw, sh).data, lum = new Float32Array(sw * sh);
    let sum = 0;
    for (let k = 0; k < lum.length; k++) { lum[k] = (0.2126 * d[k * 4] + 0.7152 * d[k * 4 + 1] + 0.0722 * d[k * 4 + 2]) / 255; sum += lum[k]; }
    const mean = sum / lum.length;
    let v = 0; for (const l of lum) v += (l - mean) ** 2;
    // "ink": share of pixels that differ from the dominant background tone
    const bins = new Array(64).fill(0);
    for (const l of lum) bins[Math.min(63, Math.floor(l * 64))]++;
    const bg = (bins.indexOf(Math.max(...bins)) + 0.5) / 64;
    let ink = 0; for (const l of lum) if (Math.abs(l - bg) > 0.06) ink++;
    window.__sigs[i] = lum;
    return { std: Math.sqrt(v / lum.length), ink: ink / lum.length };
  }, { src, i, cols, thumbW, thumbH, labelH });
  frames[i].std = +stats.std.toFixed(4);
  frames[i].ink = +stats.ink.toFixed(4);
}

// hero walk: pixels that moved on their own between two 100 px steps
const heroWalk = [];
for (let k = 1; k < heroShots.length; k++) {
  const a = heroShots[k - 1], b = heroShots[k];
  heroWalk.push({ y: b.y, ownChangePct: await helper.evaluate(async ({ a, b, dy }) => {
    const lum = async (b64) => {
      const img = new Image(); img.src = "data:image/png;base64," + b64; await img.decode();
      const c = new OffscreenCanvas(img.width, img.height), g = c.getContext("2d"); g.drawImage(img, 0, 0);
      const d = g.getImageData(0, 0, img.width, img.height).data, l = new Float32Array(img.width * img.height);
      for (let k = 0; k < l.length; k++) l[k] = (0.2126 * d[k * 4] + 0.7152 * d[k * 4 + 1] + 0.0722 * d[k * 4 + 2]) / 255;
      return { l, w: img.width, h: img.height };
    };
    const A = await lum(a), B = await lum(b), w = A.w, h = A.h;
    let own = 0, seen = 0;
    for (let y = 0; y < h - dy; y += 2) for (let x = 0; x < w; x += 2) {
      const v = B.l[y * w + x]; seen++;
      if (Math.abs(v - A.l[y * w + x]) > 0.05 && Math.abs(v - A.l[(y + dy) * w + x]) > 0.05) own++;
    }
    return +((100 * own) / seen).toFixed(1);
  }, { a: a.png, b: b.png, dy: b.y - a.y }) });
}
const heroMean = heroWalk.length ? +(heroWalk.reduce((t, x) => t + x.ownChangePct, 0) / heroWalk.length).toFixed(1) : null;
const heroWeak = !mobile && heroMean !== null && heroMean < HERO;

const diffs = await helper.evaluate(() => {
  const s = window.__sigs, out = [];
  // share of pixels whose luminance moved noticeably: robust on dark pages,
  // where a mean difference stays tiny even when a heading was replaced
  for (let i = 1; i < s.length; i++) { let t = 0; for (let k = 0; k < s[i].length; k++) if (Math.abs(s[i][k] - s[i - 1][k]) > 0.06) t++; out.push(t / s[i].length); }
  return out;
});
frames.forEach((f, i) => { f.changeFromPrev = i ? +(diffs[i - 1] * 100).toFixed(2) : null; });

// pin travel: where the wheel turns and the pinned picture does not change
const pinTravel = [];
for (let s = 0; s < pinShots.length; s++) {
  const shots = pinShots[s], sig = (b64, key) => helper.evaluate(async ({ b64, key }) => {
    const img = new Image(); img.src = "data:image/png;base64," + b64; await img.decode();
    const sw = 320, sh = Math.round((320 * img.height) / img.width), c = new OffscreenCanvas(sw, sh), g = c.getContext("2d");
    g.drawImage(img, 0, 0, sw, sh);
    const d = g.getImageData(0, 0, sw, sh).data, lum = new Float32Array(sw * sh);
    for (let k = 0; k < lum.length; k++) lum[k] = (0.2126 * d[k * 4] + 0.7152 * d[k * 4 + 1] + 0.0722 * d[k * 4 + 2]) / 255;
    (window.__pin = window.__pin || {})[key] = lum;
  }, { b64, key });
  const diff = (a, b) => helper.evaluate(([a, b]) => { const A = window.__pin[a], B = window.__pin[b]; let t = 0; for (let k = 0; k < A.length; k++) if (Math.abs(A[k] - B[k]) > 0.04) t++; return (100 * t) / A.length; }, [a, b]);
  for (let k = 0; k < shots.length; k++) await sig(shots[k].png, "k" + k);
  await sig(shots.rest, "rest");
  const noise = await diff("k" + shots.restOf, "rest"), floor = Math.max(0.15, noise * 1.4);
  // Count only pixels inside the visible canvas rectangle that change on
  // both halves, stay stable at rest and return on a backward pass.
  let canvasPct = 0;
  if (shots.reversePng) {
    await sig(shots.reversePng, "reverse");
    canvasPct = await helper.evaluate(({ boxes, middle, end }) => {
      const { k0, rest, reverse } = window.__pin;
      const mid = window.__pin[middle], last = window.__pin[end];
      let n = 0;
      for (let i=0;i<mid.length;i++) {
        const x = (i%320+.5)/320, y = (Math.floor(i/320)+.5)*320/mid.length;
        if (!boxes.some(b => x >= b.x && x <= b.x+b.w && y >= b.y && y <= b.y+b.h)) continue;
        if (Math.abs(mid[i]-rest[i]) <= .04 && Math.abs(mid[i]-reverse[i]) <= .06 &&
            Math.abs(k0[i]-mid[i]) > .06 && Math.abs(last[i]-mid[i]) > .06) n++;
      }
      return +(100*n/mid.length).toFixed(2);
    }, {boxes:shots.canvas, middle:"k"+shots.restOf, end:"k"+(shots.length-1)});
  }
  const steps = [];
  for (let k = 1; k < shots.length; k++) steps.push({ from: shots[k - 1].y, to: shots[k].y, pct: +(await diff("k" + (k - 1), "k" + k)).toFixed(2) });
  const still = steps.map((x) => x.pct <= floor);
  let start = 0; while (start < still.length && still[start]) start++;
  let end = 0; while (end < still.length - start && still[still.length - 1 - end]) end++;
  let hold = 0, run = 0; for (let k = start; k < still.length - end; k++) { run = still[k] ? run + (steps[k].to - steps[k].from) : 0; hold = Math.max(hold, run); }
  const px = (n, list) => list.slice(0, n).reduce((t, x) => t + x.to - x.from, 0);
  const deadStart = px(start, steps), deadEnd = px(end, [...steps].reverse());
  pinTravel.push({ reversibleCanvasRegionPct: canvasPct, deadStartPx: deadStart, deadEndPx: deadEnd, longestHoldPx: hold, restNoisePct: +noise.toFixed(2),
    deadPin: deadStart > 0.2 * H || deadEnd > 0.45 * H || hold > 0.45 * H, steps });
  await helper.evaluate(() => { window.__pin = {}; });
}

// scenes: how much of the screen each pinned span actually transforms, start to end.
// A playhead or progress line over a static figure changes a few percent; a figure
// that folds, sorts, or rebuilds changes far more.
const sceneReport = [];
for (let s = 0; s < plan.scenes.length; s++) {
  const samples = frames.filter(f => f.scene === s);
  const stopFrames = Object.fromEntries(samples.filter(f => [25, 50, 75].includes(f.pct)).map(f => [f.pct, f.n]));
  // Keep the original 10/50/90 intervals for pixel deltas and movement coverage.
  const idx = samples.map(f => f.n - 1).filter(i => sceneSnaps.has(i));
  if (idx.length < 2) continue;
  const mid = idx[Math.floor(idx.length / 2)], last = idx[idx.length - 1];
  const px = await helper.evaluate((pairs) => pairs.map(([a, b]) => {
    const A = window.__sigs[a], B = window.__sigs[b];
    let t = 0; for (let k = 0; k < A.length; k++) if (Math.abs(A[k] - B[k]) > 0.06) t++;
    return +((100 * t) / A.length).toFixed(2);
  }), [[idx[0], mid], [mid, last], [idx[0], last]]);
  // census across both halves, so a scene that goes A -> B -> A still counts
  const sn = idx.map((i) => sceneSnaps.get(i)).filter(Boolean);
  const rest = (sn.find((x) => x.rest) || {}).rest || null;
  let share = null, movers = 0;
  if (sn.length >= 2) {
    for (let k = 1; k < sn.length; k++) {
      const c = census(sn[k - 1].snap, sn[k].snap, { appeared: true, skip: rest });
      movers += c.movers; share = Math.max(share || 0, c.coveragePct);
    }
  }
  sceneReport.push({ ...plan.scenes[s], frames: idx.map((i) => frames[i].n).join(","), stopFrames, changedSharePct: share, movers,
    pixelChangePct: { firstHalf: px[0], secondHalf: px[1], startToEnd: px[2] }, smallChange: FLAGS && share !== null && Math.max(share, pinTravel[s]?.reversibleCanvasRegionPct || 0) < SMALL, pinTravel: pinTravel[s] || null });
}
const small = sceneReport.filter((s) => s.smallChange);
const fewerThanPlanned = FLAGS && PLANNED > 0 && plan.scenes.length < PLANNED;

// dead spans: consecutive frames that scrolled but barely changed
const deadPairs = [];
for (let i = 1; i < frames.length; i++) {
  const a = frames[i - 1], b = frames[i];
  if (Math.abs(b.y - a.y) < 2) continue; // same stop, including fractional scroll rounding
  // unchanged = few pixels moved, and few relative to the content on screen
  // (sparse text scrolling past changes few pixels but about twice its own ink)
  const d = diffs[i - 1];
  if (d < DEAD && d <= 0.25 * Math.max(a.ink, b.ink)) deadPairs.push(i);
}
const deadSpans = [];
for (const i of deadPairs) {
  const last = deadSpans[deadSpans.length - 1];
  if (last && last.toIdx === i - 1) last.toIdx = i;
  else deadSpans.push({ fromIdx: i - 1, toIdx: i });
}
const deadReport = deadSpans.map((s) => ({
  frames: `${frames[s.fromIdx].n}-${frames[s.toIdx].n}`,
  section: frames[s.fromIdx].section === frames[s.toIdx].section ? frames[s.fromIdx].section : `${frames[s.fromIdx].section} -> ${frames[s.toIdx].section}`,
  scrolledVh: +((frames[s.toIdx].y - frames[s.fromIdx].y) / H).toFixed(2),
  maxChangePct: +(Math.max(...frames.slice(s.fromIdx + 1, s.toIdx + 1).map((f) => f.changeFromPrev)) || 0).toFixed(2),
}));
const blank = frames.filter((f) => f.ink < 0.002).map((f) => ({ frame: f.n, section: f.section, pct: f.pct }));
const overflow = frames.filter((f) => f.overflow).map((f) => f.n);
const faded = [...textMax.values()].filter((t) => t.max < 0.95)
  .map((t) => ({ text: t.text, section: t.section, maxOpacity: t.max }));

// mark flagged frames on the sheet and label every frame
const deadFrames = new Set(deadSpans.flatMap((s) => frames.slice(s.fromIdx, s.toIdx + 1).map((f) => f.n)));
const sheet = await helper.evaluate(({ frames, cols, thumbW, thumbH, labelH, dead, blank, overflow, vh }) => {
  const c = document.getElementById("s"), g = c.getContext("2d");
  frames.forEach((f, i) => {
    const x = (i % cols) * thumbW, y = Math.floor(i / cols) * (thumbH + labelH);
    const flag = overflow.includes(f.n) ? "#e5484d" : dead.includes(f.n) ? "#f5a524" : blank.includes(f.n) ? "#e5484d" : null;
    if (flag) { g.strokeStyle = flag; g.lineWidth = 4; g.strokeRect(x + 2, y + 2, thumbW - 4, thumbH - 4); }
    g.fillStyle = "#111"; g.fillRect(x, y + thumbH, thumbW, labelH);
    g.fillStyle = flag || "#ccc"; g.font = "12px system-ui, sans-serif"; g.textBaseline = "middle";
    const label = `#${f.n} ${f.section} | ${f.pct}% | ${(f.y / vh).toFixed(1)}vh${f.changeFromPrev != null ? " | d" + f.changeFromPrev + "%" : ""}`;
    g.fillText(label.length > 64 ? label.slice(0, 63) + "..." : label, x + 6, y + thumbH + labelH / 2, thumbW - 12);
  });
  return c.toDataURL("image/png");
}, { frames, cols, thumbW, thumbH, labelH, dead: [...deadFrames], blank: blank.map((b) => b.frame), overflow, vh: H });
const sheetPath = path.join(OUT, "sheet.png");
fs.writeFileSync(sheetPath, Buffer.from(sheet.split(",")[1], "base64"));

const report = {
  url: URL_, viewport: `${W}x${H}`, motion: REDUCED ? "reduced" : "standard",
  sections: plan.sections, pageLengthVh: plan.docVh, frames: frames.length,
  firstScroll, firstScrollStill, heroWalk, heroMean, heroWeak, ambient, noAmbient,
  unreadable: [...dimCentered.values()].sort((a, b) => a.opacity - b.opacity), mutePinPositions: [...new Set(mutePins)], lateDraw,
  scenes: sceneReport, sceneCount: plan.scenes.length, scenesPlanned: PLANNED || null, fewerThanPlanned, smallChange: small.map((s) => s.label),
  deadSpans: deadReport, blankFrames: blank, overflowFrames: overflow, fadedText: faded,
  pageErrors: consoleErrors, sheet: sheetPath,
  frameLog: frames.map(({ file, ...f }) => f),
};
fs.writeFileSync(path.join(OUT, "report.json"), JSON.stringify(report, null, 2));
await browser.close();

// ---- summary ----------------------------------------------------------------
const line = (s) => console.log(s);
line(`scroll-walk  ${report.viewport}  ${report.motion} motion  ${frames.length} frames  ${plan.sections || "no"} sections  page ${plan.docVh} vh`);
line(`first scroll:  ${firstScroll.bigMovers} large elements moved on their own in ${firstScroll.scrolledPx} px, furthest ${firstScroll.maxTravelPx} px${firstScrollStill ? "  REVIEW firstScrollStill: the first scroll does not change the hero" : ""}`);
if (heroWalk.length) line(`hero walk:     ${heroWalk.map((h) => `${h.y}px ${h.ownChangePct}%`).join("  ")}  mean ${heroMean}%${heroWeak ? `  REVIEW heroWeak: scrolling the hero changes under ${HERO}% of the picture per 100 px` : ""}`);
line(`at rest:       ${ambient.bigMovers} large elements moving, ${movingVideos.length} playing video regions changed${noAmbient ? "  REVIEW noAmbient: an expressive hero wants one ambient layer" : ""}`);
line(`pins:          ${plan.scenes.length} detected${PLANNED ? ` of ${PLANNED} planned` : ""}${fewerThanPlanned ? "  REVIEW: check missing pins manually" : ""}`);
for (const s of sceneReport) {
  const { firstHalf, secondHalf, startToEnd } = s.pixelChangePct;
  line(`  ${s.kind} ${s.travelVh} screens  ${s.label}  DOM changes cover ${s.changedSharePct ?? "?"}% of the viewport${s.pinTravel?.reversibleCanvasRegionPct ? `, reversible canvas region ${s.pinTravel.reversibleCanvasRegionPct}%` : ""}`);
  line(`      pixel changes 10–50% / 50–90% / 10–90%: ${firstHalf}% / ${secondHalf}% / ${startToEnd}%  frames ${s.frames}`);
  line(`      review stops: ${Object.entries(s.stopFrames).map(([pct, n]) => `${pct}% #${n}`).join(", ")}`);
  if (s.smallChange) line("      REVIEW smallChange: limited element movement. Check wipes and other pixel changes in playback.");
  if (s.pinTravel) line(`      still at start ${s.pinTravel.deadStartPx} px, at end ${s.pinTravel.deadEndPx} px, longest hold ${s.pinTravel.longestHoldPx} px${s.pinTravel.deadPin ? "  REVIEW deadPin: the wheel turns and nothing changes" : ""}`);
}
line(`dead spans:    ${deadReport.length ? "" : "none"}`);
for (const d of deadReport) line(`  frames ${d.frames}  ${d.section}  scrolled ${d.scrolledVh} vh, change <= ${d.maxChangePct}%`);
line(`near-empty:    ${blank.length ? blank.map((b) => `#${b.frame} (${b.section})`).join(", ") : "none"}`);
line(`faded text:    ${faded.length ? "" : "none"}`);
for (const t of faded.slice(0, 15)) line(`  max opacity ${t.maxOpacity}  ${t.section}  "${t.text}"`);
if (faded.length > 15) line(`  ...and ${faded.length - 15} more in report.json`);
const dimmed = report.unreadable;
line(`unreadable:    ${dimmed.length ? `${dimmed.length} text items under 90% opacity mid-screen at rest` : "none"}`);
for (const t of dimmed.slice(0, 12)) line(`  opacity ${t.opacity} at y ${t.y}${t.pinned ? " (pinned)" : ""}  ${t.section}  "${t.text}"`);
if (dimmed.length > 12) line(`  ...and ${dimmed.length - 12} more in report.json`);
if (report.mutePinPositions.length) line(`  no readable copy on a pinned stage at y ${report.mutePinPositions.slice(0, 10).join(", ")}`);
line(`late draw:     ${lateDraw.length ? lateDraw.map((v) => `${v.section} at ${v.stops} wheel stops (y ${v.from} to ${v.to})`).join(", ") + "  REVIEW lateDraw: lines are still drawing after the reader has passed them" : "none"}`);
line(`overflow:      ${overflow.length ? "frames " + overflow.join(", ") : "none"}`);
if (consoleErrors.length) line(`page errors:   ${consoleErrors.length} (see report.json)`);
line(`sheet:         ${sheetPath}`);
line("Read the sheet. Authored silence also shows as a dead span; the brief says which is which.");
