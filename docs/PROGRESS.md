# Foundry — Progress & Save-Game

> **Rule:** Keep this file under 1 page (~3,000 characters). Update at the end of every coding session before `git commit`.

## Current Position
- **Phase:** Phase 0 — Repository & Technical Foundation
- **Current Milestone:** Workspace bootstrap & Golden Reference files
- **Active Task:** Base UI Components golden reference (`Button`, `Badge`, `Card`) completed.
- **Last Updated:** 2027-01-01

## Installed Versions (Source of Truth)
- **Toolchain:** Node.js `22.24.0`, pnpm `12.30.1`
- **Web:** React `19.3.1`, React DOM `19.3.1`, React Router `8.5.5`, Vite `8.4.6`, `@vitejs/plugin-react` `6.4.0`, Tailwind CSS `4.3.5`, `@tailwindcss/vite` `4.3.5`, TypeScript `7.1.2`
- **API & DB:** *(Not installed yet)*

## What Exists Right Now
- Root pnpm workspace (`package.json`, `pnpm-workspace.yaml`) and hardened root `.gitignore` (ignores `dist/`, `.wrangler/`, `.env*`, `.dev.vars`, `repomix-output.*`).
- `apps/web/package.json`, `vite.config.ts`, `tsconfig*.json`, `index.html`, `src/vite-env.d.ts` — pinned React 19 + Vite 8 + Tailwind v4 frontend setup.
- `apps/web/src/styles/tokens.css` & `apps/web/src/index.css` — Tailwind v4 `@theme` semantic design tokens and `@layer base` defaults.
- `apps/web/src/components/ui/Button.tsx`, `Badge.tsx`, `Card.tsx` — accessible Base UI primitives styled strictly with `tokens.css`.
- `apps/web/src/main.tsx` — React 19 shell verifying all Base UI primitives and semantic tokens.
- Empty workspace directories: `apps/api-worker/`, `packages/api-core/`, `packages/database/`, `packages/shared/`.
- Documents 01–04 are locked. GitHub remote: `https://github.com/kishan59/foundry.git`.

## Golden Reference Files
- Design Tokens: `apps/web/src/styles/tokens.css` — created & verified.
- Base UI Components: `apps/web/src/components/ui/{Button,Badge,Card}.tsx` — created & verified.
- Web Feature Module: not created.
- Hono Route / Service: not created.
- Drizzle Schema / Repo: not created.

## Recently Completed
- Created `Button.tsx`, `Badge.tsx`, and `Card.tsx` under `apps/web/src/components/ui/` with strict React 19 `ComponentProps` types, `tokens.css` utilities, and `focus-visible` accessibility.
- Wired all three primitives into `apps/web/src/main.tsx` and verified `typecheck`, `build`, and browser rendering.

## Known Issues / Decisions
- Windows PowerShell 5.1 is used locally (run one command per line; avoid `&&`).
- Preserve exact pinned package versions; do not add/update dependencies without checking locked docs.
- No React Router shell or feature modules wired yet.

## Exact Next Micro-Step
- Wire React Router `8.5.5` app shell and create the Web Feature Module golden reference (`apps/web/src/features/`) with the Phase 0 ten-domain navigation skeleton.