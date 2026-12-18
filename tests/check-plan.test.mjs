import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { after, test } from "node:test";
import { fileURLToPath } from "node:url";

const checker = fileURLToPath(new URL("../scripts/check-plan.mjs", import.meta.url));
const dir = fs.mkdtempSync(path.join(os.tmpdir(), "flagship-plan-"));
after(() => fs.rmSync(dir, { recursive: true, force: true }));

// The checker compares file contents. Visual quality is reviewed in the browser.
for (const name of ["a", "b", "c", "d", "e", "f"]) fs.writeFileSync(path.join(dir, name + ".png"), name);
for (const view of ["desktop", "mobile", "reduced"]) {
  fs.mkdirSync(path.join(dir, "round2", view), { recursive: true });
  fs.writeFileSync(path.join(dir, "round2", view, "report.json"), "{}");
}
fs.writeFileSync(path.join(dir, "critique.md"), "Increase label contrast.");

const pin = "| 2 | Instruments | 2 | 1 | chapters | dial -> scale | units | reading | matched stills, bench A1 and A2 |";
const flow = "| 2 | Instruments | 1 | 0 | none | | units | reading | — |";
const review = "| 2 | Wipes reverse cleanly | clean split | full scale | clean edge | all stops legible | both visible |";
const plan = `# Test plan
## Evidence
- Brand: etched steel
- Reference: station manual, offset title beside the dial
## Art direction
- Reference test: Dial
| Direction | Subject | Headline position | Composition | Desktop | Phone | Decision |
| Bench | workbench | center | Wide view | a.png | b.png | Chosen for context |
| Dial | gauge | lower left | Title beside dial | c.png | d.png | Scale obscured |
| Reading | gauge | center | Dial surrounds title | e.png | f.png | Too tight |
## Pictures
| Section | Medium | Subject | Source |
| Hero | render | workbench | model |
## Hero
| Field | Answer |
| Construction | Object on a ground |
| First scroll | bench -> detail |
| Components opened | unavailable |
| Static comp 1440 | a.png |
| Static comp 390 | b.png |
| Critique | raised contrast |
| Headline alignment | centered |
## Scroll plan
- Smoothing: Lenis
| # | Section | Length | Pinned | Device | Change | Stop | Handoff | Pin source |
| 1 | Hero | 1 | 0 | push in | bench -> detail | title | instrument | — |
${pin}
| 3 | Results | 1 | 0 | none | | readings | end | — |
## Pin review
| # | Playback | 25% | 50% | 75% | Phone | Reduced |
${review}
## Final comparison
- Reference result: dial is easier to read
- Length review: four screens
| After | Desktop | Phone | Reduced |
| 1 | clear | clear | clear |
| 2 | clear | clear | clear |
## Rounds
| Round | Folder | Issue | Fix |
| 1 | round1 | low contrast | darkened |
| 2 | round2 | clear | unchanged |
## Design review
- Report: critique.md
| Finding | Location | Fix |
| Contrast | legend | darkened |`;

function check(md, failure, stage = "ship") {
  fs.writeFileSync(path.join(dir, "PLAN.md"), md);
  const result = spawnSync(process.execPath, [checker, "PLAN.md", "--stage", stage], { cwd: dir, encoding: "utf8" });
  assert.equal(result.status, failure ? 1 : 0, result.stdout + result.stderr);
  if (failure) assert.match(result.stdout, failure);
}

test("one moving hero can carry an entirely unpinned page", () => {
  const unpinned = plan.replace(pin, flow).replace(/## Pin review[^]*?(?=## Final comparison)/, "");
  check(unpinned);
  check(unpinned.replace("0 | push in", "0 | none"), /hero is not a scene/i);
  const extra = [4, 5, 6].map(n => `| ${n} | Detail ${n} | 1 | 0 | none | | detail | next | — |`);
  check(unpinned.replace("## Final", extra.join("\n") + "\n## Final"), null, "build");
});

test("matched stills and clean split frames pass, but a pin needs a source and valid travel", () => {
  check(plan);
  check(plan.replace(pin, pin.replace(/matched stills[^|]+/, "— ")), /Pin source/);
  check(plan.replace("2 | 1 | chapters", "2 | 3 | chapters"), /invalid pinned length/);
  check(plan.replace("1 | chapters", "1 | none"), /invalid pinned length/);
});

test("review every pin at ship time, separately from section joins", () => {
  check(plan.replace(review, ""), null, "build");
  check(plan.replace(review, ""), /Pin review/);
  check(plan.replace("clean split", "[observation]"), /Pin review/);
  check(plan.replace("full scale", ""), /Pin review/);
  check(plan.replace("clean edge", ""), /Pin review/);
  check(plan.replace(review, review + "\n" + review), /Pin review/);
  check(plan.replace("0 | push in", "0.5 | push in").replace("instrument | —", "instrument | render"), /Pin review "Hero"/);
  check(plan.replace("| 2 | clear | clear | clear |", ""), /transitions after Instruments/);
});

test("crops, renamed files and a reference outside the three studies do not qualify", () => {
  check(plan.replace("gauge | center", "GAUGE | lower-left"), /repeats the subject/);
  check(plan.replace("Reference test: Dial", "Reference test: Absent"), /Reference test/);
  check(plan.replace("Reference test: Dial", ""), /Reference test/);
  fs.copyFileSync(path.join(dir, "a.png"), path.join(dir, "copy.png"));
  check(plan.replace("c.png", "copy.png"), /repeated still/);
  check(plan.replace("Static comp 390 | b.png", "Static comp 390 | d.png"), /chosen direction/);
});
