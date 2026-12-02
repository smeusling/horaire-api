#!/usr/bin/env node
// PostToolUse hook (Edit|Write): after a TypeScript file is modified,
// runs `npx tsc --noEmit`. On type errors, writes the output to stderr
// and exits with code 2 so Claude receives the errors and fixes them.
import { spawnSync } from "node:child_process";

let raw = "";
for await (const chunk of process.stdin) raw += chunk;

let filePath = "";
try {
  filePath = JSON.parse(raw)?.tool_input?.file_path ?? "";
} catch {
  process.exit(0); // unreadable hook input: never block
}

if (!/\.(ts|mts|cts|tsx)$/.test(filePath)) process.exit(0);

const cwd = process.env.CLAUDE_PROJECT_DIR || process.cwd();
const result = spawnSync("npx", ["tsc", "--noEmit"], { cwd, encoding: "utf8" });

if (result.status !== 0) {
  process.stderr.write(
    `npx tsc --noEmit failed after editing ${filePath}:\n` +
      (result.stdout || "") + (result.stderr || "") +
      (result.error ? String(result.error) : "")
  );
  process.exit(2);
}
process.exit(0);
