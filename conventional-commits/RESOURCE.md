# Conventional Commits

A skill. While this folder is present in the project's `granular-resources/`, it is a
**binding contract**: write every git commit you make in this project using the
Conventional Commits format. The point is a history that reads like a changelog - a
glance at `git log` should tell the story of the work.

## The format

```
<type>(<optional scope>): <summary>
```

- **summary** - one line, imperative mood ("add", not "added"), no trailing period,
  aim for ≤ 72 characters. Describe the change, not the file.
- **scope** - optional, the area touched, in parentheses: `feat(library): …`.
- Longer explanation, if it helps, goes in a blank-line-separated body below.

## Types (use the closest fit)

- `feat` - a new capability the user can see or use.
- `fix` - a bug fix.
- `docs` - documentation or notes only.
- `refactor` - code change that neither fixes a bug nor adds a feature.
- `style` - formatting/whitespace, no behaviour change.
- `test` - adding or fixing tests.
- `chore` - build, tooling, deps, housekeeping.
- `perf` - a performance improvement.

## Examples

- `feat(library): add Conventional Commits skill`
- `fix(board): stop roadmap re-reading on every keystroke`
- `docs(brain): record the resource CTA decision`
- `refactor(install): derive destination from content, not type`

## Rules

- One logical change per commit. If the summary needs an "and", consider two commits.
- This applies only to commits **you** make in this project; never rewrite the user's
  existing history.
- If the user explicitly asks for a different commit style, theirs wins - tell them this
  skill is on and offer to turn it off.
