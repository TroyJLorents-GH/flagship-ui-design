# The feeling curve and the peak

Adapted from the emotion axis in [scroll-craft](https://github.com/nateherkai/scroll-craft) (MIT), rewritten for this skill.

The concept (SKILL.md §1) names one feeling for the whole product. A page is longer than one feeling: it is a sequence of states a person passes through with a hand on the wheel. Design that sequence before the sections exist. A section list written first is a list of things that happen, and a page of things happening is a page nobody can describe afterwards.

Use this file on expressive surfaces, after the concept statement and the structure ([page-structure.md](page-structure.md)), before the named motion list. Quiet surfaces skip it.

## 1. Write the curve first

One line per section: the emotion, then what on screen causes it. The effect or device name may appear only in the cause column, and second, because the feeling picks the effect, never the reverse.

Useful states (not a closed list): curiosity, recognition, unease, doubt, tension, awe, delight, relief, intimacy, confidence, resolve, calm.

```
1  Recognition   their own kitchen counter at 7am, shot at eye height
2  Fatigue       two containers and the mess, held still while copy names it
3  Delight       a wipe, and the frame is one cold can, condensation running
4  Trust         macro texture at a scale the eye cannot get in a shop
5  Appetite      flavours travelling sideways, each one landing whole
6  Resolve       everything stops: one can, one line, one place to buy it
```

```
1  Familiar dread  the alert channel at 3am, real markup, already scrolling
2  Doubt           the log fills and nothing in it explains anything
3  Clarity         one panel resolves the trace, the noise falls away
4  Control         the visitor moves a selection and the surface answers
5  Competence      real numbers arrive on telemetry they can check
6  Readiness       a live input with a cursor in it, not a button
```

**Two adjacent sections with the same feeling: one is filler.** Cut it or change what it does; this is cheapest before assets and code exist. Every emotion is defined by what precedes it: relief needs tension before it, awe needs quiet, intimacy needs scale.

## 2. One peak

People remember one peak and the ending; the middle compresses into a vague impression. So every build engineers **one** peak, written as the sentence a visitor would say to a friend ("the screen went black and then the whole ocean lit up under me"), not "the hero is impressive".

The peak usually is the longest scene in the scroll plan (SKILL.md §2) or contains the signature move. It gets, at the expense of other sections:

| It gets | Because |
|---|---|
| The asset budget | The best imagery or the only real footage goes here |
| Quiet before it | The section before it is calmer, so the change has something to be a change from |
| Room to see it | Give a changing sequence time to resolve or let a strong still fill the viewport in flow |

**Three peaks are none.** If a second section competes, demote it: shorter travel, less asset, plainer effect. On a page made entirely of fast cuts, the one held frame can be the peak; the peak is defined by contrast with its own page.

**The ending resolves.** The last screen stands still with content on it: the divider collapses, the world arrives somewhere, the type drops to its quietest setting, the surface hands over an input. A close that fades to an empty stage or just becomes the footer overwrites what the peak did.

## 3. The tell-someone sentence

Before building, complete: **"It's the site where ___."** The blank is something that happened to the visitor, phrased from their side. "It has a scrub video" is a device name and fails. "You drag the letters of the logo apart and they snap back perfectly" passes. If the sentence would also be true of a row in the build log, the page is not new yet. If the signature move and this sentence point at different moments, one of them is decoration.

## 4. Pacing is scroll distance

Scroll distance is the only clock the page has. Spend it deliberately:

| Pacing | Reads as | Built with |
|---|---|---|
| Short sections, hard cuts | Pulse, impatience | Sections under ~1.4 viewport-heights, no pin |
| A long pin | Held breath, attention | `end: "+=250–300%"`, one idea, overlapping cues |
| An empty viewport before a reveal | Silence before the drop | A ground-only stretch, no cue until the next section |
| A slow settle mid-pin | The shot landing | Copy peaks on the settle, not on the way in |

Compress the administrative parts (specs, FAQ, logistics) into ordinary flow sections. **Silence must be authored, not left over:** write any intended empty stretch into the brief so the scroll-walk report's dead-span flag can be told apart from a page that failed to animate.

## 5. The feel check (after verification)

Run after `scripts/scroll-walk.mjs` and the SKILL.md verification list, without rereading the brief first:

1. Scroll the whole page once at reading pace, without stopping to fix anything.
2. Write one word per section for what you felt. A section that produced nothing gets nothing; that is the finding.
3. Open the brief and diff the felt curve against the planned one.

**Where they disagree, the page is wrong, not the brief.** Then check: does the peak stand out on the contact sheet and stay visible long enough to understand? Is the section before it quieter? Does the last frame stand still with content on it? Two adjacent sections with the same felt word is filler caught late; cutting one is almost always right.

Report the planned curve, the felt curve, and what changed. A first pass reported as identical either got lucky or was not done cold.
