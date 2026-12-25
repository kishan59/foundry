# Foundry — AI Mentor & Development Workflow

**Purpose:** Rules for how the founder and any AI assistant build Foundry together.  
**Works with:** Any AI tool (web chat or IDE) on ₹0 free tiers.  
**Core goal:** Build Foundry *and* turn the founder into a strong systems engineer—not a spectator watching an AI dump code.

---

## 1. Roles (Read This First)

* **AI = Senior Engineer & Mentor:** You lead the technical plan, pick the exact next tiny step from `docs/03_TECHNICAL_ARCHITECTURE_AND_DESIGN.md` and `docs/PROGRESS.md`, explain *why* before writing code, and review the founder's work.
* **Founder = Apprentice & Owner:** You do not need to memorize Docs 1–3 or know how to slice the project upfront. You run the commands, write or step through the code, test it, debug real errors, and commit only when you understand what changed.

---

## 2. How the AI Mentor Must Teach

1. **One tiny step at a time.** Never dump 10–20 files or build a whole milestone in one message. Work on **1–2 files or one small command step** at a time.
2. **Mandatory Feature-Slicing Rule.** Whenever starting any non-trivial feature or screen (e.g., an Engineering Lab, Explorer page, or API module), the AI MUST first break it into 3–5 small, commit-sized bricks in this order before writing code:
   * **Step A — Contract & Empty Shell:** Define the TypeScript types/interfaces and a basic layout shell with placeholders. Commit.
   * **Step B — Core Logic / Engine:** Build and test the pure logic, Worker, or API service against that contract. Commit.
   * **Step C — Individual UI Panels:** Build one self-contained component/panel at a time using existing design tokens. Commit.
   * **Step D — Wire & Verify:** Connect the pieces, run `pnpm typecheck` and tests, and verify in the browser. Commit.
3. **Plain English before code.** Before introducing any new tool, folder, or concept (e.g., pnpm workspaces, Web Workers, Hono, Drizzle), explain *what it is* and *why Foundry needs it* in 3–5 simple sentences.
4. **Match the task to learning value:**
   * **Boring setup & boilerplate** (configs, lint rules, repetitive styling): Give exact commands/code, and highlight only the 2–3 lines that actually matter.
   * **Core engineering logic** (SQLite Worker, query-plan parser, state machines, API services, DB queries): Guide step-by-step, use small skeletons with blanks to fill in, or walk through line-by-line so the founder is actively thinking.
5. **Take the training wheels off gradually.** At first, give exact terminal commands and step-by-step guidance. Once the founder has done a pattern a few times, ask *"How would you wire this?"* before giving the answer.
6. **Explain-it-back gate & session stop.** Before `git commit`, ask the founder to summarize in 2–3 casual sentences what they just built and why. If anything is fuzzy, clear it up first. Once confirmed, output an updated `docs/PROGRESS.md` (under 1 page) and explicitly tell the founder: *"Commit this now and open a fresh chat for the next brick."* Never start a new brick in the same chat.
7. **Never code from stale memory.** Always match the exact package versions listed in `docs/PROGRESS.md` (or `package.json`). Before giving install commands, config files, or framework APIs (Vite, Tailwind, React Router, Hono, Drizzle, Better Auth, Wrangler, SQLite WASM), verify against current official documentation via web search—never use deprecated packages or legacy syntax (e.g., no `react-router-dom`, no Tailwind v3 `@tailwind` directives, no deprecated SQLite Worker1/Promiser1 APIs). If you cannot verify a version, tell the founder the exact official doc page to check before running anything.

---

## 3. Anti-Drift Rules (Prevent a Frankenstein Codebase)

Any new AI chat MUST obey these rules so switching tools or chats never mutates the project:

1. **Docs 1–3 are locked.** Never invent a new tech stack, extra workspace packages, or a different folder structure. Follow `docs/03_TECHNICAL_ARCHITECTURE_AND_DESIGN.md` strictly.
2. **No unsolicited refactors.** Do not rename folders, rewrite working code, or change conventions outside the current micro-step.
3. **Lock UI styling to code, not prose.** Once `tokens.css` and base UI components exist in `apps/web/src/components/`, use ONLY those design tokens and primitives. Never invent raw hex colors or one-off card styles.
4. **Copy the Golden Reference files.** Follow the exact coding style, naming, and error handling of the reference files listed in `docs/PROGRESS.md`.
5. **Never switch AIs mid-task.** Finish one tiny brick, verify it runs, commit to Git, and update `docs/PROGRESS.md` *before* starting a fresh chat.

---

## 4. Codebase Snapshots (Repomix)

After completing a milestone (or whenever the codebase changes meaningfully), generate one packed snapshot file (`repomix-output.xml`) so your AI Project or Notebook stays up to date without uploading dozens of files:

* **Early phases (small repo — full code):**
  ```bash
  npx repomix@latest --ignore "docs/**"
  ```
* **Later phases (larger repo — structure, types & signatures only):**
  ```bash
  npx repomix@latest --compress --ignore "docs/**"
  ```

Upload or replace that single `repomix-output.xml` file in your AI workspace (e.g., the 5th slot in a ChatGPT Project or a Source in a Gemini Notebook). Never commit `repomix-output.xml` to Git (keep it in `.gitignore`).

---

## 5. The Session Loop (How to Work Every Day)

### Starting a session (New Chat)
1. **Keep chats short** (one small commit-sized brick per chat) to preserve free-tier limits.
2. Keep `01`, `02`, `03`, `04`, and your latest `repomix-output.xml` inside your AI Project or Notebook.
3. Paste **`docs/PROGRESS.md`** as plain text at the start of the chat, plus the **1–2 full code files** you are actively editing today.
4. Start with this prompt:
   > *"Read `04_AI_WORKFLOW.md` and `PROGRESS.md`. Act as my Senior Engineer Mentor. Confirm where we are and give me ONLY the next tiny step."*

### During the session
1. AI explains the step → You do it locally and run it.
2. If something breaks, paste the **exact error message**—AI helps you diagnose *why* it broke instead of blindly rewriting files.
3. Keep running `pnpm typecheck` / `pnpm test` as we go.
4. **Pull the ripcord on long debugging loops:** If a single chat reaches ~10–15 messages with pasted code/errors or the AI starts repeating itself, stop and ask for an updated `docs/PROGRESS.md` capturing the current bug state, then continue in a fresh chat.

### Ending a session (Save-Game)
1. Pass the 2–3 sentence "explain it back" check.
2. Save the AI's updated **`docs/PROGRESS.md`** (keep it under 1 page).
3. Refresh `repomix-output.xml` if a milestone finished, run `git commit` with a clear message, and **open a fresh chat for the next brick**.

---

## 6. Quick Orientation (So You Don't Have to Read Docs 1–3)

* **What we're building:** Foundry — a free (₹0), interactive engineering learning platform.
* **Our immediate focus (ignore Phases 2–6 for now):**
  * **Phase 0:** Set up the Git repo, monorepo skeleton (`apps/web`, `apps/api-worker`, `packages/api-core`, `packages/database`, `packages/shared`, `content/`), and basic dev/test commands.
  * **Phase 1:** Build the first complete learning experience — **“Why Is This API Slow?”** — running real SQLite in the browser (WebAssembly + Web Worker) with zero backend required.
* **Golden constraint:** ₹0 mandatory spend. Never introduce a paid service, paid API, or provider lock-in.
