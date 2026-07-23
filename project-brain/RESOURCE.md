# Project Brain - binding contract

This resource is a TEMPLATE for a PROJECT's brain - about _this codebase/product_ (not the
person). It's anchored at the repo root as `brain/`, every agent and teammate reads it, and
its `roadmap.md` powers Granular's Kanban boards. Distinct from the Personal Brain (your
cross-everything "second brain"). These rules are BINDING.

## Setting up (detect FIRST - never clobber)

Before writing anything, check whether `<project>/brain/` already exists:

1. **No `brain/` yet** → copy `template/` from this resource to `<project>/brain/` (BRAIN.md +
   the starter notes + a board-format `roadmap.md`). Then run the ingestion below.
2. **`brain/` exists and has a `roadmap.md`** (already a project brain) → do NOT re-scaffold.
   Tell the user it's set up, and offer to fold in any new docs (the ingestion step).
3. **`brain/` exists WITHOUT a `roadmap.md`** (e.g. a Personal Brain is here) → do NOT
   overwrite anything. Offer to ADD the project pieces additively (a board-format `roadmap.md`
   and a Roadmap node), leaving every existing note untouched.

**Never overwrite an existing file** - copy only what's missing; extend, don't replace. Git is
the safety net.

## Ingest existing docs (the second door - propose, then apply)

After the scaffold, scan THIS repo for docs that belong in the brain - `README.md`,
`CLAUDE.md`/`AGENTS.md`, `docs/*.md`, `ARCHITECTURE.md`, `CONTRIBUTING.md`, root `*.md`. Find
anything roadmap / goal / decision / process-related. **Propose** how you'd fold each in (which
node, which roadmap column), then wait for the user's go. **Index over relocate:** never move or
delete the originals - link to and summarize them. Re-runnable; running twice never duplicates.

## The rules of the brain

1. **Markdown IS the brain.** One idea per note, plain `.md`, linked with `[[wikilinks]]`,
   Obsidian-clean, no databases.
2. **BRAIN.md is the front door.** Short routing index, not an essay - everything reachable in a
   hop or two. Read it first; follow links only as far as the task needs.
3. **The Roadmap is a board.** `brain/roadmap.md` is the hub: `##` headings = columns
   (Idea Bank / Backlog / In Progress / Done), one bullet per item, each item tagged
   `· priority: …` and `· area: …`, and committed items link to a detail note via `[[wikilink]]`.
   Keep it parseable - the Kanban board reads this file.
4. **File what you learn.** When something durable comes up (a goal, a decision, a process),
   file it in the right node and keep BRAIN.md's links pointing at it.
5. **Distillate, not archive.** Nodes hold what's true _now_, short; long dated history belongs
   in a Log, not the nodes.
