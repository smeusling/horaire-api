# horaires-api

A REST API that turns the course and exam schedules published as Excel files by the Institut universitaire de formation et de recherche en soins (IUFRS, UNIL) into JSON, for a website and an iOS app.

## Why

Students had to scroll through a large Excel file on their phone to find their classes. The UNIL also sometimes changes file names, date formats or columns without notice. This API reads the official files, filters them by class, and returns clean JSON.

## Live

- Website: https://horaires-sciences-infirmieres.github.io/
- API documentation (Swagger UI): https://horaires-api.fly.dev/documentation
- iOS app: in testing (TestFlight).

Related repositories:

- Website: https://github.com/horaires-sciences-infirmieres/horaires-sciences-infirmieres.github.io
- iOS app: https://github.com/smeusling/class_schedule

## Architecture

```mermaid
flowchart LR
    UNIL["Official UNIL pages<br/>(Excel files)"] --> API["horaires-api<br/>(Fastify, Fly.io)"]
    API --> WEB["Website<br/>(GitHub Pages)"]
    API --> IOS["iOS app"]
```

The API answers requests from its in-memory cache. Only when the cache has expired (at most every 6 hours) does it fetch the data again:

1. **Find the file** on the official page (one page for courses, one for exams). The API reads the `.xlsx` links and picks the one whose file name matches the semester and year. If several match, it keeps the most recent one (`Last-Modified` header).
2. **Download** the file.
3. **Read** the `Horaire` sheet and parse each row (date, times, course, class, teacher, room).
4. **Cache** the result in memory.

Each request is then **served** from the cache: rows filtered by class, study mode and option, sorted by date and time.

## Key design decisions

- **The official page is the only source.** File URLs are taken from the links on the page, never built from a guessed file name.
- **In-memory cache.** Files are fetched at most every 6 hours, and a missing file is checked again after 1 hour. If the UNIL is unreachable, the last cached data is served.
- **Respect for the UNIL website.** The API identifies itself with a `User-Agent` that points to this repository (`HorairesCoursAPI/1.0 (https://github.com/smeusling/horaire-api)`), and the cache limits the number of requests.
- **No guessed dates.** A missing or impossible date (e.g. `31.02.2026`) returns `null`. For the file date, the API falls back to the server's `Last-Modified` header. Invalid times are skipped and logged.
- **Internal errors are hidden in production.** A 500 response returns a generic message. The `/debug` routes return 404 in production and are hidden from the documentation.
- **CORS is limited** to the website origin (and `http://localhost:5173` for local development), GET only.
- **The Docker image runs without root** (`USER node`) and contains only production dependencies.
- **The Fly.io machine stops when there is no traffic** (`auto_stop_machines`, `min_machines_running = 0`) to keep costs low. It starts again on the next request.

## API

All responses are JSON. Text values (error messages, labels) are in French, like the source data.

| Route | Parameters | Returns |
|---|---|---|
| `GET /health` | – | `{ "status": "ok" }` |
| `GET /api/volees` | `semestre` (required): `automne` or `printemps`<br>`source` (optional): `cours` (default) or `examens` | The classes (*volées*) found in the file, with their study modes and options |
| `GET /api/schedule` | `semestre` (required)<br>`volee` (required), e.g. `IPS 2025`<br>`modalite` (optional): `tempsPlein`, `tempsPartiel`, `tempsPartiel6`, `tempsPartiel8`<br>`option` (optional): `santeMentale`, `soinsAdultes`, `soinsPrimaires`, `soinsPediatriques`, `optionClinique`, `optionRecherche` | `{ dateFichier, cours }`: the file date and the matching courses |
| `GET /api/exams` | Same as `/api/schedule` | `{ dateFichier, examens }`: the file date and the matching exams |
| `GET /documentation` | – | Swagger UI (OpenAPI) |

If the file for the requested semester is not published yet, the API returns `404` with a message.

## Running locally

Requires Node.js 22 (22.12 or later).

```sh
npm ci              # install dependencies
npm run dev         # start the server with reload (http://127.0.0.1:3000)
npm run typecheck   # type check (tsc --noEmit)
npm test            # unit tests (Vitest)
npm run build       # compile to dist/
npm start           # run the compiled server
```

## Quality

- **Unit tests** with Vitest: `src/courseParser.test.ts` (time parsing) and `src/dateUtils.test.ts` (date parsing).
- **CI** with GitHub Actions (`.github/workflows/ci.yml`), on every pull request and every push to `master`. It runs `npm ci`, the type check, the tests, the build, and `npm audit --omit=dev --audit-level=high`. Actions are pinned to a full commit SHA, and the workflow has read-only permissions.
- **Protected `master` branch:** a pull request and a green CI are required to merge.

## How this project is built with AI agents

I work with [Claude Code](https://claude.com/claude-code). Each task starts with a plan that I review. After the change, I review the full diff.

- **Rules** for the agent are in [`CLAUDE.md`](CLAUDE.md): what it may do, the language rules, and a definition of done.
- **Permissions** are enforced in [`.claude/settings.json`](.claude/settings.json):

  | Level | Commands |
  |---|---|
  | allow (runs without asking) | `npm run typecheck`, `npm run build`, `npm test` |
  | ask (needs my approval) | `npm install` / `npm ci` (new dependencies), `npx`, `curl`, `wget` |
  | deny (always blocked) | all `git` commands, `fly` / `flyctl`, reading or editing `.env` files |

- **A hook** ([`.claude/hooks/typecheck.mjs`](.claude/hooks/typecheck.mjs)) runs the type check after every TypeScript edit and sends any error back to the agent.
- **What stays with me:** git, deployment, secrets, and new dependencies.
- Every change goes through a pull request and the CI.
- [`AGENT_LOG.md`](AGENT_LOG.md) records the agent's mistakes I caught and what I changed afterwards.

## Security

See [`SECURITY.md`](SECURITY.md) to report a vulnerability and for the accepted risks.

## Disclaimer

This is an independent project. It is not affiliated with the UNIL. Only the official file published by the UNIL is authoritative.

## Author

Stéphanie Meusling – [LinkedIn](https://www.linkedin.com/in/stephanie-meusling)
