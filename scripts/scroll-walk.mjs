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
  return { pos, sections: secs.length, docVh: +(document.documentElement.scrollHeight / vh).toFixed(2) };
}, { SEL, PER, MAX });

fs.mkdirSync(path.join(OUT, "frames"), { recursive: true });

// ---- walk ---------------------------------------------------------------
const frames = [];
const textMax = new Map(); // id -> { text, section, max }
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
  const probe = await page.evaluate(() => {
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
      out.push({ id: window.__swIds.get(el), text: text.slice(0, 60), op: +op.toFixed(3), section: owner ? owner[1] : null });
    }
    return { y: Math.round(scrollY), overflow: document.documentElement.scrollWidth > innerWidth, texts: out };
  });
  for (const t of probe.texts) {
    const prev = textMax.get(t.id);
    if (!prev) textMax.set(t.id, { text: t.text, section: t.section || p.section, max: t.op });
    else prev.max = Math.max(prev.max, t.op);
  }
  frames.push({ n: i + 1, file, section: p.section, pct: p.pct, plannedY: p.y, y: probe.y, overflow: probe.overflow });
}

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

const diffs = await helper.evaluate(() => {
  const s = window.__sigs, out = [];
  // share of pixels whose luminance moved noticeably: robust on dark pages,
  // where a mean difference stays tiny even when a heading was replaced
  for (let i = 1; i < s.length; i++) { let t = 0; for (let k = 0; k < s[i].length; k++) if (Math.abs(s[i][k] - s[i - 1][k]) > 0.06) t++; out.push(t / s[i].length); }
  return out;
});
frames.forEach((f, i) => { f.changeFromPrev = i ? +(diffs[i - 1] * 100).toFixed(2) : null; });

// dead spans: consecutive frames that scrolled but barely changed
const deadPairs = [];
for (let i = 1; i < frames.length; i++) {
  const a = frames[i - 1], b = frames[i];
  if (b.y === a.y) continue; // clamped at the same scroll position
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
  section: frames[s.fromIdx].section === frames[s.toIdx].section ? frames[s.fromIdx].section : `${frames[s.fromIdx].section} → ${frames[s.toIdx].section}`,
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
    const label = `#${f.n} ${f.section} · ${f.pct}% · ${(f.y / vh).toFixed(1)}vh${f.changeFromPrev != null ? " · Δ" + f.changeFromPrev + "%" : ""}`;
    g.fillText(label.length > 64 ? label.slice(0, 63) + "…" : label, x + 6, y + thumbH + labelH / 2, thumbW - 12);
  });
  return c.toDataURL("image/png");
}, { frames, cols, thumbW, thumbH, labelH, dead: [...deadFrames], blank: blank.map((b) => b.frame), overflow, vh: H });
const sheetPath = path.join(OUT, "sheet.png");
fs.writeFileSync(sheetPath, Buffer.from(sheet.split(",")[1], "base64"));

const report = {
  url: URL_, viewport: `${W}x${H}`, motion: REDUCED ? "reduced" : "standard",
  sections: plan.sections, pageLengthVh: plan.docVh, frames: frames.length,
  deadSpans: deadReport, blankFrames: blank, overflowFrames: overflow, fadedText: faded,
  pageErrors: consoleErrors, sheet: sheetPath,
  frameLog: frames.map(({ file, ...f }) => f),
};
fs.writeFileSync(path.join(OUT, "report.json"), JSON.stringify(report, null, 2));
await browser.close();

// ---- summary ----------------------------------------------------------------
const line = (s) => console.log(s);
line(`scroll-walk  ${report.viewport}  ${report.motion} motion  ${frames.length} frames  ${plan.sections || "no"} sections  page ${plan.docVh} vh`);
line(`dead spans:    ${deadReport.length ? "" : "none"}`);
for (const d of deadReport) line(`  frames ${d.frames}  ${d.section}  scrolled ${d.scrolledVh} vh, change ≤ ${d.maxChangePct}%`);
line(`near-empty:    ${blank.length ? blank.map((b) => `#${b.frame} (${b.section})`).join(", ") : "none"}`);
line(`faded text:    ${faded.length ? "" : "none"}`);
for (const t of faded.slice(0, 15)) line(`  max opacity ${t.maxOpacity}  ${t.section}  "${t.text}"`);
if (faded.length > 15) line(`  …and ${faded.length - 15} more in report.json`);
line(`overflow:      ${overflow.length ? "frames " + overflow.join(", ") : "none"}`);
if (consoleErrors.length) line(`page errors:   ${consoleErrors.length} (see report.json)`);
line(`sheet:         ${sheetPath}`);
line("Read the sheet. Authored silence also shows as a dead span; the brief says which is which.");
