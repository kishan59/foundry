# Foundry — Progress & Save-Game

> **Rule:** Keep this file under 1 page (~3,000 characters). Update at the end of every coding session before `git commit`.

## Current Position
- **Phase:** Phase 0 — Repository & Technical Foundation
- **Current Milestone:** Workspace bootstrap & Golden Reference files
- **Active Task:** App Routing Shell (React Router 8.5.5) & Web Feature Module golden reference completed.
- **Last Updated:** 2027-01-01

## Installed Versions (Source of Truth)
- **Toolchain:** Node.js `22.24.0`, pnpm `12.30.1`
- **Web:** React `19.3.1`, React DOM `19.3.1`, React Router `8.5.5`, Vite `8.4.6`, `@vitejs/plugin-react` `6.4.0`, Tailwind CSS `4.3.5`, `@tailwindcss/vite` `4.3.5`, TypeScript `7.1.2`
- **API & DB:** *(Not installed yet)*

## What Exists Right Now
- Root pnpm workspace (`package.json`, `pnpm-workspace.yaml`) and hardened root `.gitignore`.
- `apps/web/`: pinned React 19 + Vite 8 + Tailwind v4 + React Router 8.5.5 frontend.
- `apps/web/src/styles/tokens.css` & `index.css`: Tailwind v4 `@theme` semantic design tokens and `@layer base` defaults.
- `apps/web/src/components/ui/{Button,Badge,Card}.tsx`: accessible Base UI primitives styled with `tokens.css`.
- `apps/web/src/features/explore/`: Web Feature Module golden reference (`types/domain.ts`, `data/domains.ts`, `routes/ExplorePage.tsx`, `index.ts`) with the canonical 10-domain skeleton.
- `apps/web/src/app/{AppShell,PlaceholderPage,router}.tsx` & `main.tsx`: React Router `8.5.5` layout shell (`/explore`, `/labs`, `/playground`, `/projects`, `/portfolio`, and `404` fallback).
- Empty workspace directories: `apps/api-worker/`, `packages/api-core/`, `packages/database/`, `packages/shared/`.
- Documents 01–04 are locked. GitHub remote: `https://github.com/kishan59/foundry.git`.

## Golden Reference Files
- Design Tokens: `apps/web/src/styles/tokens.css` — created & verified.
- Base UI Components: `apps/web/src/components/ui/{Button,Badge,Card}.tsx` — created & verified.
- Web Feature Module: `apps/web/src/features/explore/` — created & verified.
- Hono Route / Service: not created.
- Drizzle Schema / Repo: not created.

## Recently Completed
- Built `features/explore/` golden reference with `readonly` domain contracts, canonical 10-domain registry, `ExplorePage.tsx`, and public `index.ts` barrel.
- Wired React Router `8.5.5` (`createBrowserRouter` + `RouterProvider` from `react-router/dom`) with `AppShell` and `<Outlet />`.
- Verified `typecheck`, `build`, and live multi-page navigation in the browser.

## Known Issues / Decisions
- Windows PowerShell 5.1 is used locally (run one command per line; avoid `&&`).
- Preserve exact pinned package versions; do not add/update dependencies without checking locked docs.
- Visual polish (icons, theme refinements, real domain content) is intentionally deferred to Phase 1/3; current UI is structural Phase 0 wireframe.

## Exact Next Micro-Step
- Bootstrap `packages/api-core` and create the **Hono Route / Service** golden reference (host-agnostic Hono app with `/api/v1/health` route and service, zero Cloudflare bindings).