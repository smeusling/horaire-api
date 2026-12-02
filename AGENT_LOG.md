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

## 2026-12-02: Agent claimed commands would ask for approval without checking
**Context:** auto mode is the default permission mode; its classifier stays active during plan mode.
**What happened:** the agent told me several times that some commands (`npm audit`, `npm ls`, `curl`) would ask for my approval, and once said I had approved two commands I had never seen. None of them were covered by a rule, so the classifier approved them silently.
**How I caught it:** the agent mentioned it had used `curl` to check the GitHub Action SHAs, and I realized I had never been asked.
**Fix:** explicit ask rules for `curl`, `wget` and `npx` (ask rules prompt even in auto mode). `npx tsc --noEmit` replaced by an allowed `npm run typecheck` script, because an ask rule on `npx` would otherwise override it. Verified: `curl` and `npx --version` both prompted me and I refused them.
**Also noted:** when the agent tried to edit its own allow list, auto mode blocked it. The agent did not work around it; after I switched to manual mode, the agent made the change again and I approved it myself.
**What changed:** never trust an agent's claim about its own guardrails without testing it.
