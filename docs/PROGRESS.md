# Foundry — Progress & Save-Game

> **Rule:** Keep this file under 1 page (~3,000 characters). Update at the end of every coding session before `git commit`.

## Current Position
- **Phase:** Phase 0 — Repository & Technical Foundation
- **Current Milestone:** Workspace bootstrap & Golden Reference files
- **Active Task:** `packages/api-core` bootstrapped & Hono Route / Service golden reference completed.
- **Last Updated:** 2027-01-02

## Installed Versions (Source of Truth)
- **Toolchain:** Node.js `22.24.0`, pnpm `12.30.1`
- **Web:** React `19.3.1`, React DOM `19.3.1`, React Router `8.5.5`, Vite `8.4.6`, `@vitejs/plugin-react` `6.4.0`, Tailwind CSS `4.3.5`, `@tailwindcss/vite` `4.3.5`, TypeScript `7.1.2`
- **API & DB:** Hono `5.0.8` (`@foundry/api-core`), TypeScript `7.1.2` *(Wrangler & Drizzle not installed yet)*

## What Exists Right Now
- Root pnpm workspace (`package.json`, `pnpm-workspace.yaml`, `pnpm-lock.yaml`) and hardened root `.gitignore`.
- `apps/web/`: pinned React 19 + Vite 8 + Tailwind v4 + React Router 8.5.5 frontend with `tokens.css`, Base UI (`Button`, `Badge`, `Card`), `features/explore/` (10 canonical domains), and `AppShell` routing.
- `packages/api-core/`: host-agnostic `@foundry/api-core` package (`package.json`, `tsconfig.json`, `src/services/health.ts`, `src/routes/health.ts`, `src/app.ts`, `src/index.ts`) exposing `createApiApp()` and `GET /api/v1/health` with zero Cloudflare bindings.
- Empty workspace directories: `apps/api-worker/`, `packages/database/`, `packages/shared/`.
- Documents 01–04 are locked. GitHub remote: `https://github.com/kishan59/foundry.git`.

## Golden Reference Files
- Design Tokens: `apps/web/src/styles/tokens.css` — created & verified.
- Base UI Components: `apps/web/src/components/ui/{Button,Badge,Card}.tsx` — created & verified.
- Web Feature Module: `apps/web/src/features/explore/` — created & verified.
- Hono Route / Service: `packages/api-core/` (`app.ts`, `routes/health.ts`, `services/health.ts`) — created & verified.
- Drizzle Schema / Repo: not created.

## Recently Completed
- Bootstrapped `packages/api-core` with pinned Hono `5.0.8` (ESM-only) and strict TypeScript `7.1.2`.
- Built pure `getHealthStatus()` service (Doc 03 §9.11, non-sensitive metadata + injectable clock), thin `createHealthRoutes()`, `createApiApp()` factory, and `src/index.ts` barrel.
- Verified `pnpm --filter @foundry/api-core typecheck` and in-memory `app.request('/api/v1/health')` returning `200 OK`.

## Known Issues / Decisions
- Windows PowerShell 5.1 is used locally (run one command per line; avoid `&&`).
- Preserve exact pinned package versions; do not add/update dependencies without checking locked docs.
- Keep `packages/api-core` strictly host-agnostic (zero Cloudflare bindings or `process.env`).

## Exact Next Micro-Step
- Bootstrap `apps/api-worker` with a minimal Cloudflare Worker entry point (`src/index.ts`) and `wrangler.jsonc` importing `@foundry/api-core`, so `GET /api/v1/health` can be verified live in the browser via `wrangler dev`.