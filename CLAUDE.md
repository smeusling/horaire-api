# Rules for Claude Code on this project

## Commands
- Run the commands allowed in `.claude/settings.json` yourself (`npm run typecheck`, `npm run build`, `npm test`). Never say a task is done without having run them.
- No git commands: Stéphanie handles git herself.
- No deployment (`fly`, `flyctl`).
- No new dependency without Stéphanie's approval.
- Never read or modify `.env` / `.env.*`.

## Workflow
- Start with a plan and wait for Stéphanie's explicit approval. Once approved, write the planned files without asking again for each file.
- No changes outside the scope of the task. Never create folders, rename or delete files on your own initiative; when in doubt, ask.
- Explain the reasoning behind non-trivial technical decisions (architecture, dependencies, security) so that Stéphanie can review and own them.
- Communicate with Stéphanie in French (plans, questions, summaries).
- If you are unsure about a syntax, an API or a behavior, say so and check the documentation instead of guessing.

## Language
- French: everything the user sees (API error messages, displayed text) and names tied to the Excel file and API data (`cours`, `volee`, `enseignant`, `salle`, `dateFichier`, `semestre`, `modalite`…).
- English: all other code, including comments, and the repository documentation (README, AGENT_LOG.md).
- Do not translate existing comments outside a task dedicated to it.

## Definition of done
1. `npm run typecheck` passes with no errors.
2. `npm test` is green.
3. Changes are limited to the task.
4. Final summary: files changed, commands run and their results.
