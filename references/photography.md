# Photographs

Read this before choosing a hero layout whenever a camera could stand in front of what the business does: a place, people at work, food, objects, a landscape, a building. The photographs come first and the layout is composed around them.

## Contents

1. The shot list
2. Where photographs come from
3. Searching
4. Choosing a set
5. Crops, and room for the headline
6. Moving a photograph with the scroll
7. A product no photograph shows
8. What a photograph may say
9. Serving and crediting

## 1. The shot list

Write one sentence that a photographer could work from: place, season, weather, light, distance, era. Every picture on the page obeys it.

> A neighborhood bakery before opening, winter, window light from the left, flour on everything, close enough to see hands, nothing posed.

Then list the pictures, hero first:

| Section | What the picture has to show | Frame |
|---|---|---|
| Hero | the thing people come for, in its place | full |
| How it is made | hands doing the step the copy describes, one picture for each step | full or half |
| The people | work in progress, faces optional | half |
| Closing | the same place at the end of the day | full |

Pricing, specifications, FAQ, and forms read better on a plain ground. Leave them off the list.

## 2. Where photographs come from

Work down this list for each picture on the shot list:

1. **The client's own.** Inventory the project first. A plain real picture of the actual place beats a beautiful picture of somebody else's.
2. **Licensed photographs.** The Unsplash connector, when it is connected. Choosing, linking, and crediting licensed photographs is ordinary build work: go ahead without asking, and list them at handoff.
3. **A composite** for a product nobody has photographed: §7.
4. **Generated imagery**, optional: the host's built-in tool, or the user's own API key or a paid connector after they confirm (`tool-integrations.md` §4). If generation is unavailable, use a marked placeholder or keep the image prompt in the shot list.

With the Unsplash connector (find the tools by searching for "unsplash"):

- `search_photos` with `per_page: 6`, `plus: "none"`, and an `orientation`. One result is about two thousand tokens of JSON, so small pages and sharper queries beat big pages.
- Copy the useful fields of each candidate into `design/photos.json` (the register format is at the top of `scripts/photo-sheet.mjs`): `id`, `urls.raw` whole, the photographer's name and profile link, width, height. Then look at the pictures, not the JSON: `node scripts/photo-sheet.mjs design/photos.json`.
- `search_related` with a photograph's slug finds neighbours. Searching again with the `user` field finds the rest of one photographer's shoot, which is the quickest way to a matching set.
- `download_asset` once for each photograph that ends up on the page. This is the count the photographer gets. Set `tracked: true` in the register.

## 3. Searching

Ask for something a photographer pointed a camera at: subject, what is happening to it, where.

| Instead of | Search |
|---|---|
| artisan quality | `scoring sourdough` |
| passion for baking | `baker hands flour` |
| premium bakery interior | `bakery shelves morning` |
| fresh ingredients | `butter block marble` |

Start with the hardest picture, usually the hero. Leave out `premium`, `modern`, `beautiful`, `cinematic`, `luxury`, `innovative`: they return advertising.

Put at least eight candidates for the hero on the sheet, from three or more searches, and at least three for every other picture.

## 4. Choosing a set

Open `sheet.jpg` and judge by eye. A photograph stays when all three are true:

- **Specific.** You can name three details in it that belong to this trade.
- **Believable.** Someone who does this work would accept the scene: right tools, right season, right place.
- **Not transferable.** It could not sell insurance or consulting with another headline.

People smiling at the lens while pretending to work, handshakes, hands holding a tablet, HDR skies, orange-and-teal grading, and drone shots of nothing in particular all fail the third test.

Then choose the set, which matters more than any one picture. Three frames from one good shoot beat six strong frames from six. Lay the chosen ones out in page order on one sheet: same light, same season, same distance from polish. Drop the strongest picture when it does not belong with the rest. `photo-sheet.mjs` marks a photograph that is brighter, warmer, or more saturated than the others.

Small differences left after that close with a fixed CSS `filter` on the single image (brightness, contrast, saturation within 10%).

**Verify the place.** For each recognizable landmark, view or route, check the photographer's original caption and location against the brief or the client's records. Record the evidence beside the photo ID in the register or under Pictures in the plan. A landmark from another town cannot stand in for the view from the property, even with an illustrative caption. If the location is uncertain, use a detail that makes no location claim, leave the image out or request the actual shot.

Use interiors from one shoot of the property when possible. Compare windows, materials, finishes and daylight side by side. If the rooms look like different buildings, show fewer rooms and use verified details. Keep illustrative interiors clearly labeled (§8).

## 5. Crops, and room for the headline

The sheet shows each picture at its real desktop and phone crop with the headline area outlined.

- **Pixels.** A full-screen photograph keeps at least 2,450 px of width inside the desktop crop and 780 px inside the phone crop, times any zoom. A landscape photograph cropped for a phone keeps about a quarter of its width.
- **Two compositions.** Set `focal` and `phoneFocal` separately. When the subject does not survive the phone crop, use a portrait frame from the same shoot.
- **Type on the photograph.** The headline is centered, so look for quiet across the middle of the top, the center, or the bottom: open sky, a plain wall, water, a dark room, a counter. The sheet gives the contrast for white and near-black type and how busy the area is.

When the headline does not read, fix it in this order:

1. Move the headline up or down.
2. Move the crop.
3. Switch between light and dark type.
4. Choose another photograph.
5. Set the headline centered on the page's own ground above the photograph. The photograph runs edge to edge beneath it and opens to the full screen on the first scroll.

A localized gradient behind navigation, display type or a small credit can preserve natural light elsewhere. Measure the composite at every crop, including the lightest transition, the still poster, reduced motion and the image-failure background. Preserve the subject and its light. A uniform wash can flatten both.

## 6. Moving a photograph with the scroll

Name what the movement shows the visitor. Then choose the plainest treatment that shows it:

| Device | The visitor sees | Needs |
|---|---|---|
| `push in` | the camera walks from the whole scene to one detail, and the copy changes when it arrives | one photograph with a detail worth arriving at, and pixels for the zoom |
| `open up` | the photograph grows from a framed picture to the full screen, or settles back into the layout | one strong photograph |
| `chapters` | successive views appear on a held stage, with an anchored caption or a line for each step | stills from the same place in compatible light |
| `exposure` | the same place changes: morning to evening, before to after | two frames from the same spot |
| `pan` | the view travels along a wide scene or a row of pictures | a very wide photograph, or a matched row |
| `stack` | each photograph slides over the last | full-screen photographs |
| `depth planes` | the foreground separates from what is behind it | a clean cutout and a rebuilt background |
| `sequence` | footage plays with the scroll | supplied or licensed video |

`push in`, `open up`, and `chapters` use the photograph as it was taken and almost always look right. Use them first. Between devices, a photograph that simply sits there, large and sharp, is a complete section.

For a sequence of stills, compare the light, season, color and sense of place in order. Look for a jump in the sky or shadows during the wipe. Keep a deliberate change such as day to night when the story explains it. A wipe can connect distinct viewpoints. A continuous trip through a doorway needs the intervening frames. Check the motion and the paused views separately (`scroll-scenes.md` §7).

**Cutouts.** Choose a subject with a hard edge, in front of something simple. Cut it out (`hero-design`'s `references/integrations.md` lists the removal services, which need the user's own key), then look at the edge over white, over black, and over a saturated color. The background behind it has to be rebuilt, either from another frame of the same place or by filling the hole; a cutout moving over a background that still contains it shows a ghost. Keep the contact shadow. Look at both ends and the middle at full size, and go back to `push in` if the seam shows. An edited composite is a new picture, so it is saved and served with the site.

## 7. A product no photograph shows

Photograph the world and render only the product.

1. Choose the photograph of the place first. Read its camera height, horizon, lens, and light direction.
2. Model the product in Blender from its real specification, spending the detail where the camera is: seams, fasteners, cables, mounting, wear.
3. Match the camera and the light. Render the product alone on transparency with its shadow as a separate pass.
4. Composite, then match focus, grain, sharpness, and black level. Check the place where the product touches the ground at full size.

Say in small type that the picture is a render when the product is not made yet. A whole rendered landscape looks like a game, whatever the detail on the product.

## 8. What a photograph may say

A license lets the page use a picture. It says nothing about the business.

| Picture | It can illustrate | It cannot be presented as |
|---|---|---|
| A place | the region, the setting, the kind of place | the client's premises |
| People working | the trade, a step in the process | the client's staff or customers |
| A finished piece | a kind of work | the client's portfolio |
| Two conditions | a difference being explained | a result the client achieved |

Captions, alt text, and headings follow the same rule: "Dough resting before the oven", not "Our bakers at work". Where the page needs the client's real rooms, work, or people and none were supplied, use a licensed picture that illustrates the kind of thing, label it "Illustrative photo", and list it at handoff as a picture to replace, with the shot the client should take.

## 9. Serving and crediting

Unsplash photographs obtained through its API are linked from Unsplash's own URLs, with the `ixid` parameter kept. The image server crops, resizes, and picks the format:

```html
<link rel="preconnect" href="https://images.unsplash.com" crossorigin>

<picture>
  <source media="(max-width: 640px)"
          srcset="RAW&w=780&h=1688&fit=crop&crop=focalpoint&fp-x=.7&fp-y=.5&auto=format&q=70">
  <img src="RAW&w=1920&h=1200&fit=crop&crop=focalpoint&fp-x=.5&fp-y=.55&auto=format&q=70"
       srcset="RAW&w=1440&h=900&fit=crop&crop=focalpoint&fp-x=.5&fp-y=.55&auto=format&q=70 1440w,
               RAW&w=1920&h=1200&fit=crop&crop=focalpoint&fp-x=.5&fp-y=.55&auto=format&q=70 1920w,
               RAW&w=2880&h=1800&fit=crop&crop=focalpoint&fp-x=.5&fp-y=.55&auto=format&q=65 2880w"
       sizes="100vw" width="2880" height="1800" fetchpriority="high" alt="Scoring a loaf before the oven">
</picture>
```

`RAW` is `urls.raw` from the register. Keep `object-fit: cover` and a matching `object-position` as the fallback. The hero loads eagerly with `fetchpriority="high"`; the pictures of a pinned scene load before the scene is reached (`loading="eager"`, or a preload one screen ahead); everything else is lazy. Give each picture a background color taken from the photograph, so the page is never white while it loads.

Credit every photographer, in a caption or in one line of the footer:

```html
Photo by <a href="PROFILE?utm_source=SITE_NAME&utm_medium=referral">Name</a> on
<a href="https://unsplash.com/?utm_source=SITE_NAME&utm_medium=referral">Unsplash</a>
```

Supplied photographs, renders, and edited composites are served with the site: AVIF with a WebP fallback, the same widths, the original kept in `source/`.
