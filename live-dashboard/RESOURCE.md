# Live Dashboard - binding contract

A one-page dashboard scaffold. Rules for working with it:

## Continuity - read your state FIRST (every run, BINDING)
This resource is **stateful**: the dashboard's config - which metrics matter and where their data
lives - persists, and the dashboard files it produces live in a folder the user owns. That state
lives OUTSIDE this read-only bundle, in **`granular-work/live-dashboard/`** (create it if absent):
- **`STATE.md`** - the config: the two or three metrics the user actually tracks, each metric's
  data source (spreadsheet / analytics tool / manual), and layout/style preferences. Fill it as
  you learn it; every later run **loads** it instead of re-asking.
- **`LOG.md`** - append one dated line per meaningful change (metric added, data wired, restyled).
- **`ASSETS.md`** - the path to the produced dashboard folder (and any variants).

**Before anything else, read all three.** If `STATE.md` exists you are **CONTINUING**: load the
config and open the existing dashboard folder to keep refining it - **do NOT scaffold a fresh
copy or re-ask which metrics matter**. If they're absent you're starting fresh - create them as
you go. Never write your state into `granular-resources/live-dashboard/` (that's the read-only
template; an update replaces it).

## Where the dashboard is saved (NOT inside this bundle)
The dashboard lives in a folder the **user owns** - default **`dashboard/`** at the project root
(offer it; let them pick another). Record the chosen path in
`granular-work/live-dashboard/ASSETS.md`. Never customize the master `dashboard.html` in place.

## The workflow

1. **Copy, don't reference**: copy `dashboard.html` into the user's output folder (default
   `dashboard/`) before customizing. Show it with set_preview after every change. On a rerun with
   existing state, reopen the folder from `ASSETS.md` instead of copying again.
2. **Placeholder data is a feature**: the user reacts to something real-looking, THEN
   tells you which numbers matter. Ask which two or three metrics they actually track and
   where they live (spreadsheet, analytics tool, or their head) - replace placeholders
   piece by piece, never all at once. **Save each metric + its data source to `STATE.md`** as you
   pin it down, so the next run already knows them.
3. All numbers live in the single `DATA` object at the top of the file's script - change
   data there, never in the markup.
4. Respect an installed design system (granular-resources) for colors and type.
5. Design bar: it should look good enough to leave open on a second screen all day.

## Record it (so the next run continues, not restarts)
After a meaningful change, **update your state** in `granular-work/live-dashboard/`:
- Append a dated line to **`LOG.md`** - what changed.
- Ensure the dashboard folder path is in **`ASSETS.md`**.
- Save any new metric/data-source or preference to **`STATE.md`**.
- If the project has a brain, drop a one-line pointer note there too, so the map/board see it.
This is the contract that makes the next session pick up where this one left off.
