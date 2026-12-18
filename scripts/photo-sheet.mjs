#!/usr/bin/env node
/**
 * photo-sheet.mjs: see candidate photographs the way the page will crop them.
 *
 *   node photo-sheet.mjs design/photos.json [--out design/photos] [--section Hero]
 *
 * Reads the photo register and writes sheet.jpg (every photograph at its desktop and
 * phone crop, with the headline area outlined) and report.json. It measures:
 *   - kept px:   source pixels left inside each crop. Under what the screen needs, the
 *                photograph is soft there
 *   - type:      contrast of white and near-black type against the 5% of pixels in the
 *                headline area that hurt it most, and how busy that area is
 *   - the set:   brightness, warmth and saturation of each chosen photograph beside the
 *                set's median, so the one that does not belong stands out
 *
 * It cannot tell a good photograph from a dull one. Open sheet.jpg.
 *
 * Register entry (design/photos.json is an array of these):
 *   {
 *     "section": "Hero",            "status": "candidate" | "chosen",
 *     "source": "unsplash" | "supplied" | "render" | "generated",
 *     "id": "abc123",               "url": raw URL with its ixid, or a local path,
 *     "by": "Photographer",         "profile": "https://unsplash.com/@name",
 *     "width": 6000,                "height": 4000,
 *     "frame": "full" | "half" | "inset",
 *     "focal": [0.5, 0.6],          "phoneFocal": [0.7, 0.6],
 *     "text": [0.1, 0.1, 0.8, 0.3], "phoneText": [0.06, 0.08, 0.88, 0.3],
 *     "zoom": 1.08,                 "shows": "what is in the picture",
 *     "tracked": true
 *   }
 * focal is the point that must survive the crop; text is the headline area as
 * [x, y, width, height]. Both are fractions, of the photograph and of the crop.
 *
 * Needs playwright-core (or playwright) resolvable from the current project.
 */
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";

const argv = process.argv.slice(2);
const arg = (n, d) => { const i = argv.indexOf(n); return i > -1 && argv[i + 1] ? argv[i + 1] : d; };
const file = argv.find((a, i) => !a.startsWith("--") && !(i > 0 && argv[i - 1].startsWith("--")));
if (!file || !fs.existsSync(file)) { console.error("Usage: node photo-sheet.mjs design/photos.json [--out dir] [--section name]"); process.exit(1); }
const OUT = path.resolve(arg("--out", path.join(path.dirname(file), "photos"))), only = arg("--section", "").toLowerCase();
const base = path.dirname(path.resolve(file));
const all = JSON.parse(fs.readFileSync(file, "utf8"));
const list = all.filter((p) => !only || (p.section || "").toLowerCase().includes(only));
if (!list.length) { console.error("No photographs to show."); process.exit(1); }

const req = createRequire(path.join(process.cwd(), "noop.js"));
let chromium;
for (const m of ["playwright-core", "playwright"]) { try { ({ chromium } = req(m)); break; } catch {} }
if (!chromium) { console.error("Install playwright-core in this project: npm i -D playwright-core"); process.exit(1); }

// width and height of each frame on a 1440 and a 390 screen, and the source pixels it needs
const FRAMES = { full: { d: [1440, 900], m: [390, 844] }, half: { d: [720, 900], m: [390, 488] }, inset: { d: [480, 360], m: [358, 268] } };
const crop = (w, h, ratio, [fx, fy]) => {
  const cw = Math.min(w, h * ratio), ch = cw / ratio;
  return { x: Math.min(Math.max(fx * w - cw / 2, 0), w - cw), y: Math.min(Math.max(fy * h - ch / 2, 0), h - ch), w: cw, h: ch };
};
const bytes = async (p) => {
  if (!/^https?:/.test(p.url)) return fs.readFileSync([base, path.dirname(base), process.cwd()].map((r) => path.resolve(r, p.url)).find((f) => fs.existsSync(f)) || p.url);
  const u = new URL(p.url);
  if (u.hostname === "images.unsplash.com") for (const [k, v] of [["w", "1800"], ["q", "80"], ["fm", "jpg"], ["fit", "max"]]) u.searchParams.set(k, v);
  const r = await fetch(u);
  if (!r.ok) throw new Error(`${r.status} for ${p.id || p.url}`);
  return Buffer.from(await r.arrayBuffer());
};

fs.mkdirSync(OUT, { recursive: true });
let browser;
try { browser = await chromium.launch({ channel: "chrome" }); } catch { browser = await chromium.launch(); }
const page = await browser.newPage({ viewport: { width: 1200, height: 800 } });
const report = [], cells = [];

for (const p of list) {
  const name = `${p.section || "?"} / ${p.id || path.basename(p.url)}`;
  let data;
  try { data = "data:image/jpeg;base64," + (await bytes(p)).toString("base64"); }
  catch (e) { report.push({ name, error: e.message }); console.log(`${name}: ${e.message}`); continue; }
  const fr = FRAMES[p.frame] || FRAMES.full, zoom = p.zoom || 1, notes = [];
  const size = p.width && p.height ? [p.width, p.height] : await page.evaluate(async (s) => { const i = new Image(); i.src = s; await i.decode(); return [i.naturalWidth, i.naturalHeight]; }, data);
  const views = {};
  for (const [k, focal, text] of [["d", p.focal || [0.5, 0.5], p.text], ["m", p.phoneFocal || p.focal || [0.5, 0.5], p.phoneText || (p.text && [0.06, p.text[1], 0.88, p.text[3]])]]) {
    const [tw, th] = fr[k], c = crop(size[0], size[1], tw / th, focal);
    const m = await page.evaluate(async ({ data, c, size, tw, th, text }) => {
      const img = new Image(); img.src = data; await img.decode();
      const s = img.naturalWidth / size[0], cv = document.createElement("canvas"); cv.width = tw; cv.height = th;
      const g = cv.getContext("2d"); g.drawImage(img, c.x * s, c.y * s, c.w * s, c.h * s, 0, 0, tw, th);
      const lin = (v) => (v /= 255) <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
      const whole = g.getImageData(0, 0, tw, th).data; let r = 0, gg = 0, b = 0, sat = 0, n = 0;
      for (let i = 0; i < whole.length; i += 64) { const a = whole[i], e = whole[i + 1], f = whole[i + 2], hi = Math.max(a, e, f); r += a; gg += e; b += f; sat += hi ? (hi - Math.min(a, e, f)) / hi : 0; n++; }
      const out = { light: (0.2126 * r + 0.7152 * gg + 0.0722 * b) / n / 255, warm: (r - b) / n / 255, sat: sat / n };
      if (text) {
        const [x, y, w, h] = [text[0] * tw, text[1] * th, text[2] * tw, text[3] * th].map(Math.round), d = g.getImageData(x, y, w, h).data, L = new Float32Array(w * h);
        for (let i = 0; i < L.length; i++) L[i] = 0.2126 * lin(d[i * 4]) + 0.7152 * lin(d[i * 4 + 1]) + 0.0722 * lin(d[i * 4 + 2]);
        const so = Float32Array.from(L).sort(), lo = so[Math.floor(so.length * 0.05)], hi = so[Math.floor(so.length * 0.95)];
        let edge = 0, e = 0;
        for (let yy = 2; yy < h; yy += 2) for (let xx = 2; xx < w; xx += 2) { const a = Math.cbrt(L[yy * w + xx]); edge += Math.abs(a - Math.cbrt(L[yy * w + xx - 2])) + Math.abs(a - Math.cbrt(L[(yy - 2) * w + xx])); e++; }
        Object.assign(out, { white: 1.05 / (hi + 0.05), black: (lo + 0.05) / 0.056, busy: (100 * edge) / e });
        g.strokeStyle = "#ff2d87"; g.lineWidth = Math.max(2, tw / 360); g.setLineDash([12, 8]); g.strokeRect(x, y, w, h);
      }
      out.jpg = cv.toDataURL("image/jpeg", 0.82);
      return out;
    }, { data, c, size, tw, th, text });
    const need = k === "d" ? Math.round(Math.min(tw * 2, 2880) * 0.85 * zoom) : Math.round(tw * 2 * zoom), where = k === "d" ? "desktop" : "phone";
    if (c.w < need) notes.push(`${where}: ${Math.round(c.w)} px wide after the crop, needs ${need}`);
    if (m.white) {
      const best = Math.max(m.white, m.black);
      if (best < 3) notes.push(`${where}: no type color reads here (white ${m.white.toFixed(1)}:1, black ${m.black.toFixed(1)}:1); move the text, the crop, or change the photograph`);
      else if (best < 4.5) notes.push(`${where}: large type only (${best.toFixed(1)}:1); small copy goes elsewhere`);
      if (m.busy > 6) notes.push(`${where}: busy behind the type (${m.busy.toFixed(1)})`);
    }
    views[k] = { keptPx: [Math.round(c.w), Math.round(c.h)], ...m };
  }
  if (p.source === "unsplash") {
    if (!/[?&]ixid=/.test(p.url)) notes.push("the URL lost its ixid parameter");
    if (!p.by || !p.profile) notes.push("photographer or profile link missing");
    if (p.status === "chosen" && !p.tracked) notes.push("chosen but the download was not tracked");
  }
  report.push({ name, section: p.section, status: p.status, notes, d: { ...views.d, jpg: undefined }, m: { ...views.m, jpg: undefined } });
  cells.push({ name, chosen: p.status === "chosen", d: views.d, m: views.m, by: p.by || "", notes });
}

// the set: which chosen photograph does not belong
const set = report.filter((r) => r.d && r.status === "chosen"), med = (k) => { const v = set.map((r) => r.d[k]).sort((a, b) => a - b); return v[Math.floor(v.length / 2)]; };
if (set.length > 2) for (const [k, lim, word] of [["light", 0.2, ["darker", "brighter"]], ["warm", 0.12, ["cooler", "warmer"]], ["sat", 0.22, ["less saturated", "more saturated"]]]) {
  const m = med(k);
  for (const r of set) if (Math.abs(r.d[k] - m) > lim) { const t = `${word[r.d[k] > m ? 1 : 0]} than the rest of the set`; r.notes.push(t); const c = cells.find((x) => x.name === r.name); if (c && !c.notes.includes(t)) c.notes.push(t); }
}

const esc = (s) => String(s).replace(/[&<>]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" })[c]);
const type = (v) => (v.white ? `white ${v.white.toFixed(1)} black ${v.black.toFixed(1)} busy ${v.busy.toFixed(1)}` : "no text area");
await page.setViewportSize({ width: 1560, height: 900 });
await page.setContent(`<body style="margin:0;padding:16px;background:#1b1b1b;color:#eee;font:12px/1.45 Arial;display:grid;grid-template-columns:1fr 1fr;gap:18px">${cells.map((c) => `<div style="border-top:3px solid ${c.chosen ? "#5c9" : "#555"};padding-top:6px"><b>${esc(c.name)}</b> ${esc(c.by)}${c.chosen ? " (chosen)" : ""}<div style="display:flex;gap:8px;align-items:flex-start;margin:5px 0"><img src="${c.d.jpg}" style="height:330px;max-width:530px;object-fit:contain;object-position:left top"><img src="${c.m.jpg}" style="height:330px"></div>desktop ${c.d.keptPx.join("x")} px, ${type(c.d)}<br>phone ${c.m.keptPx.join("x")} px, ${type(c.m)}${c.notes.map((n) => `<div style="color:#fb8">${esc(n)}</div>`).join("")}</div>`).join("")}`);
await page.waitForTimeout(400);
await page.screenshot({ path: path.join(OUT, "sheet.jpg"), type: "jpeg", quality: 84, fullPage: true });
await browser.close();
fs.writeFileSync(path.join(OUT, "report.json"), JSON.stringify(report, null, 2));

for (const r of report.filter((x) => x.d)) console.log(`${r.status === "chosen" ? "*" : " "} ${r.name}  ${r.notes.length ? "REVIEW " + r.notes.join("; ") : "ok"}`);
console.log(`sheet: ${path.join(OUT, "sheet.jpg")}\nOpen it. The numbers cannot see whether the pictures are any good, or whether they belong together.`);
