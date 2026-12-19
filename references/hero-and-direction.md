# Hero, direction contract, and typography

**The `hero-design` skill (`~/.claude/skills/hero-design/`) owns hero sections.** When it is installed, invoke it for a hero-only request and for the hero portion of a full-page build (`SKILL.md` §3 lists what to hand it), and do not run the method below beside it. Sections 1–4 and 7–8 of this file are the fallback hero method for when `hero-design` is not installed. Sections 2a, 3, 5 and 6 (what reads as slop, the direction contract fields, typography selection, coherence) apply to every flagship build either way, and they carry three standing rules `hero-design` does not: photographs are chosen before the layout (`photography.md`), the hero headline is centered unless the user asks otherwise, and a drawn or rendered scene never stands in for a real place. On a full-page build the hero evidence goes in `design/PLAN.md` (`assets/page-plan.md`), whichever method runs. For live tool routing (21st saved lists, Mobbin, Refero, Impeccable, image generation, Superdesign) read `hero-design`'s `references/integrations.md`.

## 1. Establish the real brief

Before any design decision, inspect what already exists: the route, adjacent sections, screenshots, real copy and assets, project instructions, framework, tokens, and any PRODUCT.md, DESIGN.md, or `.21st` context. Determine the audience, primary action, product evidence, and whether the request is a new design, a refinement, or an evaluation.

Ask only for information that changes the work. A hero-only request does not authorize a whole-site redesign; preserve working navigation, content, analytics, and interactions outside scope.

## 2. Research must lead to decisions

Use the resources in one pass, against one brief:

- **21st (required for any hero; use the CLI, the MCP drops often)**. Run these in order, every hero build:
  1. `21st lists`: find the relevant lists. Troy's hero list is **Hero**, `e08fdee3-d64a-4cf7-a607-76518586a478` (44 items in December 2026; re-run `21st lists` if the ID fails).
  2. `21st list e08fdee3-d64a-4cf7-a607-76518586a478`: read the whole list, pick the three to five items closest to the brief by name, then `21st get <id>` each and read the code and demo. Related lists when the concept needs them: Scroll Effect, background, BG-Patterns, Text, Images.
  3. `21st bookmarks --type component`: loose hearts that never made it into a list.
  4. `21st search "hero section" --type component --limit 10`, then a narrower search for this brief's actual construction (for example `"full-bleed photo hero"`, `"editorial serif hero"`, `"scroll video hero"`).
  Search and list output are names only. Never cite an item you have not opened with `21st get`.
- **Mobbin** website sections for comparable compositions; screens for UI details; flows only when a journey matters.
- **Refero** for visual language: one dominant direction, secondary sources with narrow jobs.
- **Impeccable** for the build or critique playbook and its craft floor.
- **Unsplash** for the photographs (`photography.md` §2–4), before any layout.
- **Image generation / Superdesign** only for a picture no photograph can supply (see `tool-integrations.md` §4: built-in tool first, API key or paid tools only after the user confirms).

Inspect previews and real source or demos; metadata alone is not visual inspection. Stop once composition, type, media, and interactions have usable evidence. Report a short source list: link or ID, and the exact trait each one contributes. If a service is unavailable, name it once and continue; never imply it was used.

## 2a. Hero anatomy: what reads as slop, and what Troy's references do

**The slop hero.** If the first viewport matches three or more of these, it is the generic AI landing page and fails, however polished:

- A pill or badge eyebrow with a slogan and a chevron ("INNOVATE WITHOUT LIMITS >").
- A headline filled with a gradient or a fade to transparent, set in a heavy sans at weight 600–800 with default tracking.
- Copy that fits any company ("Build smarter tools for modern teams", "Streamline your workflow", "Security, speed, and simplicity, all in one platform").
- A glowing planet horizon, light beam, aurora, orb, or faint grid as the only image, unrelated to the product (the lab's §12 noise shader used as-is is this too).
- One glassy or outlined button as the only action.
- Dark background with no photography, product, or data in it.

**What the reference heroes do instead** (Troy's examples: `automateflows-previews.vercel.app/devops-showcase/`, `/complete-pool-care/option-1/`, `/complete-pool-care/option-2/`):

| Trait | DEVOPS Residences | Complete Pool Care 1 | Complete Pool Care 2 |
|---|---|---|---|
| Image | Full-bleed photo of the actual product (a house at dusk) | Full-bleed photo of the service (a desert-backdrop pool) | Rounded photo of the service in progress (tech skimming a pool), right half |
| Display type | Newsreader, 118px, weight 350, tracking −3.5%, line height 0.92 | Manrope, 117px, weight 500, tracking −7.5%, line height 0.96, last line in an italic serif | Manrope, 79px, weight 500, tracking −7.4%, line height 0.94 |
| Copy | Specific: "a small number of private residences each year, on sites chosen for how they feel at first light" | Specific: "since 1988", the five towns served | Same, in a calmer light layout |
| Second column | Supporting copy and "scroll to explore", bottom right | Town list and an italic tagline, right edge | The photo |
| Actions | One text link in the nav ("Arrange a viewing") | One solid button and one underlined text link | One solid button and one underlined text link |
| Chrome | Sparse caps nav, centered wordmark | Floating white nav bar, phone number as the main nav button | Same |

The rules these share:

1. **The final headline is centered by default.** Explore other positions in the studies. Keep the requested alignment in the chosen design.
2. **The image is the product or the service, a real photograph, specific to the place.** Never an abstract glow, a drawn scene, or a rendered landscape standing in for it. Choose it before composing (`photography.md`).
3. **Display type is big, light to medium weight, and tightly set.** Size 80–120px on desktop, weight 350–500, tracking −3% to −8%, line height 0.9–0.96. Hierarchy comes from size and one style change (an italic serif word, a lighter line), not from bold or gradients.
4. **The copy states facts only this business could say**: a year, places served, a quantity, a material.
5. **One primary action plus one quiet text link.** No badge-pill eyebrow; at most a small caps label with a dot.

Use the reference to test a specific decision. Keep the client's identity, facts and action.

## 3. The direction contract

For an expressive full page, make three **static compositions** using the same facts and action before writing motion. Save paired desktop and phone renders in `design/directions/`. Each direction must change the subject or the headline position relative to the other two. Three crops of the same subject under the same centered headline count as one. For a tool, the subject could be its editor, a result or the people using it. For type alone, vary the headline's anchor within the composition.

If the user names a reference, test its defining move in one pair. For example, if a path leads to a building while type sits low on the left, test that relationship with the actual subject. For a motion reference, compose the first view around what the movement will reveal and retest in playback. If no reference was supplied, choose a relevant example and state why. Under Reference test, name the direction that tries the move. Describe the move in its composition entry.

Compare the renders side by side at each width. Check what the visitor can identify, where the eye lands, the route to the action and the rhythm through the next two sections. The checker compares labels and file hashes. Only the rendered views show whether the ideas really differ. Keep the user's approved direction when one exists.

Define a recognizable wordmark or existing logo treatment, a type detail, a color relationship and a consistent light or material quality. Express that identity again inside the page. Compare the chosen stills, then the completed page, against the same references at matching widths. Record any remaining gap. A direction contract describes visible choices.

| Field | Content |
|---|---|
| Story and action | What the product does, for whom, and the one primary action |
| Composition | The hero construction (SKILL.md §3) and the specific reason this picture asks for it |
| References | Links or IDs, and the traits taken from each |
| Typography roles | Display, text, and data/label faces; weights and axes used; scale; why these faces fit (§5 below) |
| Palette roles | Background steps, text levels, one accent and where it is allowed |
| Spacing rhythm | Section padding, the grid, where density changes |
| Headline alignment | Centered (the default), or left-aligned / edge-anchored with the user's request quoted |
| Image / scene treatment | What the visual represents and its source: the client's photograph, a licensed photograph (id and photographer), an actual product capture, a working interface, a product render composited into a real photograph, or an authored figure drawn from the product's own data. Never a drawn or rendered scene in place of a real one. Then the desktop and phone crops with their focal points, and where the headline sits |
| Desktop and mobile | The desktop composition and the mobile recomposition (crop, reading order, what stays in the first `100dvh`) |
| Motion purpose | What motion clarifies; not a list of effects |
| Avoid | The specific defaults this page must not fall into |

Mark whether the direction was chosen internally or approved by the user.

## 4. Static first, then motion

Establish the static desktop view and the mobile recomposition before animating. Hierarchy, crop, and type must work with motion off; motion is added only after that, and the reduced-motion path must reveal the complete content. A written concept or a generated screenshot is never presented as an implemented interface.

## 5. Typography selection

Fonts carry most of the first impression, and models reach for the same few pairings. Choose faces for this brand, not for "premium".

**Roles.** Assign a face per role: display (headlines, hero, big numbers), text (body, UI), and, when the page shows data, a data/label face (tabular figures, chart labels, readouts, eyebrows). Two families can cover three roles if one has the range; one family covering everything needs real axis range (width, weight, optical size), not just 400 and 700.

**Saturated defaults: do not pick these without a reason the brief states.**

- Instrument Serif + Inter (the stock AI landing-page pairing)
- Inter, Geist, or DM Sans alone at default weights
- Playfair Display or Fraunces headings over Inter body
- Space Grotesk as the "techy" display face
- Geist + Geist Mono as an automatic dev-tool pair

These are not bad fonts; they are the ones a reader has already seen on a hundred generated pages, so they read as template.

**Selection procedure.**

1. Take the feeling the photographs give and the domain. Write what the type has to say: measured and instrumental, warm and editorial, blunt and industrial, and so on.
2. Shortlist three to five candidates from Google Fonts, Fontshare, or the project's licensed set (Adobe Fonts tools can recommend and preview when connected). Prefer variable fonts.
3. Check each: weights or axes available (a display face with one weight can only make hierarchy through size and italic), tabular and lining figures if numbers appear, glyph coverage for the copy's languages, and license for web use.
4. Preview the real headline, a real paragraph, and a real number at their real sizes. Reject faces that only look good in a specimen.
5. Record the choice and reason in the direction contract. Self-host or load with exact families and axes, `font-display: swap` plus metric-matched fallbacks, and preload the display face if it is the LCP text.

**Craft.** `clamp()` scale with clear steps; negative tracking only at display sizes; `text-wrap: balance` on headings and `pretty` on paragraphs; measure 60–75 characters for body; `tabular-nums` on anything live; small caps or tracked uppercase only from a face that has the weights for it.

## 6. Coherence

Every section uses the same font roles, color roles, spacing rhythm, image treatment, and motion grammar; layout and pacing can vary. Adapt retrieved components to the page's tokens rather than pasting demo styling. Keep headings, navigation, buttons, and essential labels as live accessible UI; never bake copy into images. Carousels, marquees, glass, gradients, and 3D appear only with a role. Generated media never fabricates proof (customers, premises, staff, testimonials, capabilities).

## 7. Before/after on an existing page

When redesigning or testing on a page that already exists:

1. Render the real route at 1440 × 900 and 390 × 844 and keep those captures as the before state. Read the source, motion, fonts, assets, tokens, and primary action.
2. Identify the largest gap between the current page and a product-specific direction. Write the contract and the exact elements in scope.
3. Implement the strongest coherent revision in the real page. Do not rebuild working adjacent sections to show off.
4. Add motion after the static composition works on both viewports.
5. Render the same views after, compare against the contract, exercise the primary action and new motion, and report the comparison.

## 8. Review cadence

One batched inspection of desktop and mobile together, one batch of fixes, at most one confirmation pass unless a functional failure appears. Do not claim visual QA from a build result. Hand off with: direction achieved, actual sources and reused components, files changed, checks run, remaining limitations.
