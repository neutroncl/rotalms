# Agent Instructions

## Stack & Commands
- Package manager: check lockfile (`bun.lock`, `pnpm-lock.yaml`, `package-lock.json`).
- Dev: run dev server and verify no runtime/type errors before finishing.
- Lint & typecheck: run project lint/type scripts after edits.

## Boundaries
- Do not modify secrets, `.env*`, or production infra configs unless asked.
- Keep Server/Client Component boundaries explicit; prefer minimal diffs.