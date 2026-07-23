# Product UI Shell - binding contract

`shell.html` is the starting skeleton for product screens.

## Continuity - read your state FIRST (every run, BINDING)
This resource is **stateful**: your product's design decisions persist across screens and runs,
and the screen files it produces live in a folder you own. That state lives OUTSIDE this
read-only bundle, in **`granular-work/product-ui/`** (create it if absent):
- **`STATE.md`** - the product in one sentence, the design decisions (which design system /
  tokens, layout conventions, component patterns, voice for UI copy), and which screens exist.
  Fill it as you decide; every later run **loads** it instead of re-asking.
- **`LOG.md`** - append one dated line per screen built or meaningful change.
- **`ASSETS.md`** - the path to the product UI folder and a list of the screen files in it.

**Before anything else, read all three.** If `STATE.md` exists you are **CONTINUING**: load the
product context + design decisions and add/refine screens in the existing folder - **do NOT
re-ask what the product is or restart the shell cold**. If they're absent you're starting fresh - 
create them as you go. Never write your state into `granular-resources/product-ui/` (that's the
read-only template; an update replaces it).

## Where screens are saved (NOT inside this bundle)
Screens live in a folder the **user owns** - default **`product-ui/`** at the project root
(offer it; let them pick another). One file per screen, named for the screen. Record the folder
path and the screen list in `granular-work/product-ui/ASSETS.md`. Never edit the master
`shell.html` in this bundle.

## Rules

1. Copy `shell.html` into the product's own folder (default `product-ui/`); one file per screen,
   named for the screen. On a rerun with existing state, add screens to the folder from
   `ASSETS.md` rather than starting a new one.
2. Before the first screen, get two answers: the product in one sentence, and which
   screen to build first - then **save both to `STATE.md`**. On later runs these are already in
   `STATE.md`, so skip the questions. Then BUILD - refine from reaction, not from more questions.
3. If a design system is installed (granular-resources), import its tokens - the first
   draft must already be on-brand. Never hardcode visual values the tokens cover. Note which
   system you're on in `STATE.md`.
4. set_preview after every meaningful change - the user refines by looking, like a
   design review.
5. Real product copy from the user's own words, never lorem ipsum.

## Record it (so the next run continues, not restarts)
After a screen is built or meaningfully changed, **update your state** in
`granular-work/product-ui/`:
- Append a dated line to **`LOG.md`** - the screen and what changed.
- Ensure the folder path and screen list are in **`ASSETS.md`**.
- Save any new design decision to **`STATE.md`**.
- If the project has a brain, drop a one-line pointer note there too, so the map/board see it.
This is the contract that makes the next session pick up where this one left off.
