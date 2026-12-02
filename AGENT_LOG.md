# Agent log

Where the AI coding agent (Claude Code) went wrong or right on this project, how it was caught, and what changed in the setup as a result.

## 2026-09-28: Agent ran commands despite a written rule
**Context:** CLAUDE.md stated that Claude Code must not run any terminal command; I run them myself.
**What happened:** the agent ran `npx tsc --noEmit` several times on its own.
**How I caught it:** reviewing the session, where the commands appeared as tool calls.
**Fix:** reminded the rule; the agent acknowledged it.
**What changed:** on 2026-12-01, I replaced the written-only rule with technical enforcement: permissions in `.claude/settings.json` (verification commands allowed; git, deployment and `.env` access denied) and a PostToolUse hook that runs the type check after every TypeScript edit. Lesson: important rules must be enforced, not just written down.

## 2026-12-01: A prompt instruction made the agent flag a doubt instead of guessing (positive)
**Context:** my prompt for the permission setup said: "If you have a doubt about a syntax, say so instead of guessing."
**What happened:** on its own, the agent spotted a gap I had not thought of: the rule blocking `.env` might not stop `cat .env` in the terminal. It flagged this as unverified, checked the documentation, and corrected itself: the rule also blocks common commands like `cat`.
**How I verified it:** the agent tried `cat .env` and `git status`; both were refused.
**What changed:** the instruction worked, so I added it to CLAUDE.md to apply to every session. The remaining limit (a command that doesn't name the file, like `grep -r`, is only asked for approval, not blocked) is noted as a next step: Claude Code's sandbox.
