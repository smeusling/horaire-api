# Agent log

Where the AI coding agent (Claude Code) went wrong or right on this project, how it was caught, and what changed in the setup as a result.

## 2026-09-28: Agent ran commands despite a written rule
**Context:** CLAUDE.md stated that Claude Code must not run any terminal command; I run them myself.
**What happened:** the agent ran `npx tsc --noEmit` several times on its own.
**How I caught it:** reviewing the session, where the commands appeared as tool calls.
**Fix:** reminded the rule; the agent acknowledged it.
**What changed:** on 2026-12-01, I replaced the written-only rule with technical enforcement: permissions in `.claude/settings.json` (verification commands allowed; git, deployment and `.env` access denied) and a PostToolUse hook that runs the type check after every TypeScript edit. Lesson: important rules must be enforced, not just written down.

## 2026-12-01: Agent flagged an uncertainty instead of guessing (positive)
**Context:** setting up the permission rules.
**What happened:** the agent stated that the deny rules on `.env` would probably not block `cat .env` in a shell command, marked it as unverified, then checked the documentation and corrected itself: read rules also apply to file commands such as `cat`.
**How I verified it:** the agent ran `cat .env` and `git status` as acceptance tests; both were denied.
**Remaining limits (documented):** a recursive `grep` or a script that opens the file itself is not covered; `sh -c 'git …'` is not matched by the git rule. Next step: evaluate Claude Code's sandbox for OS-level isolation.
