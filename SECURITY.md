# Security

## Reporting a vulnerability

Please report security issues privately by email to horaires.sciences.infirmieres@gmail.com rather than opening a public issue.

## Accepted risks

Decision date: 2026-12-01 (updated 2026-12-02 for GHSA-c859-jr93-m5j4)

| Package | Installed version | Advisory | Severity |
|---|---|---|---|
| glob | 13.0.7 | [GHSA-qxr8-q827-836c](https://github.com/advisories/GHSA-qxr8-q827-836c) | moderate |
| minimatch | 10.2.6 | [GHSA-g3hv-75wg-m249](https://github.com/advisories/GHSA-g3hv-75wg-m249) | moderate |
| minimatch | 10.2.6 | [GHSA-c859-jr93-m5j4](https://github.com/advisories/GHSA-c859-jr93-m5j4) | moderate |

**Dependency chain:** `@fastify/swagger-ui` → `@fastify/static` 10.x → `glob` ^13 → `minimatch` ^10.

The fixes require `glob` ≥ 14.0.6 and `minimatch` 11 (11.0.8 for GHSA-c859-jr93-m5j4; no patched 10.x release exists). Only `@fastify/static` 11 accepts `glob` 14. The latest `@fastify/swagger-ui` (6.1.5) still requires `@fastify/static` ^10.1.0, so `npm audit fix` cannot resolve them.

**Why the risk is low here:** `@fastify/swagger-ui` registers `@fastify/static` with the default `wildcard: true`, so `@fastify/static` never calls `glob` in this project (it only does with `wildcard: false`, using the fixed pattern `**/**`). The two denial-of-service advisories require attacker-controlled glob patterns. GHSA-c859-jr93-m5j4 concerns the output of `minimatch.escape()` applied to user-controlled text; neither `glob` nor `@fastify/static` calls `escape()` (`glob` only re-exports it).

**Options rejected:**
- Forcing `glob` 14 through `overrides` in package.json: `@fastify/static` 10 does not declare support for it, and it could break `/documentation`.
- Removing `@fastify/swagger-ui`: the documentation page is public on purpose, because the API is meant to be used by other clients (the iOS app, the website, and possibly other faculties).

**Revisit when:** `@fastify/swagger-ui` accepts `@fastify/static` 11. Then run `npm audit fix` and check that `npm audit` reports 0 vulnerabilities.
