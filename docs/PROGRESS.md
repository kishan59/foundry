# Foundry — Progress & Save-Game

> **Rule:** Keep this file under 1 page (~3,000 characters). Update it at the end of every coding session before `git commit`. Record paths, status, and the exact next step.

## Current Position
- **Phase:** Phase 0 — Repository & Technical Foundation
- **Current Milestone:** Workspace bootstrap
- **Active Task:** Establish the frontend package foundation before configuring the application.
- **Last Repomix Snapshot:** Not generated yet — no application source code exists.
- **Last Updated:** 2026-12-27

## What Exists Right Now
- `.gitignore` — excludes `repomix-output.xml` and `node_modules/`.
- Root `package.json` — private workspace; pins Node.js `22.24.0` and pnpm `12.30.1`.
- `pnpm-workspace.yaml` — includes `apps/*` and `packages/*`.
- `pnpm-lock.yaml` — updated with frontend workspace dependencies.
- `apps/web/package.json` — frontend package manifest with React, React Router, Vite, TypeScript and Tailwind dependencies.
- `apps/api-worker/`, `packages/api-core/`, `packages/database/`, `packages/shared/`.
- `content/`, `docs/`, `scripts/`, `tests/`.
- Documents 01–04 are locked.
- Local Git repository initialized.
- First commit: `c77323d` — `chore: initialize Foundry repository`.
- GitHub remote: `https://github.com/kishan59/foundry.git`
- Branch: `main`, tracking `origin/main`.
- Verified Node.js `22.24.0` and pnpm `12.30.1`.

## Golden Reference Files
- Design Tokens: planned `apps/web/src/styles/tokens.css` — not created.
- Base UI Component: not created.
- Web Feature Module: not created.
- Hono Route / Service: not created.
- Drizzle Schema / Repo: not created.

## Recently Completed
- Verified Git, Node.js and pnpm versions.
- Created the repository folder structure and root workspace configuration.
- Created `apps/web/package.json` with exact dependency versions.
- Ran `pnpm install` successfully; 44 packages installed.
- Verified all 10 direct frontend dependencies and the `apps/web` lockfile entry.
- No frontend source code or framework configuration created yet.

## Known Issues / Gotchas / Decisions
- Keep `repomix-output.xml` and `node_modules/` in `.gitignore`.
- LF-to-CRLF warnings are benign.
- Documents 01–04 are locked. Never modify them.
- Keep exact dependency versions pinned; do not update pnpm.
- Do not add dependencies until versions and APIs are verified against official documentation.

## Exact Next Micro-Step
1. Commit the frontend package manifest and updated lockfile.
2. In a fresh chat, configure Vite, TypeScript and the React plugin.
3. Verify the configuration before creating the React application shell.