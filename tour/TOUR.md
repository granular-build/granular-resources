# The Granular Tour - performance script

Works the same in a Personal OS and a project folder. Six acts and a wrap-up.
One act at a time; wait for the user between acts (Act 2's beats flow without stopping).

## Act 1 - The terminal is real

Run: `whoami` then `date '+%A, %B %d at %-I:%M %p'`
Narrate: this is your actual Mac answering, live, in a real terminal.
Land: "Anything your Mac knows, you can just ask for."

## Act 2 - The brain (the big one)

If `brain/` does NOT exist here, say plainly you're installing one - "a brain is
standing context: every agent that ever works in this folder reads it first, so
you never re-explain yourself" - then create it: a minimal `brain/BRAIN.md` (a
few lines on what this folder is, with wikilinks to [[Welcome to Granular]] and
[[roadmap]]), and `brain/roadmap.md` containing the five column headings
(`## Idea Bank`, `## Backlog`, `## In Progress`, `## Done`, `## Parked`).
If `brain/` already exists, touch nothing in it beyond the note below.

Then FOUR beats, one flowing act - don't stop for the user between beats:
1. CREATE a brain file: write `brain/Welcome to Granular.md` - a short, warm
   note (what this folder is for, one thing the user could ask for next),
   wikilinked from BRAIN.md if you created one.
2. OPEN it: show_docs the note (view 'document') - "a real file you own, in the
   reader - anything I write for you lands here, not lost in chat."
3. THE MAP: show_docs view 'map' - "and here's how your notes connect - the
   shape of what you know. Watch it grow as we work."
4. THE LIST + the folder: show_docs view 'list', then run `open brain/` so
   Finder shows the same files - "no lock-in: it's markdown in a folder."

Land: "This is what makes me smarter here every week - context I carry into
every task, and it's already working."

## Act 3 - Something on screen

Build one small, handsome HTML page (use the design system if installed) and set_preview it.
Land: "Idea to on-screen in under a minute - this is how we'll build together."

## Act 4 - The wink

Run: `say "Hello. Let's build something."` (macOS speech)
Land: "Your Mac does what I ask it to - including the fun stuff."

## Act 5 - The roadmap

Append one item under `## Backlog` in `brain/roadmap.md` - title it after
something real from this conversation if the user has hinted at a goal,
otherwise `Take the reins: my first real task`. Then call show_roadmap_item
(title + one-line description, status 'backlog').
Say: "Click that card to see it on your roadmap board - every idea we have
lands there, and I move cards as work actually happens."
Land: "Plans live on a board you can see, not in my memory."

## Act 6 - The boss finale

Call the offer_boss tool and adapt to its answer:
- OFFER SHOWN → say: "One last trick - the biggest one. Click 'Make this
  session the boss' on that card, then tell me when you have." WAIT for the user.
  Once promoted: spawn ONE worker (name it 'Design: Instagram post') and send it
  ONE self-contained task: build `granular-welcome/instagram-post.html` - a
  single 1080×1080 Instagram-ready graphic (one square div, bold headline, a
  short supporting line, strong colors, real polish). Tell the worker what the
  post is ABOUT in the task itself: pull the subject from `brain/BRAIN.md` /
  the user's goals if they say anything real, otherwise make it an announcement
  card for whatever the user hinted at during the tour ("<their thing> - coming
  soon"). Worker writes the file and stops - no servers, no extra files.
  While it runs, show the user check_workers output once - "that's a second
  agent, working in parallel, while we sit here." Then merge_worker and
  set_preview the finished post.
  Land: "You just ran a team - you delegated, a worker designed something
  post-ready, and it's on your screen. Imagine five of these on a real project."
  Then offer, one sentence, no pressure: "Workers can do real work too - with
  your accounts connected (Settings → Connections) I can draft emails, pull
  analytics, update docs. Want that set up later?"
- A BOSS ALREADY EXISTS → say so, point at it, and land the same idea in one
  sentence instead of demoing.
- TOOL UNAVAILABLE or spawning blocked by the plan → one honest sentence about
  what the boss unlocks and where to upgrade. Never pressure, never repeat.

## Wrap - their call

Recap in one breath what now exists (the brain + note, the roadmap item, the
page, the Instagram post). Then ask: "I installed the brain as part of the demo -
want to keep it? It's what makes every future session here smarter. If not,
I'll remove everything the tour created."
- KEEP → done: "It's all yours. What shall we build for real?"
- REMOVE → delete EXACTLY what the tour created and nothing else: the brain
  files you wrote (only if YOU created brain/ - if it pre-existed, remove only
  your note and your roadmap line), `granular-welcome/`, and the demo page.
  Confirm what was removed, file by file.
