# Agent instructions

## Required context at the start of a task

Before planning or editing, read:

1. `BRIEFING.md` for the company and business context.
2. `memory-bank/projectbrief.md`, `memory-bank/techContext.md`, and `memory-bank/progress.md` for project goals, technical context, and current status.
3. `.agents/rules/development-rules.md` for repository-wide development requirements.
4. The root `README.md` and the README files for the areas the task may affect.

Also read any more specific `AGENTS.md` files that apply to the target paths. If a required document is missing or inaccessible, report it and do not invent its contents.

## Mandatory sequence before every commit

Complete these steps in order before creating each commit:

1. Inspect `git status` and the staged and unstaged diffs; identify all added, modified, deleted, and untracked files.
2. Re-read the applicable instructions, project context, rules, and area README files.
3. Compare every changed file with the task's explicitly authorized scope and check protected-file restrictions.
4. Run the smallest applicable checks that are available and record their actual results. Do not invent test results or install dependencies to make a check pass.
5. Review the final diff for scope, documentation, and consistency; resolve or report outstanding issues.
6. Confirm that the user or task explicitly authorized the commit. Do not commit otherwise.

## Scope and protected files

- Modify only files required by the explicitly authorized task. Ask for authorization before changing files outside that scope.
- Do not modify `BRIEFING.md`, `package.json` files, lockfiles, environment files, project/tool configuration, generated files, or secrets unless the task explicitly authorizes that specific change.
- Do not add, remove, rename, or move files or directories unless the task explicitly authorizes it.
- Never expose credentials or secrets. Do not install dependencies, create commits, push, or merge unless explicitly authorized.
- Preserve existing architecture and technical decisions. Do not create parallel application or service structures.

## Monorepo locations

- `./uis/website`: public-facing company website.
- `./uis/backoffice`: internal application for company operations.
- `./services`: APIs and backend services, including background workers where justified.

Keep application-specific implementation and documentation in these locations when a task authorizes creating them. Do not create missing application directories merely to document them.
