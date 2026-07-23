# Publish with Publer

A bundle. Set up Publer once, then publish **any folder of media + a caption** to **any
connected social network** - one command, from the terminal. While this folder is in the
project's `granular-resources/`, this is the binding playbook for publishing.

## Continuity - read your state FIRST (every run, BINDING)
This resource is **stateful**: the Publer connection and your posting preferences persist, and
every post you make should be logged. That state lives OUTSIDE this read-only bundle, in
**`granular-work/publish-with-publer/`** (create it if it's absent):
- **`STATE.md`** - the connection + defaults: that `PUBLER_API_KEY` is in the vault, which
  networks are connected, whether IG is Business/Creator + Facebook-linked, and your posting
  defaults (default network, default account when a network has several, and whether you tend to
  post now or schedule).
- **`LOG.md`** - append one dated line per post (what media folder, which network/account, now or
  scheduled, and the resulting live post link).
- **`ASSETS.md`** - a running list of published posts with their live URLs.

**Before anything else, read all three.** If `STATE.md` exists you are **CONTINUING**: the
account is already set up - load the defaults and **SKIP the one-time setup below**; go straight
to publishing. If they're absent you're setting up for the first time - create them as you go.
**Never re-run setup on a rerun**, and never write your state into
`granular-resources/publish-with-publer/` (that's the read-only template; an update replaces it).

## Where published posts are recorded (NOT inside this bundle)
This resource **posts** rather than writing files, so its produced work is the **live posts**
themselves. Record each one - the media folder used and the returned live URL - in
**`granular-work/publish-with-publer/ASSETS.md`** (and `LOG.md`). The media you post lives in
whatever folder the user hands you (e.g. a Carousel Creator `publish/` folder); never copy it
into this bundle.

## What it can do
- Photo, carousel (multi-image), or video/Reel.
- Any network connected in Publer: Instagram, TikTok, YouTube, LinkedIn, X, Facebook, etc.
- Publish now, or schedule for a future time.

## One-time setup (do this ONCE - skip it if STATE.md already has it)
**If `granular-work/publish-with-publer/STATE.md` already records the connection, skip this whole
section** - load the defaults and go publish. Otherwise walk the user through it, then **save the
result to `STATE.md`** so no future run has to repeat it:
1. The user needs a **Publer account on the Business plan** (the API is Business-gated).
2. Connect their social accounts in Publer. For Instagram auto-publish, the IG account
   must be **Business/Creator + linked to a Facebook Page**.
3. Generate a Publer API key (Publer → Settings → Access & Login → API Keys) and store it
   in the Granular **vault** under the name **`PUBLER_API_KEY`**. (Restart the terminal so
   the vault injects it.)
4. **Record the setup in `STATE.md`**: which networks are connected, the IG linkage status, and
   the user's posting defaults (default network/account, post-now vs. schedule). Never write the
   key itself into any file - it lives only in the vault.

No workspace or account IDs to configure - the tool discovers them from the key.

## Publish (the workflow)
When the user asks to publish/post something:
1. Identify the **media folder** - it must contain a `slides/` directory of ordered media
   (`01-*.png`, `02-*.mp4`, …) and a `caption.txt`. Optional `first-comment.txt` for hashtags.
2. Run:
   ```
   node publer.mjs "<mediaDir>" [--network=instagram] [--account=<name|id>] [--when=now|<ISO8601>]
   ```
   - `--network` defaults to `instagram`. `--account` only needed if several accounts share a network.
   - `--when=now` publishes immediately; pass an ISO 8601 timestamp (e.g. `2026-06-22T12:00:00+01:00`) to schedule.
   - Add `--dry-run` to preview discovery + the plan without posting.
3. The tool uploads the media, posts/schedules, polls the job, and prints the live post link.

## Record it (so the next run continues, not restarts)
After each successful post, **update your state** in `granular-work/publish-with-publer/`:
- Append a dated line to **`LOG.md`** - the media folder, network/account, now-or-scheduled, and
  the live post link.
- Add the post to **`ASSETS.md`** with its live URL.
- If posting defaults changed (a new default network/account, a scheduling habit), update
  **`STATE.md`**.
- If the project has a brain, drop a one-line pointer note there too, so the map/board see it.
This is the contract that makes the next session pick up where this one left off.

## Notes
- Dependency-free (pure Node 18+ - no install step).
- Hashtags go in `first-comment.txt` → posted as the first comment (keeps captions clean).
- Never commit or print the API key; it lives only in the vault/env.

Tags: marketing · social · automation · publishing
