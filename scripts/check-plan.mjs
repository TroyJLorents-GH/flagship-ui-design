#!/usr/bin/env node
/**
 * check-plan.mjs: is design/PLAN.md complete enough to build from, or to ship?
 *
 *   node check-plan.mjs design/PLAN.md                 before page markup is written
 *   node check-plan.mjs design/PLAN.md --stage ship    before handoff
 *
 * The build stage checks that the pictures, hero and section sources are filled, their
 * files exist, and the scroll plan follows references/scroll-scenes.md. The ship stage
 * also needs two rounds of scroll walks, the saved Impeccable critique with its fixes,
 * and no unanswered flags in the last round's reports.
 * It checks presence and counts, not taste. Paths resolve from the folder that holds
 * design/. Exit code 1 means at least one problem.
 */
import fs from "node:fs";
import { createHash } from "node:crypto";
import path from "node:path";

const argv = process.argv.slice(2);
const stageAt = argv.indexOf("--stage");
const stage = stageAt > -1 ? argv[stageAt + 1] : "build";
const file = argv.find((a, i) => !a.startsWith("--") && (stageAt < 0 || i !== stageAt + 1));
if (!file || !["build", "ship"].includes(stage)) { console.error("Usage: node check-plan.mjs <PLAN.md> [--stage build|ship]"); process.exit(1); }
if (!fs.existsSync(file)) { console.error(`No plan at ${file}. Copy assets/page-plan.md there and fill it in.`); process.exit(1); }

const planDir = path.dirname(path.resolve(file));
const roots = [planDir, path.dirname(planDir), process.cwd()];
const find = (p) => roots.map((r) => path.resolve(r, p)).find((p2) => fs.existsSync(p2));
const md = fs.readFileSync(file, "utf8").replace(/\r\n/g, "\n").replace(/<!--[\s\S]*?-->/g, "");
const problems = [];
const bad = (m) => problems.push(m);

const DEVICES = ["push in", "open up", "chapters", "depth planes", "assemble", "exposure", "transform", "zoom through", "pan", "stack", "travel", "turn", "type", "sequence", "shader", "drawing"];

const section = (name) => (md.split(/\n(?=## )/).find((s) => s.toLowerCase().startsWith("## " + name.toLowerCase())) || "");
const rows = (text) => text.split("\n").filter((l) => /^\s*\|/.test(l)).map((l) => l.trim().replace(/^\||\|$/g, "").split("|").map((c) => c.trim()))
  .filter((r) => !r.every((c) => /^:?-+:?$/.test(c))).slice(1);
const empty = (v) => !v || /^\[[^\]]*\](?!\()$/.test(v.trim()) || /^(tbd|todo|n\/a|[-–—])$/i.test(v.trim());

// ---- pictures ---------------------------------------------------------------
const pictures = rows(section("Pictures")).filter((r) => r.length >= 4 && !empty(r[0]));
if (!pictures.length) bad("Pictures: no rows. Choose a medium for each section.");
for (const [name, medium, shows, source] of pictures) if (!/^none/i.test(medium || "") && [medium, shows, source].some(empty)) bad(`Pictures "${name}": medium, what it shows, and source are all needed.`);
if (pictures.some((r) => /photo|composite/i.test(r[1]))) {
  const reg = find("design/photos.json") || find("photos.json");
  const list = reg ? JSON.parse(fs.readFileSync(reg, "utf8")) : [], chosen = list.filter((p) => p.status === "chosen");
  if (!reg) bad("Pictures: design/photos.json not found.");
  else if (!chosen.length) bad("Pictures: no photograph in design/photos.json is marked chosen.");
  const heroLicensed = reg ? list.filter((p) => /hero/i.test(p.section || "") && p.source === "unsplash").length : 0;
  if (heroLicensed > 0 && heroLicensed < 4) bad("Pictures: fewer than four licensed candidates were compared for the hero.");
  for (const p of chosen) {
    if (p.source === "unsplash" && (!p.by || !p.profile)) bad(`Pictures "${p.id}": photographer or profile link missing.`);
    if (p.source === "unsplash" && stage === "ship" && !p.tracked) bad(`Pictures "${p.id}": the download was not tracked.`);
  }
}

// ---- hero -------------------------------------------------------------------
const hero = new Map(rows(section("Hero")).map((r) => [r[0].toLowerCase(), r.slice(1).join("|").trim()]));
const field = (start) => { for (const [k, v] of hero) if (k.startsWith(start)) return v; return undefined; };
for (const f of ["construction", "first scroll", "components opened", "static comp 1440", "static comp 390", "critique", "headline"])
  if (empty(field(f))) bad(`Hero: "${f}" has no answer.`);
const comps = field("components opened");
if (!empty(comps) && !/unavailable/i.test(comps)) {
  const ids = new Set(comps.match(/\b\d{3,6}\b(?=[^;|]*:)/g) || []);
  if (ids.size < 2) bad(`Hero: ${ids.size} component ids; open two with "21st get <id>" and write "id: what was taken" for each.`);
}
for (const f of ["static comp 1440", "static comp 390"]) {
  const v = field(f);
  if (empty(v)) continue;
  const p = (v.match(/[^\s`()[\]]+\.(png|jpe?g|webp)/i) || [])[0];
  if (!p || !find(p)) bad(`Hero: "${f}" does not point to an image that exists (${v}).`);
}

// ---- art direction ---------------------------------------------------------
const image = (v) => { const p = ((v || "").match(/[^\s`()[\]]+\.(png|jpe?g|webp)/i) || [])[0]; return p && find(p); };
// Distinct files prevent a single image renamed six times from passing.
// A reviewer still needs to judge the differences in composition.
const answer = (area, label) => section(area).split("\n").map(l => l.replace(/^\s*[-*]?\s*/, ""))
  .find(l => l.startsWith(label + ":"))?.slice(label.length + 1).trim();
for (const key of ["Brand", "Reference"])
  if (empty(answer("Evidence", key))) bad("Evidence: missing " + key + ".");
const label = (s = "") => s.trim().toLowerCase().replace(/[-_\s]+/g, " ");
const directions = rows(section("Art direction")).map(([name, subject, position, composition, desktop, phone, decision]) =>
  ({ name, subject, position, composition, desktop, phone, decision }));
const names = new Set(directions.map(r => label(r.name)));
if (directions.length < 3 || names.size !== directions.length)
  bad("Art direction: compare at least three compositions with distinct names.");
const referenceTest = answer("Art direction", "Reference test");
if (empty(referenceTest) || !names.has(label(referenceTest)))
  bad("Art direction: name the direction that tests the reference under Reference test.");
const chosen = directions.filter(r => /^chosen\b/i.test(r.decision || ""));
if (directions.every(r => r.decision !== undefined) && chosen.length !== 1)
  bad("Art direction: start exactly one decision with Chosen.");
const seenImages = new Set(), layouts = new Map();
for (const row of directions) {
  if (Object.values(row).some(empty)) {
    bad(`Art direction "${row.name}": fill all seven fields including Subject and Headline position (see assets/page-plan.md).`);
    continue;
  }
  const layout = JSON.stringify([label(row.subject), label(row.position)]);
  if (layouts.has(layout))
    bad(`Art direction: "${row.name}" repeats the subject and headline position of "${layouts.get(layout)}". Change one of them.`);
  layouts.set(layout, row.name);
  for (const [still, width] of [[row.desktop, 1440], [row.phone, 390]]) {
    const shot = image(still);
    if (!shot || !fs.statSync(shot).isFile() || !fs.statSync(shot).size) {
      bad("Art direction: missing " + width + " still for " + row.name + ".");
      continue;
    }
    const hash = createHash("sha256").update(fs.readFileSync(shot)).digest("hex");
    if (seenImages.has(hash)) bad("Art direction: repeated still " + still + ".");
    seenImages.add(hash);
    if (row === chosen[0] && shot !== image(field("static comp " + width)))
      bad("Hero: use the chosen direction's " + width + " still.");
  }
}

// ---- section sources --------------------------------------------------------
const sources = rows(section("Section sources")).filter((r) => r.length >= 6 && !empty(r[0]));
for (const r of sources) {
  const [name, opened, from, kept, changed, shot] = r, need = /pric/i.test(name) ? 3 : 2;
  if (/unavailable/i.test(opened)) { if (!/impeccable/i.test(from)) bad(`Section sources "${name}": with 21st unavailable, Impeccable leads this section; say so under "Built from".`); continue; }
  const ids = new Set((opened || "").match(/\b\d{2,6}\b(?=\s*:)/g) || []);
  if (ids.size < need) bad(`Section sources "${name}": ${ids.size} components opened; it needs ${need}, written "id: what it does well".`);
  if (!((from || "").match(/\d{2,6}/g) || []).some((i) => ids.has(i))) bad(`Section sources "${name}": "Built from" names none of the opened ids.`);
  if (empty(kept) || empty(changed)) bad(`Section sources "${name}": say what was kept and what was changed.`);
  if (!image(shot)) bad(`Section sources "${name}": reference shot not found (${shot}).`);
}

// ---- scroll plan ------------------------------------------------------------
const plan = rows(section("Scroll plan")).map(([n, name, len, pin, device = "", change, stop, handoff, source]) =>
  ({ n, name, len: Number(len), pin: pin ? Number(pin) : NaN, device: device.replace(/`/g, "").toLowerCase(), change, stop, handoff, source }));
if (!plan.length) bad("Scroll plan: no rows.");
else {
  if (plan.some(s => !/^\d+$/.test(s.n)) || new Set(plan.map(s => s.n)).size !== plan.length)
    bad("Scroll plan: number each section once so joins and pin reviews identify the right section.");
  for (const s of plan) {
    if (empty(s.name) || empty(s.device)) { bad(`Scroll plan row ${s.n}: section or device is blank.`); continue; }
    if (!Number.isFinite(s.len) || s.len <= 0) bad(`Scroll plan "${s.name}": length in viewport heights is missing.`);
    if (!Number.isFinite(s.pin) || s.pin < 0 || s.pin > s.len || (s.device === "none" && s.pin))
      bad(`Scroll plan "${s.name}": invalid pinned length. Use 0 for normal flow.`);
    if (s.pin > 0 && (empty(s.source) || /^none$/i.test(s.source)))
      bad(`Scroll plan "${s.name}": name what supplies the changing states under Pin source, or use 0 for normal flow.`);
    if (s.device === "none") continue;
    if (!DEVICES.includes(s.device) && !/^new: ?\S/.test(s.device)) bad(`Scroll plan "${s.name}": "${s.device}" is not a device. Use one of: ${DEVICES.join(", ")}, or "new: <name>".`);
    if (empty(s.change) || !/→|->/.test(s.change)) bad(`Scroll plan "${s.name}": describe the change as "from → to".`);
    if (empty(s.stop)) bad(`Scroll plan "${s.name}": say what is readable wherever the visitor stops.`);
  }
  const scenes = plan.filter((s) => s.device && s.device !== "none" && !empty(s.device));
  if (plan.length >= 6 && !plan.slice(Math.ceil(plan.length / 2)).some((s) => scenes.includes(s)))
    console.warn("Review the second half in normal flow. Vary scale or pacing if the sections feel repetitive.");
  for (const s of scenes) if (/pric|faq|question|form\b/i.test(s.name)) bad(`Scroll plan "${s.name}": prices, answers and forms are ordinary sections; use none.`);
  if (plan[0].device === "none") bad("Scroll plan: the hero is not a scene.");
  if (empty((section("Scroll plan").match(/Smoothing:\s*(.+)/) || [])[1])) bad("Scroll plan: name the smoothing layer.");
  plan.forEach((s, i) => { if (i < plan.length - 1 && empty(s.handoff)) bad(`Scroll plan "${s.name}": say what carries over into "${plan[i + 1].name}".`); });
  for (const [word, re] of [["pricing", /pric/i], ["FAQ", /faq|question/i]]) if (plan.some((s) => re.test(s.name)) && !sources.some((r) => re.test(r[0]))) bad(`Section sources: no row for ${word}.`);
  for (let i = 1; i < scenes.length; i++) if (scenes[i].device === scenes[i - 1].device) bad(`Scroll plan: "${scenes[i - 1].name}" and "${scenes[i].name}" are consecutive scenes with the same device (${scenes[i].device}).`);
  const total = plan.reduce((t, s) => t + (s.len || 0), 0), pinned = plan.reduce((t, s) => t + s.pin, 0);
  if (total > 12) console.warn("Review planned length of " + total.toFixed(1) + " screens. Check for idle travel.");
  if (total > 0 && pinned / total > 0.6) bad(`Scroll plan: ${pinned.toFixed(1)} of ${total.toFixed(1)} screens pinned (${Math.round((100 * pinned) / total)}%). Keep it to 60%.`);
}

// ---- rounds -----------------------------------------------------------------
if (stage === "ship") {
  for (const key of ["Reference result", "Length review"]) {
    if (empty(answer("Final comparison", key))) bad("Final comparison: missing " + key + ".");
  }
  const joins = rows(section("Final comparison"));
  for (const s of plan.slice(0,-1)) {
    const matches = joins.filter(row => row[0] === s.n);
    if (matches.length !== 1 || matches[0].length < 4 || matches[0].slice(1,4).some(empty))
      bad("Final comparison: review the desktop, phone and reduced transitions after " + s.name + ".");
  }
  const reviews = rows(section("Pin review"));
  for (const s of plan.filter(s => s.pin > 0)) {
    const matches = reviews.filter(row => row[0] === s.n);
    if (matches.length !== 1 || matches[0].length < 7 || matches[0].slice(1,7).some(empty))
      bad(`Pin review "${s.name}": record motion in both directions, 25%, 50%, 75%, phone and reduced motion for row ${s.n}.`);
  }
  const review = section("Design review"), fixes = rows(review).filter((r) => r.length >= 3 && !r.some(empty));
  const rep = ((review.match(/Report:\s*(.+)/) || [])[1] || "").match(/[^\s`()[\]]+\.(md|json|txt)/i);
  if (!rep || !find(rep[0])) bad("Design review: the saved Impeccable critique was not found.");
  if (!fixes.length) bad("Design review: no findings recorded with their fixes.");
  const rounds = rows(section("Rounds")).filter((r) => r.length >= 4 && !r.slice(1).some(empty));
  if (rounds.length < 2) bad(`Rounds: ${rounds.length} recorded; shoot, fix, and shoot again.`);
  const last = rounds[rounds.length - 1];
  const dir = last && find((last[1].match(/[^\s`()[\]]+/) || [""])[0]);
  if (last && !dir) bad(`Rounds: folder not found (${last[1]}).`);
  const accepted = [...md.matchAll(/^\s*(?:[-*]\s*)?Accepted:\s*(\w+)[^\n]*because\s+\S/gim)].map((m) => m[1].toLowerCase());
  if (dir) for (const view of ["desktop", "mobile", "reduced"]) {
    const rp = path.join(dir, view, "report.json");
    if (!fs.existsSync(rp)) { bad(`Rounds: ${view} walk is missing in the last round.`); continue; }
    const r = JSON.parse(fs.readFileSync(rp, "utf8")), flags = [];
    if (r.pageLengthVh > 12) console.warn("Review " + view + " length of " + r.pageLengthVh + " screens against the brief.");
    if (r.overflowFrames?.length) flags.push(["overflow", `frames ${r.overflowFrames.join(", ")}`]);
    if (r.pageErrors?.length) flags.push(["pageErrors", r.pageErrors[0]]);
    if (r.unreadable?.length) flags.push(["unreadable", `${r.unreadable.length} items, for example "${r.unreadable[0].text}" at y ${r.unreadable[0].y}`]);
    if (r.lateDraw?.length) flags.push(["lateDraw", `${r.lateDraw[0].section}: still drawing above mid-screen at ${r.lateDraw[0].stops} wheel stops`]);
    for (const s of r.scenes || []) {
      if (s.pinTravel?.deadPin) flags.push(["deadPin", `${s.label}: start ${s.pinTravel.deadStartPx}, end ${s.pinTravel.deadEndPx}, hold ${s.pinTravel.longestHoldPx} px`]);
    }
    for (const [name, detail] of flags) if (!accepted.includes(name.toLowerCase())) bad(`Last round, ${view}: ${name} (${detail}). Fix it, or add "Accepted: ${name} because ..." to the plan.`);
  }
}

if (problems.length) { console.log(`PLAN NOT READY (${stage}): ${problems.length} problem${problems.length > 1 ? "s" : ""}`); for (const p of problems) console.log("  - " + p); process.exit(1); }
console.log(`PLAN READY (${stage})`);
