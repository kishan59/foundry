# Foundry — Progress & Save-Game

> **Rule:** Keep this file under 1 page (~3,000 characters). Update at the end of every coding session before `git commit`.

## Current Position
- **Phase:** Phase 0 — Repository & Technical Foundation
- **Current Milestone:** Workspace bootstrap
- **Active Task:** Minimal Vite + React + Tailwind v4 web shell (completed).
- **Last Updated:** 2026-12-28

## Installed Versions (Source of Truth)
- **Toolchain:** Node.js `22.24.0`, pnpm `12.30.1`
- **Web:** React `19.3.1`, React DOM `19.3.1`, React Router `8.5.5`, Vite `8.4.6`, `@vitejs/plugin-react` `6.4.0`, Tailwind CSS `4.3.5`, `@tailwindcss/vite` `4.3.5`, TypeScript `7.1.2`
- **API & DB:** *(Not installed yet)*

## What Exists Right Now
- Root pnpm workspace (`package.json`, `pnpm-workspace.yaml`) and hardened root `.gitignore` (ignores `dist/`, `.wrangler/`, `.env*`, `.dev.vars`, `repomix-output.*`).
- `apps/web/package.json` — pinned frontend dependencies.
- `apps/web/vite.config.ts` — Vite configured with `@vitejs/plugin-react` and `@tailwindcss/vite`.
- `apps/web/tsconfig.json`, `tsconfig.app.json`, `tsconfig.node.json` — TypeScript project references.
- `apps/web/index.html` — Vite HTML entry point with `#root`.
- `apps/web/src/main.tsx` — minimal React 19 shell mounted with `StrictMode`.
- `apps/web/src/index.css` — Tailwind CSS v4 entry (`@import "tailwindcss";`).
- `apps/web/src/vite-env.d.ts` — Vite client type declarations for CSS/asset imports.
- Empty workspace directories: `apps/api-worker/`, `packages/api-core/`, `packages/database/`, `packages/shared/`.
- Documents 01–04 are locked. GitHub remote: `https://github.com/kishan59/foundry.git`.

## Golden Reference Files
- Design Tokens: `apps/web/src/styles/tokens.css` — not created.
- Base UI Component: not created.
- Web Feature Module: not created.
- Hono Route / Service: not created.
- Drizzle Schema / Repo: not created.

## Recently Completed
- Registered `@tailwindcss/vite` in `apps/web/vite.config.ts`.
- Created `apps/web/index.html`, `apps/web/src/index.css`, `apps/web/src/vite-env.d.ts`, and minimal React shell in `apps/web/src/main.tsx`.
- Hardened root `.gitignore` for build outputs and local secrets.
- Verified `typecheck`, `build`, and `dev` server rendering cleanly in the browser.

## Known Issues / Decisions
- Windows PowerShell 5.1 is used locally (run one command per line; avoid `&&`).
- Preserve exact pinned package versions; do not add/update dependencies without checking locked docs.
- No routing or design tokens wired yet.

## Exact Next Micro-Step
- Create the Design Tokens golden reference (`apps/web/src/styles/tokens.css`) and wire it into `apps/web/src/index.css`.