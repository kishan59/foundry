# Foundry — Progress & Save-Game

> **Rule:** Keep this file under 1 page (~3,000 characters). Update at the end of every coding session before `git commit`.

## Current Position
- **Phase:** Phase 0 — Repository & Technical Foundation
- **Current Milestone:** Workspace bootstrap
- **Active Task:** Configure Vite, React and TypeScript.
- **Last Updated:** 2026-12-27

## What Exists Right Now
- Root pnpm workspace with Node.js `22.24.0` and pnpm `12.30.1`.
- `apps/web/package.json` — pinned frontend dependencies.
- `apps/web/vite.config.ts` — Vite configured with `@vitejs/plugin-react`.
- `apps/web/tsconfig.json` — TypeScript project-reference index.
- `apps/web/tsconfig.app.json` — browser TypeScript configuration.
- `apps/web/tsconfig.node.json` — Node-side TypeScript configuration.
- `apps/web/src/main.tsx` — empty TypeScript module entry point.
- Existing workspace directories: `apps/api-worker/`, `packages/api-core/`, `packages/database/`, `packages/shared/`.
- Documents 01–04 are locked.
- GitHub remote: `https://github.com/kishan59/foundry.git`

## Golden Reference Files
- Design Tokens: `apps/web/src/styles/tokens.css` — not created.
- Base UI Component: not created.
- Web Feature Module: not created.
- Hono Route / Service: not created.
- Drizzle Schema / Repo: not created.

## Recently Completed
- Created frontend package manifest and installed its pinned dependencies.
- Configured Vite with the React plugin.
- Separated browser and Node TypeScript configurations using project references.
- Created the frontend source directory and empty `main.tsx`.
- Verified `pnpm --filter @foundry/web typecheck` successfully (`tsc -b`).

## Known Issues / Decisions
- No React application shell exists yet.
- No HTML entry point exists yet.
- Do not add or update dependencies without checking the locked architecture and official documentation.
- Preserve the exact pinned package versions.
- Keep `repomix-output.xml` and `node_modules/` ignored.

## Exact Next Micro-Step
- Verify the current Vite/TypeScript configuration and build setup.
- Then create the minimal React application shell in a separately sliced step.