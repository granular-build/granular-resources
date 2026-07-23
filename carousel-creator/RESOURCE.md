# Carousel Creator

A bundle that **starts a guided session** and produces a finished, on-brand Instagram
carousel - it reads your project's brain, pitches tailored ideas, styles a neutral
wireframe to your brand, and writes a carousel that's actually worth swiping. Its output
folder is the hand-off that **Publish with Publer** posts.

## Continuity - read your state FIRST (every run, BINDING)
This resource is **stateful**. Your setup and history live OUTSIDE this read-only bundle, in
**`granular-work/carousel-creator/`** (create it if it's absent):
- **`STATE.md`** - the brand sheet (type roles, accent / gradient, logo, handle, voice) and any
  standing preferences. Fill it ONCE; every later run **loads** it instead of re-asking.
- **`LOG.md`** - append one dated line per carousel produced (topic, slug, where it was saved).
- **`ASSETS.md`** - a running list of produced carousels with their output paths.

**Before anything else, read all three.** If `STATE.md` exists you are **CONTINUING**: load the
brand, skim `ASSETS.md` so you don't repeat past topics, and **do NOT re-run the brand interview**.
If they're absent you're starting fresh - create them as you go. **Never treat a rerun as a cold
start**, and never write your state into `granular-resources/carousel-creator/` (that's the
read-only template; an update replaces it).

## Where carousels are saved (NOT inside this bundle)
Each carousel lives in an **output folder the user owns** - default **`marketing/carousels/<slug>/`**
(offer it; let them pick another, e.g. a dated folder or one under their brain). That folder - 
referred to below as **`<carouselDir>`** - holds `Carousel.html`, `assets/`, `meta.json`,
`exports/`, and `publish/`. Record the chosen path in `granular-work/carousel-creator/ASSETS.md`.

## Before you start (one-time, up front)
- **Install the render engine now, not mid-build:** `cd tools && npm install && npx playwright install chromium`
  (~2 min). Doing it here avoids a surprise stall during the first render.
- **Keep the live page in the pane.** This is a visual job - after every render, show the
  actual `Carousel.html` in the preview pane. Never substitute agent-side screenshots for the
  user's own view. The template auto-scales to fit any pane width (see Step 1).
- **Write-scope note:** if you can't write into `<carouselDir>` directly, keep the working
  `Carousel.html` inside the writable subfolder (e.g. `publish/`) and render from there.

## On install: START A SESSION and PERFORM this flow
One step at a time; wait for the user between steps. This is a script you run, not a doc.

### 0. Orient - state first, then the brain
If `granular-work/carousel-creator/STATE.md` exists, the **brand is already decided** - load it
and SKIP the brand interview (Step 2). Then, whether or not state exists, read the project brain
(`brain/BRAIN.md` + notes) for WHO this is and fresh topic angles, and check `ASSETS.md` for what
you've already made so you don't repeat it. Use all of it to **proactively pitch 2–3 tailored
carousel ideas** ("You run a bakery - want '5 sourdough myths'?"). No brain and no state? Ask two
quick questions about what they do, then pitch.

### 0.5. Copy the template - never edit the master
Copy `template/Carousel.html` into `<carouselDir>/Carousel.html` and fill **that copy**.
The master stays neutral so it can become any brand. Fill the existing slots and classes
(`--accent`, `--grad`, the LOGO frames, `@[handle]`, the `[ … ]` copy) - **do not rewrite the
markup or invent fresh structure.** Duplicate/reorder the existing slide blocks as needed.

### 1. Show the blank canvas
Open `<carouselDir>/Carousel.html` in the preview. It's a neutral wireframe with **five slide
types** - Title, Title+Subtitle+Image, Content, Image, CTA. It **auto-fits the pane** (each
slide is wrapped in a `.stage` that scales it down on narrow widths; this is export-safe and
leaves the PNGs at full 1080×1350). Say it's blank on purpose; you'll style it together.

### 2. Brand & style - fill a brand sheet, don't guess
**If `STATE.md` already has the brand sheet, skip this step** - apply it and move on. Otherwise
pin down the brand before styling, then **save it to `granular-work/carousel-creator/STATE.md`**
so no future run has to ask again. If the brain has these, use them; otherwise ask, or pull from
the site (a `curl` of the homepage exposes palette, logo, handle, and font links). Aim to fill a
small **brand sheet** rather than eyeball a single colour:
- **Type roles** - which font is *display* (headlines), which is *body*, which is *accent/label*,
  with weights - not just a list of family names.
- **Accent vs. background** - find the accent from buttons / links / CTAs, **not** by which hex
  appears most (a frequency guess mislabels a busy background as the accent).
- **Gradient brands** - if the identity is a gradient, set the optional `--grad` slot to a
  `linear-gradient(...)` and apply the `.grad` class to hero numerals, accents, and the CTA.
  One solid `--accent` can't express it.
- **Deliberate departures are a choice, not a default** - if you're not matching the source
  exactly (e.g. "your site mixes a sans with two monos - match it, or go full-mono?"), surface
  it and let the user pick.
Then apply to the slots: `--accent` / `--grad` (colour), the LOGO frames (their logo),
`@[handle]`, fonts. Keep it tasteful and consistent across all slides.
- **Logos/icons keep `.brand-mark`.** When you swap a LOGO frame for an `<img>`/`<svg>`, leave
  the `brand-mark` class on it and set only its **height** (width stays `auto`). It's a
  fixed-aspect mark - a flex parent's default cross-axis stretch must **never** resize it. Any
  replaced element you place as a direct flex child needs the same opt-out; reserve
  fill-behaviour for `.imgframe` and text.

### 3. Compose the carousel - the anatomy of a great one
Pick a tailored idea, then build it with the slide palette. Carousels that earn saves and
swipes follow an arc:
- **Cover (Title):** a scroll-stopping hook - a bold promise or a sharp tension. This one
  slide decides whether anyone swipes. Make it the best line in the whole piece.
- **Body (Content / Title+Subtitle+Image):** ONE idea per slide; build the argument step by
  step. Reach for Title+Subtitle+Image when a visual proves the point.
- **Image beats:** use Image slides for proof - demos, before/afters, screenshots. **Get the
  images:** pull product/app shots from the site or the brain, or generate them; aim for 2–4.
  Don't ship text-only when proof was one `curl` away.
- **CTA (last slide):** one clear next step (follow, comment a keyword, try X). Never bury it.
Arc: **hook → tension/value → payoff → CTA.** 5–9 slides is the sweet spot.

**Checkpoint - render the cover first.** Before composing all 7 slides, export/preview the
**cover only**, get brand sign-off ("does this look like you?"), then build the rest. Cheap to
change one slide; expensive to redo seven.

### 4. Copy discipline (the canvas is a fixed 1080×1350)
The layouts auto-fit the image to the text, but the slide can't grow - so keep copy tight or
it clips:
- Titles ≤ ~2 lines. Subtitles / body ≤ ~2–3 lines. One point per slide.
- Punchy, plain language, in their voice. Cut every word that isn't earning its place.
- If a point needs more room, split it across two slides - never overflow one.
- **Fix the counters.** The `X / N` counter is hardcoded per slide. After you add, remove, or
  reorder slides, update **every** counter (e.g. all to `/ 07`). The exporter warns if copy
  clips, but it can't fix a stale counter.

### 5. Generate
- **Caption & hashtags:** fill `<carouselDir>/meta.json`. The caption holds the hook + value +
  CTA. Hashtags go in the `hashtags` array (the first comment carries them), **not** the
  caption. The first comment ships **3–6 hashtags** - propose that many, not 10; `postpack.mjs`
  keeps only the first 6.
- `node tools/export.mjs "<carouselDir>/Carousel.html"` → `exports/01-slide.png …` (1080×1350).
  Read its validation warnings - clipping, broken images, fallback fonts, and leftover
  `[ placeholder ]` slots are surfaced here; fix them before posting. (`--strict` fails on any.)
- `node tools/postpack.mjs "<carouselDir>"` → `publish/` (slides + caption + first-comment).
- Preview the result; get their approval before anything posts.

### 6. Hand off to publishing
The `publish/` folder is exactly what **Publish with Publer** takes. That's a **separate
bundle** - `publer.mjs` is not shipped here. If it's installed:
`node publer.mjs "<carouselDir>/publish" --when=now` (or an ISO 8601 time to schedule).
If it isn't, point the user to the "Publish with Publer" library item and hand them the
`publish/` folder, which any scheduler can use.

### 7. Record it (so the next run continues, not restarts)
After the carousel is produced, **update your state** in `granular-work/carousel-creator/`:
- Append a dated line to **`LOG.md`** - the topic, the slug, and where it was saved.
- Add the carousel to **`ASSETS.md`** with its output path.
- If the brand sheet changed at all, save the update to **`STATE.md`**.
- If the project has a brain, drop a one-line pointer note there too, so the map/board see it.
This is the contract that makes the next session pick up where this one left off.

## The five slide types
- **Title** - logo + headline + subtitle (the hook/cover).
- **Title + Subtitle + Image** - headline + supporting line + a visual (a header with proof).
- **Content** - section eyebrow + heading + body (one point).
- **Image** - a full visual + caption (proof / demo).
- **CTA** - closing line + the next step.
Duplicate / reorder freely (then fix the counters). The slide counter sits **bottom-right**
(clear of Instagram's own top-right "1/N" counter and its bottom-center dots).

## What makes a carousel "perfect"
- A hook so good the first slide alone is worth posting.
- One idea per slide; no slide wasted.
- Save-worthy or share-worthy - it teaches, proves, or makes them feel seen.
- On-brand and consistent: same accent, logo, and voice throughout.
- A single, unmistakable CTA.

## Setup notes
- The render engine install (`cd tools && npm install && npx playwright install chromium`) is
  one-time - do it up front (see "Before you start"), not at first render.
- The template ships **neutral on purpose** - all styling happens in the session, so it
  becomes the user's brand, never ours. It also **auto-scales in the preview** and stays
  export-safe (PNGs render at full 1080×1350 regardless of pane width).

Tags: marketing · design · template · social
