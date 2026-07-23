# Personal Brain - binding contract

This resource is a TEMPLATE for the user's PERSONAL brain - a "second brain" about _them_
(across everything), distinct from the Project Brain (which is about one codebase and powers
the roadmap board). The working brain lives at the project root as `brain/` - never inside
granular-resources. These rules are BINDING.

## Setting up (first time)

1. Copy `template/` from this resource to `<project>/brain/` (BRAIN.md plus the starter
   notes). If `<project>/brain/` already exists, NEVER overwrite - read what's there and
   extend it instead.
2. Interview the user briefly (a few questions at a time, not a form): what they're
   building, what matters this quarter, how they like to work. Write their answers into
   the notes and keep BRAIN.md's links pointing at them.

## The rules of the brain

1. **Markdown IS the brain.** One idea per note, plain `.md`, linked with `[[wikilinks]]`
   (double brackets around the target note's name, without `.md`). No databases, no
   proprietary formats - the brain must open perfectly in Obsidian.
2. **BRAIN.md is the front door.** It stays short - a routing index, not an essay. Every
   note should be reachable from it within two hops.
3. **Read before you act.** At the start of substantive work in this project, read
   BRAIN.md first; follow links only as far as the task needs.
4. **File what you learn.** When the user shares something durable (a goal, a decision, a
   process, a person), offer to file it: create or update a note, link it from the right
   place, and say where you put it.
5. **Keep links healthy.** When you rename or move a note, update every [[link]] to it.
   No orphan notes: everything links from somewhere.
