# Launch Page template - how to use

`index.html` is a complete, self-contained landing page starter on Rad tokens.

## Continuity - read your state FIRST (every run, BINDING)
This resource is **stateful**: your brand and the page's content decisions persist, and the page
it produces lives in a folder you own. That state lives OUTSIDE this read-only bundle, in
**`granular-work/launch-page/`** (create it if absent):
- **`STATE.md`** - the brand (accent, fonts, logo, voice) and the content decisions (product
  name, one-line promise, the three feature blurbs, the single call-to-action). Fill it as you
  decide; every later run **loads** it instead of re-asking.
- **`LOG.md`** - append one dated line per meaningful change (copy pass, restyle, section edit).
- **`ASSETS.md`** - the path to the produced landing-page folder.

**Before anything else, read all three.** If `STATE.md` exists you are **CONTINUING**: load the
brand + copy and open the existing page to keep refining it - **do NOT copy a fresh starter or
re-ask the brand and promise**. If they're absent you're starting fresh - create them as you go.
Never write your state into `granular-resources/launch-page/` (that's the read-only template; an
update replaces it).

## Where the page is saved (NOT inside this bundle)
The landing page lives in a folder the **user owns** - default **`launch-page/`** at the project
root (offer it; let them pick another, e.g. the project root as `index.html`). Record the chosen
path in `granular-work/launch-page/ASSETS.md`. Never edit the master `index.html` in this bundle.

## The workflow
When the user asks for a landing page in this project:

1. COPY `index.html` into the user's output folder (default `launch-page/`) as the starting
   point. On a rerun with existing state, reopen the folder from `ASSETS.md` instead of copying
   again.
2. Replace the bracketed copy ([Product name], [One-line promise], etc.) with theirs - pulling
   from `STATE.md` if it's already there, otherwise deciding it with the user and **saving each
   decision to `STATE.md`** as you go.
3. Keep the structure: hero → social proof → three features → single call-to-action.
   One accent moment (the CTA). Both themes must work (data-theme on <html>).
4. It previews perfectly in Granular's preview pane - set it after creating it.

## Record it (so the next run continues, not restarts)
After a meaningful change, **update your state** in `granular-work/launch-page/`:
- Append a dated line to **`LOG.md`** - what changed.
- Ensure the page folder path is in **`ASSETS.md`**.
- Save any new brand or content decision to **`STATE.md`**.
- If the project has a brain, drop a one-line pointer note there too, so the map/board see it.
This is the contract that makes the next session pick up where this one left off.
