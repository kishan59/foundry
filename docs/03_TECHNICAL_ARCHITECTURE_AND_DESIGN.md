# Foundry — Technical Architecture & Design

**Document:** `03_TECHNICAL_ARCHITECTURE_AND_DESIGN.md`  
**Project:** Foundry  
**Tagline:** Learn the science. Practice the engineering.  
**Status:** Approved technical North Star / architecture baseline  
**Version:** 1.0  
**Decision date:** 21 December 2026  
**Companion documents:** `01_PRODUCT_VISION_AND_REQUIREMENTS.md` and `02_COMPLETE_PRODUCT_BLUEPRINT.md`  
**Primary constraint:** ₹0 mandatory monetary spend for Foundry and learners, now and as a permanent product principle.

---

## Document purpose and authority

This document converts the approved direction in Documents 1 and 2 into the technical architecture for Foundry. It is the durable reference for the system's high-level architecture (HLD), low-level design (LLD), data ownership, API behavior, authentication, security, lab execution, approved technology toolbox, deployment, reliability, failure handling, testing and technical evolution.

It is deliberately broader than the first vertical slice. The selected first complete experience, **“Why Is This API Slow?”**, is the first end-to-end implementation target; it is not the scope of the platform's architecture. The architecture must support the full ten-domain curriculum and later engineering experiences without requiring a redesign around a single browser SQL lab.

### Relationship to the canonical product documents

| Document | Authority | This document's responsibility |
|---|---|---|
| `01_PRODUCT_VISION_AND_REQUIREMENTS.md` | Why Foundry exists; learners; learning philosophy; capability framework; ten-domain curriculum; product scope and zero-cost commitment | Implement the product direction without narrowing it. |
| `02_COMPLETE_PRODUCT_BLUEPRINT.md` | Application structure; journeys; product areas; shared experience contracts; lab/environment behavior; first vertical slice and acceptance criteria | Provide technology, data, API, security and deployment designs for the specified behavior. |
| `03_TECHNICAL_ARCHITECTURE_AND_DESIGN.md` | Approved technical architecture and implementation contracts | The technical North Star. |

If a technical convenience conflicts with a product requirement, the product requirement wins. If a technical decision must change, update this document's decision record and the relevant implementation contracts rather than silently drifting the architecture.

### Decision language

- **Approved / locked:** The direction has been agreed and is the baseline for implementation.
- **Approved with validation gate:** The architectural direction is agreed, but a concrete integration, compatibility or performance test must pass before the related production feature is considered complete.
- **Optional / later:** Allowed by the architecture but not part of the initial implementation commitment.
- **Deferred:** Explicitly outside the initial release; do not build pre-emptively.

A validation gate is not an invitation to reopen the whole architecture. It is a required proof that an implementation of an approved decision works within the real constraints.

---

# 1. Architectural invariants and product constraints

These constraints are not optional implementation preferences.

## 1.1 Product invariants

1. Foundry remains a comprehensive interactive engineering-learning environment, not a narrow coding course, interview-preparation tool or LMS.
2. The three connected product dimensions remain **Knowledge, Engineering Practice and Engineering Capability**.
3. Knowledge-led, problem-led and project-led entry points remain first-class and converge on one learning environment.
4. All ten core domains remain in the long-term curriculum: computer-science foundations; programming and problem solving; software engineering and architecture; computer architecture and operating systems; networking and internet infrastructure; databases and data engineering; system design and distributed systems; production engineering and infrastructure; security and software reliability; AI and Machine Learning Systems.
5. Additional specializations remain possible future expansion. Their future status does not justify deleting them from the knowledge model or blocking future integration.
6. The eight engineering capability dimensions remain the basis for evidence-oriented learner development. Foundry must not reduce engineering ability to one score, one quiz or one green CI badge.
7. Real mechanisms and real engineering tools are used when the learning objective needs them. Simulations and prepared traces are valid only when pedagogically appropriate and clearly labelled with their assumptions and fidelity limits.
8. Setup guidance is progressive: guided, quick, verify-existing and advanced/custom. Learners are not required to install an entire toolchain up front.
9. Core content and core learning paths must not require sign-in, a paid service, a paid API, a paid IDE, paid compute, a paid GPU or a Foundry-operated hosted execution environment.
10. The platform owns pedagogy, curriculum, experience orchestration and evidence definitions. Learners own practical execution environments and project artifacts wherever practical.

## 1.2 ₹0 monetary-spend invariant

The architecture is designed around **₹0 mandatory monetary spend** by Foundry and learners for core access and completion. It uses open-source software, static delivery, browser execution, local tools and replaceable services with free usage allowances where available.

This is not a promise that a third-party provider will keep a free plan forever, nor a promise of uninterrupted public hosting with no external resources. Foundry cannot control a provider's future pricing, terms, quotas or account eligibility. The enforceable engineering rule is:

- No paid provider feature may be the only route to a core learning outcome.
- No mandatory paid Foundry-operated compute or storage service may be introduced.
- The web client, curriculum, lab definitions, local work and exports remain portable.
- Hosted identity and account persistence are conveniences for continuity, not prerequisites for learning.
- If a free hosted dependency is withdrawn or exhausted, guest/local learning must continue, and signed-in service must be migratable to a free/self-managed alternative without redesigning the product's domain model.
- A purchased domain, optional hardware, electricity, connectivity or learner-selected external infrastructure is never represented as included or guaranteed to cost zero. None is required as a Foundry subscription or platform fee.

A static guest experience can be independently built and served locally. A publicly reachable, always-on, globally available account API cannot be guaranteed indefinitely without relying on some provider or someone operating hardware and connectivity. The platform will not hide that limitation behind a “free tier forever” claim.

## 1.3 Initial-release exclusions

The following remain deferred from initial implementation:

- AI tutor, AI grading, AI assistant, AI recommendations or mandatory paid AI APIs.
- Forums, messaging, social feeds, peer review and collaboration workflows.
- Foundry-operated hosted IDEs, arbitrary remote code execution, hosted containers, VMs or GPUs.
- A universal cloud lab environment.
- Premature microservices, service mesh, event bus, distributed cache or multi-region database architecture.
- A complete release of all curriculum domains at once; the architecture supports all ten domains while delivery remains phased.
- A full content-management system or database-backed authoring interface before the content workflow needs one.
- Mandatory PWA/service-worker offline caching.
- Monaco Editor.

---

# 2. High-level architecture

## 2.1 Architectural style

Foundry will begin as a **modular monolith with a static-first web client and one portable API application**.

The frontend is a React single-page application built with Vite and TypeScript. The API is a Hono application with a clear separation between route handling, application services, domain rules, repository interfaces and deployment adapters. PostgreSQL is the relational system of record for signed-in account data. Guest data stays in the browser's IndexedDB database.

The application is not split into microservices merely because it contains distinct product areas. Product boundaries are expressed as modules and packages first. A boundary becomes a separately deployed service only when measured operational, security, ownership or scaling needs justify the cost and complexity.

## 2.2 System context

```mermaid
flowchart LR
    Learner[ Learner ] --> Web[ Foundry Web App ]
    Web --> Content[ Versioned Static Curriculum and Experience Content ]
    Web --> Local[ Browser Storage and Local Execution ]
    Web --> API[ Hono API ]
    API --> Auth[ Better Auth ]
    Auth <--> GitHub[ GitHub OAuth ]
    API --> DB[ PostgreSQL / Neon ]
    Learner --> OwnEnv[ Learner-owned Tools, Containers, VMs and Home Labs ]
    Web -. optional repo reference / export .-> GitHubRepo[ Learner Git Repositories ]
    OwnEnv --> Artifacts[ Local or Learner-owned Artifacts ]
    Artifacts --> Portfolio[ Foundry Portfolio References and Evidence ]
```

**External actors and systems**

- **Learner:** uses Foundry as guest or signs in with GitHub.
- **GitHub OAuth:** the only account sign-in provider in the approved scope.
- **GitHub repositories:** learner-owned portfolio and project storage; optional integration, not mandatory for completing a learning path.
- **Learner environment:** the learner's browser, operating system, local processes, containers, virtual machines, home lab or an optional institution-provided environment.
- **PostgreSQL service:** stores signed-in account records and small evidence metadata. It does not host arbitrary lab execution or large project artifact files.

## 2.3 Runtime/container view

```mermaid
flowchart TB
    subgraph Browser[ Learner Browser ]
        SPA[ React + TypeScript + Vite SPA ]
        Query[ TanStack Query: API Cache ]
        UIState[ Zustand: Shared UI State ]
        LabMachine[ XState: Complex Lab State Machines ]
        Dexie[ Dexie / IndexedDB ]
        CM[ CodeMirror 6 ]
        WebWorkers[ Dedicated Web Workers / WASM ]
        SPA --> Query
        SPA --> UIState
        SPA --> LabMachine
        SPA --> Dexie
        SPA --> CM
        SPA --> WebWorkers
    end
    subgraph Edge[ Cloudflare Runtime ]
        Static[ Static Vite Assets ]
        Hono[ Hono API Routes ]
        BA[ Better Auth: GitHub OAuth Sessions ]
        Adapters[ Cloudflare Adapter Layer ]
        Static --> SPA
        Hono --> BA
        Hono --> Adapters
        Adapters --> Hyperdrive[ Hyperdrive Binding ]
    end
    subgraph Data[ Data Service ]
        Neon[(Neon PostgreSQL)]
    end
    Hyperdrive --> Neon
```

The default deployment should serve the frontend and API from the **same browser origin**. This avoids depending on cross-site cookies or third-party-cookie exceptions for authentication. The preferred zero-domain deployment is a Cloudflare Worker with static assets and Hono API routes on the same `*.workers.dev` origin. Cloudflare Pages remains an approved static Vite hosting target; where it is used, configure a same-origin API route/Worker integration before enabling cookie-based sign-in. If that cannot be provided, the Pages deployment remains guest-capable and must not weaken authentication security to force cross-origin cookies to work.

## 2.4 Main architectural components

| Component | Responsibility | Must not become |
|---|---|---|
| Web application | Navigation, content presentation, learning experiences, labs, workspace UI, account UI and portfolio views | A server-side execution environment or an always-online-only interface |
| Content package | Versioned domains, topics, concepts, relationships, experience definitions, references and learning assets | A hidden, unversioned set of hard-coded page strings |
| Experience runtime | Common lifecycle and contracts for playgrounds, labs, challenges and projects | A universal engine that forces every subject into the same interaction model |
| Local storage | Guest progress, bookmarks, notes, local investigation state and import/export | A continuous bidirectional sync engine |
| Browser execution | Bounded browser-native or WASM experiments in workers | A security guarantee for arbitrary hostile JavaScript |
| Hono API | Authenticated account operations and validated data access | A place to run user-submitted source code |
| Better Auth | GitHub OAuth flow and application sessions | An email/password identity system or GitHub repository permission system |
| PostgreSQL | Signed-in account records, structured progress, notes and evidence metadata | Blob storage, code execution or a graph database by default |
| Cloudflare adapter | Runtime wiring, secrets, Hyperdrive and deployment-specific integration | A source of domain rules or portable application logic |
| Learner-owned environments | Real engineering practice where browser execution is insufficient | A paid Foundry-hosted prerequisite |

## 2.5 Core data-flow patterns

### Guest learning

1. The browser downloads the static application and versioned content.
2. The learner explores content and starts an experience.
3. Experience state is held in the relevant runtime state machine and local application state.
4. Durable guest progress, notes, bookmarks and evidence metadata are written to IndexedDB through the storage repository.
5. The learner can export a versioned Foundry data bundle.
6. No account API is required.

### Signed-in learning

1. The learner signs in with GitHub OAuth.
2. Better Auth establishes a server-managed session.
3. The client calls the Hono API over the same origin.
4. Hono authenticates the session and authorizes every account-owned record by user ID.
5. The application service validates the operation and calls a repository.
6. The repository performs a parameterized PostgreSQL operation through the Cloudflare database adapter.
7. The API returns a small typed response. TanStack Query caches it in memory for UI responsiveness.

### First guest-to-account transition

The application does not automatically reconcile two continuously changing data stores. It offers an explicit, one-time guest-data import with preview, selection, conflict decisions, idempotent commit and verification. The original guest data is retained until the learner confirms the import result.

### Local engineering execution

Foundry provides the learning objective, files, configuration, test instructions and evidence format. The learner runs real tools locally when the objective requires them. Foundry stores small evidence summaries and references—not a copy of every repository, file, log or database image.

---

# 3. Approved architecture decisions

This section is the decision register. “Approved” records a design choice; the validation section later records implementation tests that must still be performed.

| ID | Decision | Status | Consequence |
|---|---|---|---|
| ADR-001 | Use a modular monolith initially; do not create microservices without measured need. | Approved | Shared domain modules; explicit package boundaries. |
| ADR-002 | Use React, TypeScript and Vite for the web client. | Approved | Static SPA; no mandatory SSR. |
| ADR-003 | Use React Router for navigation. | Approved | Route state is shareable and deep-linkable on supported hosts. |
| ADR-004 | Use Tailwind CSS, CSS custom properties/design tokens and Radix UI primitives. | Approved | Consistent and accessible UI foundation. |
| ADR-005 | Use TanStack Query for remote server state, Zustand for shared client/UI state and XState for complex lab lifecycles. | Approved | Three clear state responsibilities; do not duplicate a state source. |
| ADR-006 | Use Dexie over IndexedDB for guest/local durable data. | Approved | Local-first guest mode and explicit export/import. |
| ADR-007 | Use PostgreSQL for signed-in account data, accessed only through the Hono API. | Approved | Never expose database credentials or browser-to-database access. |
| ADR-008 | Use Drizzle ORM and version-controlled SQL migrations. | Approved | Relational schema remains portable PostgreSQL. |
| ADR-009 | Use Hono for the API, with host-agnostic application logic and deployment adapters. | Approved | Cloudflare is a runtime adapter, not the domain architecture. |
| ADR-010 | Use Cloudflare Workers as the preferred hosted runtime for Hono; do not use Neon Functions as the API host. | Approved | Cloudflare Worker/Static Assets deployment; portable Node adapter remains possible. |
| ADR-011 | Use Neon PostgreSQL as the preferred managed database while preserving standard PostgreSQL portability. | Approved | No Neon-specific feature is mandatory to understand or export core data. |
| ADR-012 | Use Cloudflare Hyperdrive for the preferred Cloudflare-to-Neon connection. Isolate every Hyperdrive reference inside `adapters/cloudflare/`. | Approved | No Hyperdrive import or binding leaks into application/domain packages. |
| ADR-013 | Document `@neondatabase/serverless` as the zero-Hyperdrive-configuration fallback driver. | Approved | Fallback still requires a Neon connection string and must be tested for transaction needs. |
| ADR-014 | Use Better Auth with GitHub OAuth as the only sign-in method. No email/password authentication. | Approved | No password storage, password reset or password-hashing path. |
| ADR-015 | Keep guest and signed-in modes distinct. Guest data is local; account data is server-authoritative. First login uses explicit one-time import. | Approved | No permanent event-sourced sync/replay engine. |
| ADR-016 | Do not implement background bidirectional sync or silent conflict resolution. | Approved | Offline local drafts require explicit user submission/import. |
| ADR-017 | Use CodeMirror 6 as the sole embedded code editor. Do not bundle Monaco. | Approved | Reusable CodeMirror configurations; no second editor engine. |
| ADR-018 | Do not require a service worker or PWA offline caching in the baseline. | Approved | Static HTTP caching and IndexedDB; offline support is explicit and progressive. |
| ADR-019 | Use Cloudflare static hosting for the Vite frontend; list Cloudflare Pages as an approved static host, with GitHub Pages and local build as portable fallbacks. | Approved | Static guest mode remains host-independent. Same-origin is required for the default cookie-authenticated deployment. |
| ADR-020 | Use GitHub repositories for learner-owned portfolio artifacts where useful; repository integration is optional. | Approved | Learner can also work locally and export/download without GitHub integration. |
| ADR-021 | Do not make AI, a paid model API, remote compute or shared execution a baseline dependency. | Approved | AI remains curriculum subject matter, not an initial platform service. |
| ADR-022 | Use browser-local SQLite through WebAssembly and a dedicated Worker for the first database experiment. | Approved with validation gate | Actual SQL/query-plan behavior; package API and browser headers must be proven in the vertical slice. |
| ADR-023 | Assess learning through layered tests, reasoning, experiments and evidence—not one score. | Approved | Evidence records include provenance and trust level. |
| ADR-024 | Make all execution classes explicit and select them according to educational fidelity and risk. | Approved | Browser simulation is not an automatic substitute for local real systems. |

## 3.1 Authentication decision in detail: GitHub OAuth only

GitHub OAuth is the only sign-in provider in the approved scope. There is no email/password login, password reset, magic-link authentication, Google login or anonymous cloud account.

Reasons:

- It avoids building and maintaining password creation, password reset, credential recovery and password-hashing flows.
- It avoids performing expensive password-hashing work on Cloudflare Workers Free, whose per-request CPU allowance is 10 ms at the time of this document.
- It keeps account identity tied to a stable provider account ID rather than treating a changeable email address as the identity key.
- It aligns with the optional GitHub-owned portfolio path while keeping repository access a separate permission grant.

This does **not** mean every authentication request will fit inside 10 ms automatically. OAuth callback parsing, cryptographic checks, session creation, database work and library initialization still consume CPU. The Better Auth flow must be profiled under the real Worker runtime. The CPU budget is a hard test constraint, not an assumption that OAuth is cost-free.

Guest access remains available without GitHub. Signing in is for account-backed continuity and portfolio convenience, not a precondition for entering Foundry.

## 3.2 GitHub OAuth versus GitHub repository permissions

These are separate concerns:

- **GitHub OAuth sign-in:** establishes which GitHub account is signing in. Use the minimum profile/email scopes required by Better Auth. The current Better Auth GitHub provider guide requires the `user:email` scope; do not request broad repository scopes merely for login.
- **GitHub repository integration:** use a separate, read-only GitHub App installation restricted to selected repositories, with the smallest required permissions. This is approved target architecture and is implemented in Phase 6. Do not reuse a sign-in access token as a repository credential.
- **Manual portfolio path:** learners can create a repository themselves, use a downloadable starter, push from their own Git client, or keep the project locally. This remains fully supported.

The initial release may simply link to the learner's GitHub profile or repository. Automated repository creation is optional and not a prerequisite for evidence or project completion.

## 3.3 Cloudflare database adapter decision in detail

The approved order is:

1. **Preferred:** Cloudflare Worker runtime → Cloudflare Hyperdrive binding → Neon PostgreSQL.
2. **Fallback:** Cloudflare Worker runtime → `@neondatabase/serverless` → Neon PostgreSQL, without provisioning Hyperdrive.
3. **Portable development/self-host path:** Node.js adapter → standard PostgreSQL connection/driver → a local or independently hosted PostgreSQL server.

The Hyperdrive binding, `env.HYPERDRIVE`, connection-string handling and Cloudflare-specific driver bootstrap must exist only under `adapters/cloudflare/`. Domain services, route modules, repository contracts and content packages must not import Cloudflare-specific modules.

The fallback is **zero additional Hyperdrive setup**, not literally zero configuration: it still needs a securely supplied Neon connection string, compatible driver mode and tested transaction behavior. Use the fallback where it simplifies deployment or local diagnosis; prefer Hyperdrive for the default Worker-to-Neon path.

### Request-scoped database and Better Auth lifecycle (critical Cloudflare constraint)

Cloudflare Workers do not permit a database connection or other I/O object created during one request to be reused by a later request. Hyperdrive maintains the connection pool near the origin database, so the Worker should create a lightweight database client inside each request handler and let that request-scoped client end with the invocation. Never put a live `pg` client, `postgres.js` client, `Pool` or connection-backed Drizzle instance in module-global state.

Better Auth has the same lifecycle constraint: its Cloudflare guide warns against a module-scope auth instance that closes over a live connection client, including one routed through Hyperdrive. The approved implementation therefore uses an auth factory/request handler that constructs the database client, Drizzle instance and Better Auth instance within the current request context. This is an intentional adapter detail, not a second auth architecture. It must be tested for Worker CPU use because constructing the auth instance per request has a cost.

For the preferred path, the Cloudflare adapter creates a request-scoped native PostgreSQL client using `env.HYPERDRIVE.connectionString`, then passes a Drizzle adapter to the request-scoped Better Auth instance and application services. Hyperdrive retains origin-side pooling after the Worker invocation ends. Keep this lifecycle in `adapters/cloudflare/`; no domain or feature package opens a connection itself. For Better Auth multi-record operations (user, provider-account and session writes), enable the Drizzle adapter's transaction support (`transaction: true`) when supported by the pinned adapter version and selected connection driver. Do not rely on the adapter's non-transactional default for an operation whose correctness requires those writes to commit or roll back together. Record the exact Better Auth/Drizzle adapter versions and test the failure path before release.

The `@neondatabase/serverless` fallback has distinct connection modes. Its HTTP mode (`neon()` with Drizzle's Neon HTTP driver) avoids a live client connection and is suitable for single queries and supported non-interactive batches, but it is not a drop-in replacement for every interactive transaction. When an auth or application operation requires interactive transaction semantics, use a request-scoped WebSocket `Pool`/`Client` from `@neondatabase/serverless` with the corresponding Drizzle adapter, and create/use/close it entirely within one Worker invocation. Do not silently disable transaction guarantees just to make an HTTP-only driver fit. The proof-of-concept gate must verify Better Auth's user/account/session creation and rollback behavior on the actual selected driver.

## 3.4 Frontend hosting decision in detail

The frontend is a Vite static build. Approved deployment targets:

| Target | Role | Authentication / persistence capability |
|---|---|---|
| Cloudflare Workers Static Assets + Hono Worker | Preferred same-origin hosted deployment; serves Vite files and `/api/*` on one origin | Guest and signed-in modes, subject to Worker/Neon quotas and successful auth profiling. |
| Cloudflare Pages | Approved static Vite host; can also participate in a same-origin Worker integration | Guest mode always; signed-in mode only when same-origin API routing/cookie behavior is configured and tested. |
| GitHub Pages | Portable static fallback | Guest/local-only mode; do not publish private learner data or rely on it for an API. |
| Local build / local static server | Independent developer and learner fallback | Guest/local mode; account features require a reachable configured API. |

Cloudflare's current guidance favors Workers with Static Assets for new full-stack apps. This is why the preferred same-origin hosted topology uses one Worker entry point to serve static assets and Hono API routes. Cloudflare Pages is still explicitly supported as a static host; it is not the only deployment route.

For a separate Pages hostname and Worker hostname, do not assume cookies will work as first-party cookies. Prefer same-origin routing or use the single Worker-plus-assets topology. Do not “solve” the issue by putting long-lived session tokens in `localStorage`.

---

# 4. Frontend high-level design

## 4.1 Frontend technology baseline

| Concern | Approved technology | Architectural use |
|---|---|---|
| Language | TypeScript | Strictly typed application and UI code. |
| UI framework | React | Component model and interactive interfaces. |
| Build/dev server | Vite | Development server and static production build. |
| Routing | React Router | Domain/topic/experience navigation and deep links. |
| Styling | Tailwind CSS + CSS custom properties | Utility styling and centrally managed design tokens. |
| Accessible primitives | Radix UI | Dialogs, menus, popovers, tabs and other complex controls. |
| Motion | Motion (`motion` package) | Purposeful state and transition animation; respect reduced motion. |
| Remote server state | TanStack Query | Request lifecycle, caching, retry policy and invalidation for API data. |
| Shared client state | Zustand | Small cross-component UI state such as active workspace context. |
| Complex workflow state | XState v5 | Explicit state machines for labs, challenges and multi-step activities. |
| Browser persistence | Dexie + IndexedDB | Guest progress, notes, bookmarks, drafts and local state. |
| Embedded editor | CodeMirror 6 | Code/SQL/JSON/YAML editing surfaces. |
| Diagramming | Mermaid, React Flow and D3 | Text-authored diagrams, node editing and custom data visualizations. |
| Validation | Zod | Runtime validation of client data, content contracts and API payloads. |
| Content | Markdown/MDX + YAML/JSON metadata | Version-controlled educational content and structured experience definitions. |

No server-side rendering is required for the initial product. The content is public and can be delivered as static build assets. The client must not need a database connection to render core curriculum content.

## 4.2 Frontend responsibility boundaries

The web client is divided into feature modules that communicate through stable contracts. A suggested module set is:

- **Application shell:** global navigation, search entry, responsive layout, route boundaries, account controls and error boundaries.
- **Explore:** domains, subjects, topics, concepts, prerequisites, relationships and learning depths.
- **Playground:** mechanism visualizations and interactive state inspection.
- **Labs:** scenario, hypothesis, experiment controls, result interpretation, notes and reset.
- **Challenges:** task statement, constraints, editor/runtime adapter, tests, hints and submission/evidence.
- **Projects:** project overview, milestones, system model, artifacts and decision records.
- **Portfolio:** evidence index, project/repository references and capability observations.
- **Workspace:** active investigations, notes, bookmarks, recent work and draft state.
- **Environment guidance:** tool prerequisites, setup modes, validation and recovery.
- **Account:** GitHub sign-in/out, session display and explicit guest import/export.

Do not create a separate application or deployment for each feature. The modules are code ownership and user-experience boundaries within one SPA.

## 4.3 State ownership rules

The three state tools have separate jobs. Do not use all three for the same value.

| State category | Owner | Examples |
|---|---|---|
| Server-authoritative state | TanStack Query + API | Signed-in progress, bookmarks, saved notes, evidence records and preferences. |
| Shared transient UI state | Zustand | Open side panel, selected workspace tab, unsaved global view preference, current navigation context. |
| Multi-step experience lifecycle | XState | Lab not initialized/ready/running/paused/completed/failed; controlled recovery and transitions. |
| Durable guest state | Dexie / IndexedDB | Guest progress, saved items, notes, local investigation checkpoint and local evidence. |
| Component-local state | React state/hooks | Temporary input state, local expansion, focused control. |
| Editor buffer | CodeMirror state | In-progress text; saved explicitly to local/server workspace through the owning feature. |

Rules:

1. TanStack Query is not the local persistence layer. Query cache is a cache, not the canonical user database.
2. Zustand must not duplicate API entities as another server-state store.
3. XState models lifecycle and valid transitions. It should not become an alternative generic application database.
4. Dexie is authoritative for guest-owned durable data. It is not a hidden event log waiting to synchronize.
5. Signed-in writes go to the Hono API. If a write cannot reach the API, the UI reports the failure and may offer a separately saved local draft or export; it does not silently claim that the account record was saved.

## 4.4 Navigation and context preservation

A navigation context should be serializable and restorable. Typical context fields:

```ts
interface LearningContext {
  entryPoint: "knowledge" | "problem" | "project";
  experienceId?: string;
  experienceVersion?: string;
  currentStepId?: string;
  returnTo?: string;
  focusedConceptId?: string;
  activeWorkspaceId?: string;
}
```

The exact implementation may use route state, URL parameters and a small persisted active-workspace record. Do not store a large experiment database or source artifact inside a URL.

When a learner opens a concept from a lab, Foundry must preserve the original investigation's step, hypothesis, experiment settings, last result and return path. The implementation may persist that checkpoint locally or to the account API according to the current mode.

## 4.5 Design system and accessibility

- Use design tokens for color, typography, spacing, radii, borders, elevation, focus, motion and density.
- Use Radix primitives for complex controls rather than hand-rolling inaccessible widgets.
- Target WCAG 2.2 AA as the design and test baseline.
- Support keyboard-only interaction, visible focus, appropriate semantics, screen readers, reduced motion and non-color status cues.
- Provide touch-friendly controls and responsive layouts.
- Do not make core knowledge content desktop-only. Complex workspaces should reflow into a meaningful sequence on mobile rather than merely shrinking columns.
- Every visualization needs an objective, labels/legend, accurate model, explicit simplifications and a text or non-animated equivalent where necessary.
- Loading, empty, error, success, disabled, reset and destructive states are part of the feature, not final polish.

---

# 5. Content, curriculum and experience architecture

## 5.1 Content delivery model

**Curriculum content is version-controlled static content in the repository for the initial architecture.** It is built and delivered with the Vite frontend. This makes content independently available in guest mode, avoids a paid CMS and keeps educational changes reviewable in Git.

The architecture does not prohibit a future authoring interface. A CMS or content service should be introduced only when contributor workflow, editorial permissions, search/indexing or content volume demonstrates a real need.

## 5.2 Content representation

Use Markdown/MDX for explanations and prose, plus YAML or JSON metadata for stable identifiers, relationships, outcomes and experience contracts. Validate metadata and embedded structured data at build time with Zod or JSON Schema.

Suggested content hierarchy:

**Domain → Subject → Topic → Concept → Mechanism → Implementation → Engineering relevance**

Not every content item must use every level. The hierarchy is a knowledge model, not a requirement to create unnecessary pages.

Suggested domain metadata:

```yaml
id: databases-data-engineering
slug: databases-data-engineering
title: Databases and Data Engineering
summary: Data models, query execution, storage, consistency and data systems.
order: 6
curriculumVersion: 1
```

Suggested topic metadata:

```yaml
id: database-indexing
slug: indexing
domainId: databases-data-engineering
level: intermediate
learningDepths:
  - understand
  - implement
  - investigate
prerequisites:
  - relational-data-model
  - sql-filtering
relationships:
  - type: builds-on
    targetId: relational-data-model
  - type: investigated-by
    targetId: why-is-this-api-slow
```

These examples describe the conceptual content contract. Production content files must pass the versioned schema validator before publication.

## 5.3 Core content entity types

| Entity | Purpose | Example identity |
|---|---|---|
| Domain | One of the ten main curriculum areas | `databases-data-engineering` |
| Subject | Broad branch within a domain | `database-internals` |
| Topic | Coherent learning unit | `query-execution` |
| Concept | Named idea or principle | `b-tree` |
| Mechanism | Internal process or behavior | `b-tree-node-split` |
| Implementation | Concrete implementation or exercise | `sqlite-index-lab` |
| System case study | A documented or illustrative real-world system study | `payment-processing-flow` |
| Learning objective | Observable learner outcome | `interpret-query-plan` |
| Experience | A reusable lab, playground, challenge or project definition | `why-is-this-api-slow` |
| Reference | External source, paper, specification or documentation | Stable URL and citation metadata |

Each entity should have a stable opaque ID and a readable slug. A slug may change for navigation, but the stable ID must not be silently reassigned to a different concept.

## 5.4 Knowledge relationships

The graph is represented as explicit, validated edge records in content metadata. Initial relationship types include:

- `prerequisite-for`
- `builds-on`
- `related-to`
- `implemented-by`
- `used-in`
- `investigated-by`
- `demonstrated-through`
- `contrasts-with`

The build pipeline must check that every referenced entity exists, relationships are valid for the target entity type, IDs are unique and prerequisite graphs do not contain accidental cycles. Cycles may be permitted for non-prerequisite relationships.

Do not introduce Neo4j or another graph database for the initial knowledge map. The content graph is static and small enough to ship as validated files and query in the client. PostgreSQL can store user-specific references and search metadata later if needed.

## 5.5 Experience manifest contract

An experience should declare its learning purpose, scope, execution class, prerequisites, state model, evidence outputs and fidelity limits. A simplified conceptual contract:

```ts
interface ExperienceManifest {
  id: string;
  version: string;
  kind: "playground" | "lab" | "challenge" | "project" | "case-study";
  title: string;
  summary: string;
  domains: string[];
  learningObjectives: string[];
  capabilityDimensions: CapabilityDimension[];
  prerequisites?: string[];
  execution: {
    class:
      | "conceptual-simulation"
      | "browser-local"
      | "learner-local"
      | "learner-managed-environment"
      | "optional-external"
      | "prepared-trace";
    environmentRequirements?: string[];
    networkPolicy: "none" | "explicit-allowlist" | "learner-managed";
    resourceNotes?: string[];
  };
  fidelity: {
    type: "conceptual" | "simulated" | "real-local-execution" | "measured-system" | "prepared-evidence";
    assumptions: string[];
    limitations: string[];
  };
  evidenceTypes: string[];
  resetPolicy: "resettable" | "checkpointed" | "project-persistent";
}
```

The production schema should be versioned, validated and split into composable contracts as needed. The manifest does not dictate the UI layout. It ensures the platform can reason consistently about what the experience teaches and what its execution can demonstrate.

## 5.6 Learning experience contract

A topic, lab or project should make clear:

- Why the learner is here.
- What they should understand or be able to do.
- What problem or real-system context motivates the activity.
- What action is expected.
- What feedback means.
- What evidence can demonstrate learning.
- What assumptions or simplifications apply.
- What useful next step is available.

Use the flexible pattern:

**Purpose → Context → Understand → Predict → Explore → Apply → Feedback → Demonstrate → Reflect**

This is a design aid, not a rigid template every content item must follow.

## 5.7 Five learning depths

Support five flexible levels using stable `snake_case` machine-readable IDs across content metadata, progress records and APIs:

| ID | Display label | Focus |
|---|---|---|
| `understand` | Understand | Purpose, vocabulary, mental model and basic mechanism. |
| `implement` | Implement | Construct a simple implementation or concrete example. |
| `investigate` | Investigate | Inspect behavior, reproduce problems and collect evidence. |
| `engineer` | Engineer | Apply the concept in a broader system with constraints and trade-offs. |
| `explore_innovate` | Explore and innovate | Compare alternatives, extend, research or explore open-ended problems. |

Depths are not mandatory gates. A learner may skip material they already understand, while prerequisites and diagnostics can still be made visible.

## 5.8 Content quality, fidelity and versioning

- Every learning objective must be tied to a defined capability or meaningful knowledge outcome.
- Every measurement must identify whether it is real, simulated or prepared.
- Real system descriptions must distinguish publicly documented facts, common industry patterns and Foundry's illustrative architectures.
- Do not claim knowledge of proprietary internals without public evidence.
- Each content entity and experience has a stable ID and version.
- A material lab or test change increments the experience/test version. Existing evidence retains the version under which it was created.
- Content revisions must not silently reinterpret saved evidence.
- References include a source URL, access date and relevant publication/version date where applicable.
- Use a release manifest or commit SHA to reproduce the content build.

### Immutable content release manifest

Build `content-release-manifest.json` alongside the static content release. Each entry contains stable content ID, content type, content version, schema version, relative asset path and SHA-256 digest. Publish the manifest, hash file, locale-specific search index and content assets as one immutable release. The API validates submitted `contentId`/`contentVersion` against a known release manifest; it rejects unknown IDs/versions and distinguishes active, archived and invalid content. Historical versions remain addressable for existing progress/evidence where supported. Never silently reinterpret an old evidence record against the latest content. The manifest is bundled with or served from the same versioned static release so API validation does not depend on a separately paid content service.

### Search index contract

Build `dist/search/manifest.json` plus locale-specific `index.json` and `documents.json` files. Search documents expose stable content ID, title, summary, content type, domain/topic IDs, keywords, aliases and route/path. Public static indexes contain no learner-private data. Merge the public index with guest IndexedDB notes/bookmarks or, for signed-in mode, the private search endpoint `GET /api/v1/search/private?q=...&types=notes,bookmarks`. Normalize results to a shared result shape and deduplicate by resource identity. MiniSearch runs client-side; no paid hosted search service is required.

---

## 5.9 Versioned content and assessment schemas

Content types are validated with versioned schemas at build time and at API trust boundaries. The minimum shared contracts are:

- **Environment Setup Guide:** guide ID/version; tool; supported versions/platforms; hardware/resource requirements; prerequisites; mode (`guided`, `quick`, `verify_existing`, `advanced_custom`); steps/commands; expected outputs; verification; troubleshooting; cleanup; safety; references and review date.
- **Progressive hint sequence:** six optional hint levels (`clarify_task`, `surface_concept`, `small_hint`, `diagnostic_action`, `stronger_hint_or_partial_example`, `full_explanation`), with learning objective, reveal order, prerequisites and optional learner action. The UI does not force a learner through every hint.
- **System Case Study:** ID/version; purpose/context; facts versus illustrative assumptions; architecture components; flows; interfaces; failure modes; scaling/reliability; trade-offs; diagrams; related concepts; labs; sources and review date.
- **Rubric:** ID/version; objectives; capability dimensions; criteria; performance-level descriptors; evidence requirements; evaluator type; feedback and limitations. Rubrics do not emit a universal learner score.
- **Local test-runner result:** schema version; runner version; activity ID/version; suite ID/version; run ID; timestamp/duration; runtime; status/pass/fail/skip; checks and measurements. Exclude secrets and arbitrary uploaded files.

Unknown schema versions are rejected or explicitly migrated; they are never silently interpreted as the current shape.

# 6. Backend high-level design

## 6.1 Backend baseline

| Concern | Approved technology | Notes |
|---|---|---|
| HTTP application | Hono | Portable Web Standards-oriented routing and middleware. |
| Runtime preference | Cloudflare Workers | API runtime; not Neon Functions. |
| Authentication | Better Auth | GitHub OAuth only. |
| Database | PostgreSQL via Neon initially | Standard PostgreSQL schema; provider replaceable. |
| ORM and schema | Drizzle ORM | Typed SQL access and migrations. |
| Validation | Zod | Validate path, query, body and imported guest data. |
| Database connection | Cloudflare Hyperdrive | Preferred Cloudflare-to-Neon path. |
| Fallback DB driver | `@neondatabase/serverless` | Avoids Hyperdrive provisioning; connection string still required. |
| Portable runtime | Node.js adapter | Local testing, self-hosting or alternative runtime. |

## 6.2 Backend modules

The Hono application is composed from modules with explicit responsibilities:

1. **HTTP routing:** request methods, path parsing, route composition and response formatting.
2. **Authentication boundary:** Better Auth routes, current-user resolution and session checks.
3. **Authorization middleware:** ensures a signed-in identity is present and passes ownership scope into the service layer.
4. **Application services:** use cases such as save progress, add evidence, preview import and commit import.
5. **Domain logic:** progress transitions, capability/evidence rules, import merge rules and content-version checks.
6. **Repository contracts:** interfaces for account, progress, notes, bookmark, evidence and import persistence.
7. **Database repositories:** PostgreSQL implementations using Drizzle.
8. **Runtime adapters:** Cloudflare bindings and Node.js environment wiring.

Domain/application services must not read `env.HYPERDRIVE`, `process.env`, Cloudflare globals or provider secrets. They receive constructed repositories and typed configuration through dependency injection. Database clients and the Better Auth instance are request-scoped in the Cloudflare adapter: no connection, pool or connection-backed Drizzle object may be cached across Worker invocations. Hyperdrive's origin-side pool is the reusable pool; the Worker-side client is not.

## 6.3 API is not an execution server

The API must not evaluate learner-provided source code, execute uploaded binaries, run arbitrary shell commands or launch containers. It validates and persists small records only. Practical computation happens in browser-local code or learner-controlled environments.

There is no code-execution endpoint in the initial API contract.

## 6.4 Host-agnostic Hono core

Hono supports multiple runtimes. Preserve this portability by keeping the application composition separate from the runtime entry point.

- `packages/api-core` contains the Hono app composition, routes, middleware contracts and use-case services.
- `apps/api-worker/adapters/cloudflare` wires the Cloudflare Worker environment, Hyperdrive, secrets and deployment-specific request context.
- `apps/api-worker/adapters/node` wires the Node runtime and a standard PostgreSQL driver for local/self-host use.
- A deployment entry point calls the same application factory and passes its adapter dependencies.

Do not create two independent business-logic implementations for Cloudflare and Node. Runtime differences belong in adapters.

## 6.5 HTTP API versioning

- Prefix application routes with `/api/v1`.
- Keep Better Auth endpoints under `/api/auth/*` and delegate them to Better Auth.
- Use JSON request/response contracts, except where a documented download/export endpoint uses a file response.
- Validate all request input and response-critical records.
- Use stable machine-readable error codes.
- Paginate list endpoints. Never return an unbounded learner history or evidence set.
- Prefer explicit resource routes over a generic query language.
- Use `Cache-Control: no-store` for authenticated personal data unless a narrowly defined response is explicitly safe to cache.
- Do not cache authentication callbacks or session responses at the CDN.

## 6.6 API error contract

Errors use a consistent envelope:

```json
{
  "error": {
    "code": "VALIDATION_FAILED",
    "message": "The supplied progress record is not valid.",
    "requestId": "req_01J...",
    "details": [
      { "field": "contentId", "reason": "unknown_content_id" }
    ]
  }
}
```

`details` is optional and must not expose secrets, SQL text, stack traces, database credentials or internal service topology. Production responses use safe messages; detailed stack traces remain in redacted server logs.

Common codes include:

| Code | Meaning | Typical HTTP status |
|---|---|---:|
| `UNAUTHENTICATED` | No valid signed-in session | 401 |
| `FORBIDDEN` | Authenticated user does not own or cannot access the resource | 403 |
| `NOT_FOUND` | Requested resource does not exist or is not visible | 404 |
| `VALIDATION_FAILED` | Request body, path or query failed validation | 400 or 422 |
| `CONFLICT` | Explicit idempotency or uniqueness conflict requiring user action | 409 |
| `PRECONDITION_FAILED` | Stale `If-Match` revision header on a versioned resource | 412 |
| `PRECONDITION_REQUIRED` | Missing required `If-Match` header on a versioned update | 428 |
| `RATE_LIMITED` | Request quota/rate limit reached | 429 |
| `SERVICE_UNAVAILABLE` | Database/provider unavailable or quota-exhausted dependency | 503 |
| `INTERNAL_ERROR` | Unexpected server failure | 500 |

Do not leak whether another learner owns a particular record. Where that would disclose another user's resource existence, return the same public response as not found.

---

# 7. Low-level design and repository structure

## 7.1 Monorepo layout

Use one Git repository and a `pnpm` workspace with two applications, three shared packages and one top-level `content/` directory. Keep UI components, diagrams, browser API client, local Dexie storage and experience runtime as clean internal modules inside `apps/web` until a genuine reuse boundary justifies extraction.

```text
foundry/
├── apps/
│   ├── web/                         # React SPA, features, UI, routing, editor, diagrams, Dexie storage, API client
│   │   ├── src/
│   │   │   ├── app/                 # router, providers, shell, error boundaries
│   │   │   ├── features/            # explore, playground, labs, challenges, projects, portfolio, workspace, account
│   │   │   ├── components/          # shared UI design-system components
│   │   │   ├── runtime/             # experience runtime adapters and Worker orchestration
│   │   │   ├── storage/             # Dexie schema, guest repositories and export/import
│   │   │   ├── api/                 # typed browser API client
│   │   │   ├── hooks/
│   │   │   ├── styles/
│   │   │   └── main.tsx
│   │   ├── public/
│   │   └── vite.config.ts
│   │
│   └── api-worker/                  # Cloudflare Worker entry point, bindings, deployment config and runtime adapters
│       ├── src/
│       │   └── index.ts             # thin Cloudflare Worker entry point
│       ├── adapters/
│       │   ├── cloudflare/
│       │   │   ├── env.ts
│       │   │   ├── auth.ts
│       │   │   ├── database/
│       │   │   │   ├── hyperdrive.ts
│       │   │   │   └── neon-serverless-fallback.ts
│       │   │   ├── logging.ts
│       │   │   └── request-context.ts
│       │   └── node/
│       │       ├── database.ts
│       │       └── server.ts
│       └── wrangler.jsonc
│
├── packages/
│   ├── api-core/                    # Hono app, routes, application services, authz and repository interfaces
│   ├── database/                    # Drizzle schema, PostgreSQL repositories and SQL migrations
│   └── shared/                      # domain types, API contracts, content/assessment schemas and shared Zod validation
│
├── content/                         # single canonical source for curriculum, experiences, labs, challenges, projects and case studies
├── docs/
│   ├── 01_PRODUCT_VISION_AND_REQUIREMENTS.md
│   ├── 02_COMPLETE_PRODUCT_BLUEPRINT.md
│   └── 03_TECHNICAL_ARCHITECTURE_AND_DESIGN.md
├── scripts/                         # content validation, index generation, export and local dev utilities
├── tests/                           # cross-package contract and end-to-end test helpers
├── package.json
├── pnpm-workspace.yaml
├── pnpm-lock.yaml
└── README.md
```

The three canonical documents live under `docs/`; the repository root contains `README.md` with links to them rather than duplicate copies.

## 7.2 Import direction and dependency rules

Use a dependency direction that keeps product rules portable:

```mermaid
flowchart TB
    UI[apps/web UI and Features] --> Runtime[apps/web Experience Runtime]
    UI --> Client[apps/web API Client]
    UI --> Storage[apps/web Local Storage]
    Runtime --> Shared[packages/shared: Domain, Contracts & Schemas]
    Client --> Shared
    API[packages/api-core: Hono & Services] --> Shared
    API --> DB[packages/database: Drizzle & Repositories]
    Cloudflare[apps/api-worker/adapters/cloudflare] --> API
    Cloudflare --> DB
    Node[apps/api-worker/adapters/node] --> API
    Node --> DB
```

Rules:

- `packages/shared` must not import React, Hono, Drizzle, Cloudflare or browser storage.
- Content validation schemas in `packages/shared` must not import feature UI components.
- `packages/api-core` must not import Cloudflare bindings or environment globals.
- `apps/api-worker/adapters/cloudflare/` is the only area permitted to import `cloudflare:*`, reference `env.HYPERDRIVE` or initialize the Hyperdrive driver.
- `apps/api-worker/adapters/node/` owns Node-specific entry and database connection logic.
- Feature modules inside `apps/web/src/features/` may use shared UI and `packages/shared`, but must not import another feature's private implementation files. Cross-feature interaction uses public feature contracts.
- The browser API client imports API contracts from `packages/shared`, not database models from `packages/database`.
- Local persistence (`apps/web/src/storage/`) and server repositories (`packages/database`) expose equivalent domain-level operations where useful, but they are separate implementations with different authority rules.

## 7.3 Frontend feature module structure

Each product feature should expose a small public surface. For example:

```text
features/labs/
├── components/
├── routes/
├── state/
│   ├── lab.machine.ts
│   └── lab.selectors.ts
├── services/
├── storage/
├── types/
└── index.ts
```

Do not create a general-purpose plugin architecture before at least two or three genuinely different features demonstrate that extension points are needed. Prefer explicit composition and typed manifests.

## 7.4 Lab lifecycle state machine

An experience can use XState where it has meaningful states and transitions. A baseline lab lifecycle:

```mermaid
stateDiagram-v2
    [*] --> NotStarted
    NotStarted --> Initializing: start
    Initializing --> Ready: setup complete
    Initializing --> Failed: setup error
    Failed --> Initializing: retry
    Ready --> Running: run experiment
    Running --> Paused: pause
    Paused --> Running: resume
    Running --> Completed: completion conditions met
    Running --> Failed: execution error
    Ready --> Resetting: reset
    Running --> Resetting: reset/cancel
    Paused --> Resetting: reset
    Completed --> Resetting: run again
    Failed --> Resetting: reset
    Resetting --> Ready: clean state recreated
```

State machine requirements:

- State transitions are explicit and validated.
- Reset is idempotent and returns the experience to a documented known state.
- Long-running work has visible status and cancellation where the execution environment supports it.
- Repeated `start` or `run` actions must not create duplicate hidden runs.
- Results are tagged with the experience/test/data version and relevant parameters.
- The state machine may persist a checkpoint, but must not persist non-portable handles such as a live Worker instance, WebAssembly memory reference or database connection.
- On restore, recreate runtime resources from a declarative checkpoint and show a recoverable error if that is not possible.

## 7.5 Experience adapter contract

Different learning activities need different execution engines. The platform should standardize the *interface* without forcing the same implementation.

A conceptual adapter contract:

```ts
interface ExperienceRuntimeAdapter<TConfig, TResult> {
  initialize(config: TConfig): Promise<void>;
  execute(input: unknown): Promise<TResult>;
  inspect?(): Promise<unknown>;
  reset(): Promise<void>;
  cancel?(): Promise<void>;
  dispose(): Promise<void>;
}
```

Every concrete adapter declares its execution class, supported browsers or operating systems, required permissions, resource limits, network policy, reproducibility expectations, reset behavior and evidence outputs. A browser SQL adapter, a local Docker lab and a prepared-trace player may implement similar lifecycle methods while exposing materially different capabilities.

## 7.6 Coding and maintainability conventions

- TypeScript `strict` mode and no unchecked `any` in domain/API boundaries.
- Validate external data at runtime; TypeScript types alone do not validate JSON or browser storage.
- Use stable IDs and explicit version fields for content and evidence.
- Keep side effects at feature/application boundaries; keep pure rules testable.
- Do not put business logic in React components or Hono route handlers.
- Avoid circular imports and feature-to-feature private imports.
- Use a frozen lockfile in CI and reproducible installation commands.
- Pin Node.js LTS and package-manager versions for the repository toolchain; pin library versions through the lockfile and update deliberately.
- Add comments for non-obvious reasoning and invariants, not for syntax that is already clear.
- A module is done only when its interfaces, tests, actual verification, limitations and documentation are recorded.

---

# 8. Data architecture and persistence

## 8.1 Data ownership model

The architecture deliberately distinguishes three data classes.

| Data class | Examples | Canonical owner | Storage approach |
|---|---|---|---|
| Public product content | Domains, topics, concept graph, experience definitions, labs, references, public test definitions | Foundry repository/release | Versioned Markdown/MDX, YAML/JSON, static build assets. |
| Learner-owned working artifacts | Source code, project files, datasets, logs, reports, local databases, architecture diagrams and large outputs | Learner | Local filesystem and/or learner-owned Git repository. Foundry stores small references and evidence metadata. |
| Learner account records | Preferences, progress summaries, bookmarks, personal notes, evidence metadata and capability observations | Signed-in learner account | Neon PostgreSQL through Hono API. |

A local working artifact may be referenced by a signed-in evidence record, but Foundry should not silently upload the entire file or repository. Large artifacts should be exported, attached to a learner-owned repository or kept locally.

## 8.2 Guest mode

Guest mode is a first-class product path, not a degraded preview.

- No identity provider or API availability is required.
- Durable learner data is stored in IndexedDB through Dexie.
- Core content is served as static assets.
- Browser-local experiments run in browser APIs, Web Workers and WASM where appropriate.
- Guest data can be exported and imported on the same or another installation.
- If the browser blocks storage or the quota is exhausted, the UI explains the limitation and offers download/export where possible. It must not claim a successful save when persistence failed.
- Clearing browser data may remove the local workspace. Warn clearly and encourage export when a learner has substantial work.

### 8.2.1 Dexie database and tables

Use a versioned Dexie database, initially named `foundry-local`.

| Table | Key | Core fields | Purpose |
|---|---|---|---|
| `localMeta` | `key` | schemaVersion, installId, createdAt, lastExportAt | Database version and local-install metadata. |
| `progress` | `id` | contentId, contentVersion, status, depth, currentStepId, checkpoint, updatedAt | Guest progress and resume state. |
| `bookmarks` | `id` | targetType, targetId, note, createdAt | Saved concepts and experiences. |
| `notes` | `id` | contextType, contextId, title, bodyMarkdown, tags, createdAt, updatedAt | Personal notes. |
| `evidence` | `id` | activityId, activityVersion, evidenceType, payload, trustClass, createdAt | Local evidence summaries. |
| `workspaceItems` | `id` | itemType, contextId, title, localRef, metadata, updatedAt | Active investigations, project references and local workspace records. |
| `drafts` | `id` | resourceType, resourceId, payload, updatedAt | Explicitly unsent drafts or failed account writes. |
| `recentItems` | `id` | targetType, targetId, lastOpenedAt | Resume/navigation convenience. |

Use indexes on stable content IDs, resource/context IDs and updated timestamps. Do not store unbounded experiment telemetry in IndexedDB. Keep each experience's data retention and maximum size explicit.

The precise Dexie versioning and schema should be implemented through ordered Dexie migrations. A failed upgrade must not erase the original database without a recovery path.

## 8.3 Signed-in mode

Signed-in account records are server-authoritative. The browser calls the API; it never connects directly to PostgreSQL and never contains a database connection string.

- Hono API authenticates the request and scopes records to the current user.
- PostgreSQL is the canonical store for account-owned structured records.
- TanStack Query may cache data in memory for the active application session.
- Dexie may still store local experiment runtime state, explicitly unsent drafts or a user-requested export, but this does not imply background server synchronization.
- A successful account save means the API confirmed the PostgreSQL transaction. A failed request is shown as failed, not silently queued as if the server already had the record.

## 8.4 PostgreSQL schema

Use standard PostgreSQL features and ordinary relational tables. No graph database or event store is required.

### 8.4.1 Authentication-owned tables

Better Auth manages its required identity/session tables using its supported database adapter and generated schema. The actual generated schema is authoritative for Better Auth compatibility; do not hand-edit its internals without documenting an upgrade migration.

Expected logical entities include:

- `user`: internal Foundry user ID and minimal profile attributes.
- `account`: linked GitHub provider account ID and provider-managed account metadata.
- `session`: server-managed session record.
- `verification`: provider/library verification records if required by the configured Better Auth schema.

The stable internal user ID is the primary foreign key for Foundry data. The GitHub provider account ID is a unique external identity key. Email is a profile attribute returned through GitHub's `user:email` scope; it is not a password credential, primary login method or password-recovery address.

Do not create a password column or credential table. Do not enable Better Auth's email/password feature.

### 8.4.2 Foundry application tables

The following logical schema is approved. Exact Drizzle declarations and SQL migration names are implementation details, but table intent, ownership and key constraints are part of the architecture.

#### `learner_preferences`

| Field | Type | Notes |
|---|---|---|
| `user_id` | UUID / Better Auth user ID type | Primary key and FK to `user`, cascade on account deletion. |
| `schema_version` | integer | Version of the preferences JSON shape. |
| `preferences` | JSONB | Validated display, accessibility, environment-guidance and learning preferences. |
| `created_at` | timestamptz | Creation timestamp. |
| `updated_at` | timestamptz | Last confirmed save. |

Use a typed/versioned preferences schema. Do not put secrets or authentication state in preferences.

#### `learning_progress`

| Field | Type | Notes |
|---|---|---|
| `id` | UUID | Primary key. |
| `user_id` | user ID | Owner; indexed and required. |
| `content_id` | text | Stable topic/experience/project ID. |
| `content_version` | text | Version last used. |
| `status` | enum/text | `not_started`, `in_progress`, `completed`, `paused` or another documented state. |
| `depth` | text | Selected learning depth (`understand`, `implement`, `investigate`, `engineer`, `explore_innovate`). |
| `current_step_id` | text, nullable | Resume point. |
| `checkpoint` | JSONB | Small, versioned, validated checkpoint only. |
| `revision` | integer | Monotonic resource revision for accidental overwrite protection. |
| `created_at` | timestamptz | First record creation. |
| `updated_at` | timestamptz | Latest successful update. |

Unique constraint: `(user_id, content_id)`. Do not use this table as an append-only event stream.

#### `saved_items`

| Field | Type | Notes |
|---|---|---|
| `id` | UUID | Primary key. |
| `user_id` | user ID | Owner. |
| `target_type` | text | Domain, topic, concept, experience, project, case study or other approved target. |
| `target_id` | text | Stable target ID. |
| `label` | text, nullable | Learner label if applicable. |
| `created_at` | timestamptz | Saved time. |

Unique constraint: `(user_id, target_type, target_id)`.

#### `workspace_notes`

| Field | Type | Notes |
|---|---|---|
| `id` | UUID | Primary key. |
| `user_id` | user ID | Owner. |
| `context_type` | text | Topic, concept, lab, project, system study or general. |
| `context_id` | text, nullable | Stable content ID when contextual. |
| `title` | text | Note title. |
| `body_markdown` | text | Plain Markdown; never render untrusted HTML directly. |
| `tags` | JSONB | Small validated string array. |
| `revision` | integer | Resource revision. |
| `created_at` | timestamptz | Creation time. |
| `updated_at` | timestamptz | Last confirmed save. |

Notes are learner-authored private content. Sanitize at rendering boundaries and enforce ownership on every query.

Updates to notes and other revisioned workspace resources require `If-Match: "rev-N"`. A successful update increments the revision and returns a new ETag. Missing `If-Match` returns `428 PRECONDITION_REQUIRED`; a stale revision returns `412 PRECONDITION_FAILED`. Do not silently overwrite a concurrent edit.

#### `evidence_records`

| Field | Type | Notes |
|---|---|---|
| `id` | UUID | Primary key. |
| `user_id` | user ID | Owner. |
| `activity_id` | text | Stable experience/project ID. |
| `activity_version` | text | Exact activity version. |
| `evidence_type` | text | Explanation, test summary, measurement, design, artifact reference, reflection, review, etc. |
| `trust_class` | text | `browser_checked`, `local_reported`, `ci_observed`, `manual_review` or `self_reflection`. |
| `payload_schema_version` | integer | Schema version for the structured evidence payload. |
| `payload` | JSONB | Small validated evidence summary; impose size limits. |
| `artifact_uri` | text, nullable | Optional learner-owned repository/path/reference. |
| `artifact_sha256` | text, nullable | Hash of the referenced artifact when the learner provides it. |
| `revision` | integer | Monotonic revision used by `If-Match` for learner-editable fields. |
| `created_at` | timestamptz | Evidence creation/recording time. |
| `updated_at` | timestamptz | Last learner-editable update. |

An evidence record describes what was observed and its provenance. It does not claim cryptographic proof of understanding or secure verification when it was merely self-reported.

#### `capability_observations`

| Field | Type | Notes |
|---|---|---|
| `id` | UUID | Primary key. |
| `user_id` | user ID | Owner. |
| `capability_key` | text | One of the eight canonical capability IDs defined in Section 14.2. |
| `observation_state` | text | `not_yet_observed`, `emerging_evidence`, `demonstrated`, `well_supported`. |
| `evidence_record_id` | UUID, nullable | Evidence supporting the observation. |
| `context` | JSONB | Activity/version/context metadata. |
| `rationale` | text, nullable | Human-readable explanation. |
| `observed_at` | timestamptz | Observation time. |

This may be a current-state projection derived from evidence and reviewed observations. It is not a single global score. The UI must show context and evidence behind every capability status.

#### `guest_import_batches`

| Field | Type | Notes |
|---|---|---|
| `id` | UUID | Primary key. |
| `user_id` | user ID | Importing account. |
| `idempotency_key` | text | Client-generated unique key for an import commit. |
| `payload_hash` | text | Hash of normalized submitted import payload. |
| `schema_version` | integer | Guest export format version. |
| `status` | text | `committed` only. Preview and conflict-resolution states are stateless responses and are not persisted. |
| `result_summary` | JSONB | Imported, deduplicated, skipped and conflict counts. |
| `created_at` | timestamptz | First request. |
| `committed_at` | timestamptz, nullable | Successful commit. |

Unique constraint: `(user_id, idempotency_key)`. A retry with the same key and same payload returns the recorded result; a retry with the same key and a different payload returns `409 CONFLICT`.

#### `workspace_items` and `recent_items`

`workspace_items` stores small signed-in workspace references and metadata, not uploaded project files. Fields: `id` (UUID PK), `user_id` (owner FK), `item_type`, `title`, `reference_uri` or stable content/artifact reference, bounded versioned `metadata` JSONB, `position`, `revision`, `created_at` and `updated_at`. `recent_items` stores a bounded, deduplicated recent-activity list with `id`, `user_id`, `target_type`, `target_id`, `last_opened_at` and optional small display metadata. Unique constraint: `(user_id, target_type, target_id)`. Prune to a documented per-user maximum. Both tables are included in account export and one-time guest import.

#### `repository_connections`

One row represents a learner-authorized GitHub App installation/repository relationship. Fields: `id` (UUID PK), `user_id` (owner FK), `installation_id`, immutable GitHub `repository_id`, `owner_login`, `repository_name`, `default_branch`, `visibility`, `permissions_snapshot` (small JSONB), `connected_at`, `last_verified_at` and `status`. Unique constraint: `(user_id, repository_id)`. Store no long-lived installation token; mint short-lived tokens server-side. Disconnecting removes Foundry integration metadata, not the learner's repository.

#### `portfolio_entries`

Fields: `id`, `user_id`, nullable `repository_connection_id`, `title`, `summary`, `repository_url`, `artifact_path`, nullable `activity_id` and `activity_version`, validated `domains`, `visibility` (`private`/`public_reference`), `display_order`, `created_at` and `updated_at`. Entries are metadata/references only; source remains in learner-owned repositories or local files.

#### `ci_verification_records`

Fields: `id`, `user_id`, `repository_connection_id`, `commit_sha`, `workflow_id`, `workflow_path`, `workflow_blob_sha`, `run_id`, `run_attempt`, `suite_id`, `suite_version`, `conclusion`, `verified_at` and bounded `result_payload`. Unique constraint: `(repository_connection_id, run_id, run_attempt)`. Initial verification is an on-demand pull initiated through the repository verify endpoint; no webhook listener is required initially. A later webhook design requires a separate security and delivery-idempotency decision.

#### `rate_limit_buckets`

Used only for justified per-account hard quotas on expensive operations (Section 10.8), never for ordinary read requests.

| Field | Type | Notes |
|---|---|---|
| `scope_key_hash` | text | Hashed account + operation scope key. |
| `bucket_start` | timestamptz | Window start timestamp. |
| `request_count` | integer | Atomic counter incremented via upsert within the protected transaction. |
| `expires_at` | timestamptz | Expiration timestamp for periodic pruning. |

Primary key: `(scope_key_hash, bucket_start)`. Index on `expires_at` for cleanup.

## 8.5 Database integrity and access rules

- Every learner-owned row includes `user_id` or has a clear ownership path through a parent row.
- Every repository query must filter by the authenticated user ID. Never fetch an object by its UUID alone and assume the caller owns it.
- Add indexes for `(user_id, updated_at)`, `(user_id, content_id)`, evidence activity/time, and the foreign keys used by common list views.
- Use foreign keys and `ON DELETE CASCADE` where account-owned rows should be removed with the account.
- Use database transactions for multi-row imports and evidence/progress operations that must commit atomically.
- Use parameterized statements and Drizzle query builders. Do not interpolate user strings into SQL.
- Use a restricted application DB role. Migrations run with a separate migration credential not exposed to request handlers.
- Do not use Neon-specific data types or functions unless there is a documented portable alternative.
- Keep JSONB small and schema-versioned. JSONB is not permission to store arbitrary files or unbounded event logs.
- Do not add a row-level security layer until it is correctly designed with the chosen connection pooling and user-context strategy. Application-level ownership predicates are mandatory from day one; RLS can later be added as tested defence in depth.

## 8.6 Guest export format

Exports use a versioned, documented JSON envelope, for example:

```json
{
  "format": "foundry-learner-export",
  "schemaVersion": 1,
  "exportedAt": "2026-12-21T00:00:00.000Z",
  "source": { "appVersion": "1.0.0", "contentRevision": "<git-sha-or-release>" },
  "data": {
    "progress": [],
    "bookmarks": [],
    "notes": [],
    "evidence": [],
    "workspaceItems": [],
    "recentItems": []
  }
}
```

Export requirements:

- Include schema version and creation time.
- Do not include session cookies, OAuth tokens, API secrets or other credentials.
- Validate imports before showing an import preview.
- Set a maximum file size and record-count budget; large source artifacts are exported separately.
- Reject unknown future schema versions rather than silently dropping data.
- Keep older import readers as long as practical, and provide explicit migration functions for supported versions.
- Allow the learner to inspect and download their data without signing in.

## 8.7 Guest-to-account import flow

The first login does not silently merge local IndexedDB records into the account. It offers a clear, explicit transition. The preview is stateless: it validates and summarizes the submitted export but does not create a persisted import batch or a `previewed`/`requires_resolution` database status. Only a successful commit creates a `guest_import_batches` row.

```mermaid
sequenceDiagram
    actor Learner
    participant Browser as Foundry Client
    participant Local as Dexie / IndexedDB
    participant Auth as Better Auth
    participant API as Hono API
    participant DB as PostgreSQL
    Learner->>Browser: Select Sign in with GitHub
    Browser->>Auth: Start OAuth
    Auth-->>Browser: Authenticated session
    Browser->>Local: Inspect guest workspace
    Local-->>Browser: Local record counts and versions
    Browser-->>Learner: Preview what can be imported
    Learner->>Browser: Choose records and resolve conflicts
    Browser->>API: Preview/commit import + idempotency key
    API->>API: Validate schema, limits and ownership
    API->>DB: Transaction: import records + batch result
    DB-->>API: Commit result
    API-->>Browser: Imported/skipped/conflicted summary
    Browser-->>Learner: Show result and ask to verify
    Learner->>Browser: Confirm imported data is correct
    Browser->>Local: Retain or remove selected local data with explicit choice
```

Import rules:

1. A guest remains a guest until OAuth completes successfully.
2. After login, Foundry detects local data and presents an import summary. No import happens without user action.
3. The learner can import all, selected categories or none.
4. Every guest entity has a stable local UUID. Those IDs are preserved when imported.
5. Same ID and identical normalized content can be deduplicated.
6. Records with different IDs are preserved unless the learner explicitly excludes them.
7. Same logical resource with divergent editable content is shown as a conflict. The platform does not silently overwrite the server record or the guest record.
8. Commit is transactional and idempotent. Duplicate retries do not create duplicate notes, progress or evidence.
9. The client retains the original local data until the API reports success and the learner confirms the result.
10. Failed or interrupted imports can be retried using the same idempotency key/payload. A changed payload receives a new key.
11. The import result explains imported, deduplicated, skipped and unresolved records.
12. A learner may keep a local export as a backup after import.

No permanent event sourcing, continuous bidirectional merge, sync cursor, device registry, event replay, or hidden conflict-resolution engine is part of this design.

## 8.8 Signed-in offline and degraded behavior

- Public content and the static app remain accessible if the API is unavailable.
- Previously loaded account data may remain visible from the in-memory query cache during the current session, clearly labelled as cached/stale where relevant.
- New account writes require API confirmation.
- If a write fails, display a clear error and offer “Save as local draft” or “Export” where that operation makes sense.
- A local draft is not automatically re-submitted in the background. The learner explicitly submits it later.
- Do not create a general-purpose offline write queue or event replay system.
- On sign-out, clear private account query cache and transient account data from memory. Never leave one learner's records visible to the next account using the same browser session.

## 8.9 Account export, deletion and retention

- Provide an authenticated export of account-owned records in a documented format.
- Provide a clear account deletion action with confirmation and a stated deletion scope.
- Deletion removes Foundry-owned account data according to the configured cascade/retention policy. Legal/security logs, if ever required, must be minimal and documented.
- Learner-owned Git repositories and local artifacts are not deleted by deleting a Foundry account.
- Do not retain raw source files, large traces or credentials by default.
- Publish the data categories retained, why they exist and how the learner can export or delete them.
- Set a small retention period for operational logs and keep personal data out of logs.

---

# 9. API contracts

## 9.1 API conventions

- API base path: `/api/v1`.
- Authentication base path: `/api/auth/*`, handled by Better Auth.
- Transport: HTTPS in hosted environments; JSON for normal request/response bodies.
- Encoding: UTF-8.
- Identifiers: opaque stable strings/UUIDs as defined by the entity contract.
- Time: RFC 3339 / ISO 8601 UTC timestamps.
- Pagination: cursor-based for potentially large collections.
- Validation: Zod at the HTTP boundary and domain checks in the service layer.
- Ownership: every account endpoint derives the user ID from the verified session; clients never choose the account owner ID.
- Caching: private account responses use `Cache-Control: no-store` by default.
- Mutations: use idempotent HTTP semantics where possible. For import commits and other non-idempotent operations, use an `Idempotency-Key` header.
- Error responses: use the common error envelope defined in Section 6.6.

## 9.2 Authentication endpoints

Better Auth owns the provider callback and session lifecycle. The frontend uses the Better Auth client for its supported social sign-in and session methods.

| Endpoint family | Method | Purpose |
|---|---|---|
| `/api/auth/sign-in/social` | POST | Start GitHub OAuth sign-in. |
| `/api/auth/callback/github` | GET | OAuth callback handled by Better Auth. |
| `/api/auth/get-session` | GET | Retrieve current session summary. |
| `/api/auth/sign-out` | POST | End the current session. |

The exact method and payload details must follow the pinned Better Auth release rather than being reimplemented by Foundry. Do not create custom parallel callback or password endpoints.

Application-specific identity routes:

### `GET /api/v1/me`

**Authentication:** required.

Returns only the minimum account information needed by the client.

```json
{
  "user": {
    "id": "usr_...",
    "displayName": "Learner",
    "avatarUrl": "https://...",
    "provider": "github"
  }
}
```

Do not expose GitHub OAuth access tokens, provider secrets, internal auth-table data or private database metadata.

### `PATCH /api/v1/me`

**Authentication:** required.

Updates only allow-listed learner-editable profile fields supported by the product (for example, a display name or avatar preference if exposed). It must not mutate GitHub provider identity, provider account IDs, verified email, roles, session fields or authorization state. Return the updated minimal user representation. If no editable profile field is enabled in the UI, reject unsupported fields rather than accepting arbitrary profile data.

## 9.3 Preferences

### `GET /api/v1/preferences`

Returns the current signed-in learner's validated preferences and schema version.

### `PUT /api/v1/preferences`

Replaces the preferences document after schema validation. The client sends only preference fields, never a user ID. Apply a conservative payload limit. A `revision` or `updatedAt` condition may be used to avoid accidental multi-tab overwrites; this is per-resource protection, not an offline synchronization engine.

## 9.4 Progress

### `GET /api/v1/progress?cursor=...&limit=...`

Returns the current account's paginated progress records. Enforce a reasonable maximum page size.

### `PUT /api/v1/progress/{contentId}`

Creates or replaces the current user's progress snapshot for one stable content ID.

Example body:

```json
{
  "contentVersion": "1.2.0",
  "status": "in_progress",
  "depth": "investigate",
  "currentStepId": "compare-query-plans",
  "checkpoint": {
    "schemaVersion": 1,
    "hypothesis": "A selective index may reduce rows examined.",
    "lastRunId": "run_..."
  }
}
```

Rules:

- The API confirms the write before the UI displays the record as saved to the account.
- Content ID and content version are checked against the known release/content manifest where appropriate.
- Checkpoints must be bounded and schema-validated.
- Do not store runtime handles or full datasets in a checkpoint.
- Updates to an existing progress record require `If-Match: "rev-N"` matching the current revision. Missing `If-Match` on an existing record returns `428 PRECONDITION_REQUIRED`; a stale revision returns `412 PRECONDITION_FAILED` so the UI can show the competing versions and let the learner decide. On success, increment the revision and return the new ETag.

## 9.5 Bookmarks and saved items

| Endpoint | Method | Purpose |
|---|---|---|
| `/api/v1/saved-items` | GET | Paginated current-user saved items. |
| `/api/v1/saved-items` | POST | Save one stable target ID; duplicate save is idempotent. |
| `/api/v1/saved-items/{id}` | DELETE | Remove a saved item owned by the current user. |

A bookmark references Foundry content by ID; it does not copy the full content document into the database.

## 9.6 Notes and workspace metadata

| Endpoint | Method | Purpose |
|---|---|---|
| `/api/v1/notes` | GET | Paginated notes, optionally filtered by context. |
| `/api/v1/notes` | POST | Create a note. |
| `/api/v1/notes/{id}` | GET | Read one owned note. |
| `/api/v1/notes/{id}` | PATCH | Update selected note fields with required `If-Match` revision checking. |
| `/api/v1/notes/{id}` | DELETE | Delete one owned note. |
| `/api/v1/workspace` | GET | Read small workspace metadata and active references. |
| `/api/v1/workspace` | PUT | Update the current learner's workspace snapshot, including workspace and recent-item metadata, with revision checking. |

Large project files, binaries, database files, logs and raw datasets are not uploaded through these endpoints. A workspace item may refer to a local file or learner-owned repository path.

## 9.7 Evidence and capability records

### `GET /api/v1/evidence`

Returns paginated evidence belonging to the current account. Filtering may include `activityId`, `evidenceType` and creation interval.

### `GET /api/v1/evidence/{id}`

Returns one evidence record owned by the authenticated learner. Return `404` for an unknown or non-owned ID.

### `POST /api/v1/evidence`

Creates an evidence record after validating:

- Stable activity ID and activity version.
- Known evidence type and payload schema version.
- Payload size and structure.
- Permitted trust class for the submission path.
- Artifact reference format, where supplied.

The server must not upgrade a `local_reported` test result to a platform-verified result merely because it was submitted through an authenticated API.

### `PATCH /api/v1/evidence/{id}`

Updates only learner-editable evidence fields (for example, an explanation or reflection). Provenance, observed run identifiers, verification timestamps, suite identity and server-assigned ownership are immutable through this endpoint. Require `If-Match` with the current resource revision; missing precondition returns `428 PRECONDITION_REQUIRED`, stale revision returns `412 PRECONDITION_FAILED`, and success increments the revision and returns a new ETag.

### `DELETE /api/v1/evidence/{id}`

Deletes an evidence record owned by the authenticated learner. Require explicit confirmation in the UI and apply the documented capability-observation recomputation/invalidation policy. Return `404` for unknown or non-owned IDs.

### `GET /api/v1/capabilities`

Returns the current capability view with supporting evidence references and context. The capability state is not a universal score and should not be presented without its context.

## 9.8 Guest import

### `POST /api/v1/imports/guest/preview`

**Authentication:** required.  
**Purpose:** validate a guest export and return an import summary without writing the records.

The response identifies accepted item counts, duplicate candidates, incompatible schema records, size limits and conflicts that require learner choice.

### `POST /api/v1/imports/guest/commit`

**Authentication:** required.  
**Headers:** `Idempotency-Key: <client-generated-stable-key>`.

Example body:

```json
{
  "format": "foundry-learner-export",
  "schemaVersion": 1,
  "selectedCategories": ["progress", "bookmarks", "notes", "evidence", "workspaceItems", "recentItems"],
  "resolutions": [],
  "data": {
    "progress": [],
    "bookmarks": [],
    "notes": [],
    "evidence": [],
    "workspaceItems": [],
    "recentItems": []
  }
}
```

The service normalizes and hashes the payload, checks the idempotency record, validates all records, performs the transaction and records the summary. An import retry returns the previously committed summary. The endpoint does not create a recurring sync subscription.

## 9.9 Account export and deletion

| Endpoint | Method | Purpose |
|---|---|---|
| `/api/v1/export` | GET | Download a versioned account-data export. |
| `/api/v1/account` | DELETE | Delete the current account after explicit confirmation and recent GitHub OAuth re-authentication. |

Require recent authentication (Better Auth `freshAge` initially five minutes), explicit confirmation, CSRF/origin validation and session invalidation. Deletion must not silently delete learner-owned Git repositories. Return a clear confirmation summary and explain which Foundry records will be deleted. There is no password prompt or password re-entry flow.

## 9.10 Private search endpoint

### `GET /api/v1/search/private?q=...&types=notes,bookmarks`

**Authentication:** required. Searches only the current learner's private notes and saved items. Apply strict query length, result-count and rate limits. The public curriculum index remains static and is not proxied through this endpoint.

## 9.11 Health and operations endpoints

- `GET /api/v1/health`: non-sensitive service reachability result. It may include a build version but must not expose database hostname, connection strings, secrets, schema details or full dependency status to anonymous callers.
- A deeper internal readiness check may verify database connectivity but should not reveal detailed failure information to unauthenticated users.
- Do not implement a public endpoint that runs arbitrary SQL or reveals database diagnostics.

---

# 10. Authentication, authorization and security architecture

## 10.1 Threat model overview

Foundry handles public educational content, learner-authored notes, progress records, code and configuration examples, imported JSON bundles and potentially sensitive project evidence. The highest-risk future capability would be executing untrusted learner code, but the initial platform deliberately avoids Foundry-operated remote execution.

Primary threat categories:

- Account/session theft or misuse.
- Cross-user access to personal progress, notes or evidence.
- Cross-site request forgery and cross-origin session misuse.
- Stored/reflected XSS from learner-authored Markdown or imported content.
- Malformed or oversized guest imports.
- SQL injection or unsafe query construction.
- Dependency/supply-chain compromise.
- Abuse of public API quotas.
- Accidental disclosure of secrets through logs, source maps or frontend bundles.
- Unsafe local execution instructions or learner testing against systems without authorization.
- Future attempts to use a browser Worker or container as if it were a complete security boundary.

## 10.2 Security boundaries

| Boundary | Trust assumption | Required controls |
|---|---|---|
| Public static content | Public, versioned, reviewed source | Build-time validation, dependency review, HTTPS, content integrity. |
| Browser UI | Runs in learner-controlled browser; learner can modify client code/state | Never treat browser checks or client-provided progress as tamper-proof. Validate server writes. |
| IndexedDB | Local to browser origin and controlled by learner/device | Treat imported/exported records as untrusted; no secrets stored. |
| API request | Untrusted until session, CSRF/origin and payload checks pass | Authentication, authorization, validation, rate limits, bounded body size. |
| PostgreSQL | Trusted service data store, accessible only from server adapter | Restricted DB role, TLS, parameterized queries, user-scoped repositories, backups. |
| Browser Worker/WASM | Isolated execution thread for responsiveness; not a complete hostile-code security boundary | No secrets in worker, typed message protocol, resource/time bounds, terminate/reset. |
| Learner-local tools | Learner's own operating system and permissions | Least privilege, disposable workspace, clear network/file permissions and cleanup instructions. |
| Learner-managed container/VM | Learner-controlled isolation layer with its own limitations | No unnecessary root/privileged mode; explain container/VM boundary differences. |
| Optional future shared execution | Untrusted code on shared infrastructure | Not approved in baseline; requires a separate security design and hardened sandbox. |

## 10.3 GitHub OAuth configuration

- Configure separate GitHub OAuth Apps for production and staging, each with its own credentials, exact callback URL and trusted origin. This is an isolation policy; GitHub OAuth Apps support multiple callback URLs (currently up to ten), so separate registrations are not required by a one-callback technical limit.
- Use Better Auth's GitHub social provider; do not hand-roll the OAuth protocol.
- Use the minimum scope required by the Better Auth GitHub integration. The current provider documentation requires `user:email`; do not request `repo` scope for sign-in.
- Store the client secret only as a Cloudflare secret or local development secret, never in Vite `VITE_*` variables or committed config.
- Validate OAuth state and the library-managed callback flow. Do not accept arbitrary callback URLs.
- Restrict trusted origins to Foundry's known origins for the environment.
- Configure session cookies as `HttpOnly`, `Secure` in production and `SameSite=Lax` to support top-level OAuth callback navigation. Validate `Origin` and CSRF protections for state-changing requests; do not rely on SameSite alone. Prefer same-origin requests so cross-site cookie exceptions are not required.
- Use short, documented session lifetime and rotation settings appropriate to Better Auth's supported configuration; do not invent a parallel token system.
- Revoke/expire sessions on sign-out and clear account query cache in the client.
- Do not put session tokens in `localStorage`, URLs, error messages or analytics events.
- Profile callback and session creation CPU use on the actual Free Worker runtime.

### Email and identity handling

The product does not implement email/password sign-in. GitHub's `user:email` scope is requested, but a learner may keep their email private and GitHub may still return no email in the profile response. Better Auth currently requires an email value on its user record. Implement its documented GitHub `mapProfileToUser` fallback using the stable GitHub numeric profile ID to create a reserved, non-routable placeholder address under the `.invalid` domain when no email is returned; mark the placeholder unverified and never treat it as a contact address. Do not send mail to it, use it for recovery, or display it as the learner's real address. If a real email is returned, treat it as mutable profile metadata, not the stable account identity. Use GitHub's provider account ID and Foundry's own internal user ID as identity anchors. Do not add a mandatory email-verification or password-reset flow.

### Provider failure

If GitHub OAuth is unavailable, new sign-ins may fail temporarily. Existing guest access and local data remain available. Do not block the public curriculum or browser-local experiments behind OAuth health.

## 10.4 Session and CSRF design

- Use Better Auth's documented session management and cookie mechanisms.
- Mutating requests using cookies must verify trusted origin/CSRF protection using the supported Better Auth/Hono integration and application-level origin checks where required.
- Do not accept credentials in query strings.
- Do not enable wildcard credentialed CORS.
- When a separate API origin is used, allow only the exact application origin, include credentials only where intentionally required, and test actual browser cookie behavior. This is not the preferred zero-cost deployment topology.
- Same-origin static app and API are the default because they reduce CORS and third-party-cookie complexity.
- Sign-out clears session data server-side and local account data in memory.

## 10.5 Authorization and multi-tenant isolation

- The authenticated user ID comes from the verified session context, not a request-body field.
- Repository methods take the authorized user ID explicitly.
- Every query of a learner-owned row includes a `user_id = currentUserId` predicate or joins through an owned parent.
- Every update/delete checks that the target belongs to the current user.
- Return `404` instead of disclosing another learner's resource existence where appropriate.
- Test horizontal privilege escalation by attempting to read, update and delete another user's IDs.
- Admin access is not part of the initial public product. Any future content-editor/admin feature requires its own role model and audit trail.

## 10.6 Input and output safety

- Validate query parameters, path values, request bodies, imported data and uploaded files.
- Apply request body and record-count limits before expensive parsing.
- Use parameterized SQL/Drizzle; never construct SQL from unchecked strings.
- Render Markdown with raw HTML disabled or sanitized through a maintained, tested sanitizer.
- Treat external URLs in notes/content as untrusted; use safe link policies and avoid unsafe protocols.
- Avoid dangerous DOM injection APIs. Do not use `eval`, `new Function` or equivalent runtime code evaluation for the platform UI.
- Parse local imports using a bounded parser; reject cyclic references if the import schema does not allow them, and reject unsupported schema versions.
- Do not load a learner-imported JavaScript module into the application origin.
- Protect CSV exports against spreadsheet formula injection where exports are intended for spreadsheet use.

## 10.7 Application security headers

Configure and test appropriate headers at the static/Worker boundary, including:

- Content Security Policy (CSP) with explicit script, style, connect, worker, image and font source policies.
- `X-Content-Type-Options: nosniff`.
- `Referrer-Policy` with a restrictive policy.
- `Permissions-Policy` disabling browser capabilities that Foundry does not use.
- `frame-ancestors 'none'` through CSP unless an explicitly documented embed feature is added.
- Where a verified WebAssembly runtime requires it, add the narrowly scoped `'wasm-unsafe-eval'` source expression to the relevant `script-src` policy. Do not add broad `'unsafe-eval'` as a workaround.
- HSTS only for HTTPS origins after domain and deployment configuration are correct.

The CSP must account for the chosen SQLite/Pyodide/WASM loading mode and CodeMirror assets. Do not solve CSP errors by allowing broad `unsafe-eval` or `*` sources without a documented, narrow reason.

## 10.8 Rate limits and resource limits

- Apply request quotas to authentication attempts, guest imports, evidence creation, export and other abuse-sensitive endpoints.
- Set maximum body size, list limit, note length, tag count and import record count.
- Rate limits must work across stateless Worker isolates. Do not rely on a module-level in-memory counter as a global rate limiter.
- Use Cloudflare Rate Limiting bindings for coarse edge abuse protection where available; these controls are approximate/eventually consistent and are not strict global quotas.
- Use PostgreSQL `rate_limit_buckets` only for justified per-account hard quotas on expensive operations, with atomic upserts/transactions where possible. Do not introduce Durable Objects solely for generic rate limiting at this stage.
- Prefer rejecting excessive work early over allowing expensive parsing/serialization inside the 10 ms CPU budget.
- Do not create a generic upload endpoint for large binaries.

## 10.9 Secrets management

Production secrets and connection credentials must be supplied through the hosting provider's secret/binding mechanism, not source files or frontend environment variables.

Secrets include:

- `BETTER_AUTH_SECRET`.
- `GITHUB_CLIENT_SECRET`.
- Database credentials/connection configuration where required.
- Any future GitHub App private key (not required by the initial release).

Rules:

- `.env`, `.dev.vars`, private key files and local credentials are excluded from Git.
- Provide `.env.example` with names and fake/example values only.
- Rotate a compromised credential and invalidate affected sessions/tokens.
- Restrict production credentials to the production environment; preview environments use separate credentials/database branches.
- Do not print secrets in diagnostics or exception messages.

## 10.10 Dependency and supply-chain security

- Commit and use the lockfile; use frozen installation in CI.
- Review package maintenance, release activity, open vulnerabilities and license before adding a major dependency.
- Pin CI actions by immutable commit SHA where practical; do not use unreviewed third-party actions with broad permissions.
- Enable least-privilege GitHub workflow permissions.
- Run dependency audit and static security checks locally and in optional CI.
- Review transitive dependencies for browser bundle impact and license compatibility.
- Avoid unnecessary CDN-loaded runtime packages; bundle critical dependencies or pin a version and integrity strategy.
- Generate an SBOM for formal release milestones when tooling and workflow are established.
- Remove unused packages instead of allowing the toolbox to accumulate indefinitely.

## 10.11 Learner safety and responsible execution

- Explain which privileges, files, ports, network routes and resource limits an activity requires.
- Recommend non-admin/non-root operation wherever possible.
- Recommend disposable project directories, containers or VMs when the lab could damage a system.
- Do not instruct learners to scan, exploit or load-test systems they do not own or have explicit permission to assess.
- Make network targets explicit; use local-only targets by default.
- Give reset, cleanup and recovery steps.
- Explain that containers share a host kernel and are not equivalent to a dedicated VM in every threat model.
- Distinguish educational demonstration from authorization to perform security testing.

---

# 11. Execution architecture

## 11.1 Guiding rule

Execution is selected by the educational objective, expected fidelity, learner setup cost, device capability and security boundary. The baseline is neither “simulate everything” nor “install everything.” Foundry chooses the least burdensome environment that still teaches the intended mechanism honestly.

Foundry owns the experience definition, preparation, context, expected outputs, assessment criteria, setup instructions and evidence format. The learner controls the environment where practical work runs.

## 11.2 Approved execution classes

| Class | Where work runs | Suitable work | Fidelity statement |
|---|---|---|---|
| Conceptual visualization | Browser UI | Algorithms, mechanisms, state changes, architecture and causal relationships | An illustrative model, not a running production system. |
| Controlled simulation | Browser UI or Worker | Queues, retries, network faults, scheduling, concurrency and distributed failure models | A simulation with declared assumptions and simplified behavior. |
| Browser-local real execution | Browser Worker/WASM or browser APIs | Bounded SQL, small programs, parser exercises, small Python tasks and data transformations | Real execution in the browser, limited by browser/runtime capabilities. |
| Learner-local execution | Learner's OS and installed tools | Compilers, debuggers, databases, local services, system utilities, packet inspection and CLI work | Real execution on the learner's device. |
| Learner-managed isolated environment | Local container, VM, virtual network or home lab | Multi-process systems, service communication, Linux/system labs, security boundaries, distributed systems and infrastructure | Real execution inside an environment the learner configures and controls. |
| Optional external/institution environment | Learner-chosen or institution-provided environment | Workloads that benefit from a larger environment or equipment not available locally | External to Foundry; never the only completion path for a core objective. |
| Prepared trace/reference experiment | Versioned logs, traces, sample datasets or benchmark output | Resource-intensive or hard-to-reproduce mechanisms | Prepared evidence, not a live measurement by the current learner. |

An experience manifest must declare its execution class and fidelity category. A lab must not label prepared data as if the learner measured it in real time.

## 11.3 Common execution contract

Each execution adapter must declare:

- Required runtime and supported version range.
- CPU, memory, storage and time expectations.
- Whether it needs network access and the exact permitted targets.
- Whether it modifies persistent data or uses an ephemeral workspace.
- How initialization and verification work.
- How the learner can pause, cancel, reset and clean up.
- What outputs are measured versus illustrative.
- Which evidence is produced and its trust class.
- Known browser/OS/device limitations.
- How the learner can reproduce the activity outside Foundry where practical.

The adapter should expose typed operations and return structured results, not raw UI HTML. The browser UI is not responsible for guessing what an execution result means.

## 11.4 Browser execution

- Use Web Workers for compute that could block the interface.
- Use WebAssembly for suitable real runtimes such as SQLite or Python.
- Keep message-passing contracts typed and validate messages at the boundary.
- Include request IDs so responses can be matched to the initiating run.
- Support cancellation using Worker termination or a cooperative cancellation signal where the runtime supports it.
- Recreate a worker after timeout or fatal error; do not reuse a possibly corrupted runtime state.
- Never send authentication cookies, access tokens or application secrets into a lab worker.
- Keep learner data and lab runtime state separate from the authenticated application/session context.
- Apply execution timeouts, dataset limits, recursion/input bounds and bounded output rendering.
- Avoid importing untrusted executable modules into the Foundry application origin.

A Web Worker is primarily a responsiveness and concurrency boundary. It is **not** by itself a hardened sandbox for arbitrary hostile code. The baseline does not execute arbitrary learner JavaScript on a shared Foundry server.

## 11.5 First vertical slice: “Why Is This API Slow?”

The first complete experience is a genuine browser-local SQLite investigation. It should implement the product blueprint's learning flow: inspect the request/data path, establish a baseline, understand scan/index behavior, execute the same query with and without an index, inspect the actual query plan, compare results, investigate the trade-off and produce evidence.

### Technical design

- Use real SQLite compiled to WebAssembly in a dedicated browser Worker.
- Use the SQLite WASM distribution `@sqlite.org/sqlite-wasm` as the first package to evaluate and pin. It is an official SQLite subproject distribution, although the npm wrapper is community-maintained; this dependency must be license- and maintenance-reviewed like any other third-party package.
- Use the currently documented worker API. The package maintainers have deprecated the older Worker1/Promiser1 API for new work; do not build the lab around those deprecated interfaces.
- Start with an in-memory database created from a deterministic seed dataset. The first lab does not need OPFS-backed persistence because reset should recreate a known clean state and learner progress is saved separately.
- If a later activity requires SQLite OPFS persistence, follow the package's documented worker/OPFS setup and configure the required cross-origin isolation headers (including COOP/COEP) deliberately. `COEP: require-corp` can block cross-origin `no-cors` resources; provide same-origin/CORS-enabled resources, a safe avatar fallback or an isolated feature origin. Do not enable COEP globally merely because one lab may need it.
- Load the database runtime only when the learner opens the lab. Do not include WASM bytes in every route's initial bundle.
- Use deterministic data generation and record the seed, SQLite version, query text, index definition and run configuration.
- Execute actual SQL and create/drop an actual index.
- Inspect `EXPLAIN QUERY PLAN` from the actual engine. Do not fabricate a “uses index” result from the learner's button click.
- Translate the pinned SQLite plan output into an internal, tested interpretation such as table scan/search using index. Do not make raw plan text a permanent stable API: query-plan output can change across SQLite versions.
- Use the same query and dataset before and after indexing. Results must be equivalent.
- Use a selective enough query and realistic enough dataset for the optimizer to have a sensible reason to use the index. Do not force index use to manufacture a lesson result.
- Run warm-ups and repeated measurements under controlled conditions. Show a median or another documented robust summary, number of samples and environmental caveats.
- Treat plan/mechanism interpretation as the primary evidence and elapsed time as supporting evidence. Browser timings vary by device, browser, CPU, cache state and system load.
- Show the storage and write overhead trade-off. An index is not universally beneficial.
- The learner must be able to reset the database and recover from initialization/run failures.

### SQL restrictions for the first lab

The learner needs to execute meaningful SQL, but this lab is not an unrestricted database administration sandbox.

- Support the required `SELECT`, index creation/removal and the limited schema/data statements needed by the activity.
- Disallow extension loading and file-backed database paths.
- Disallow or tightly control `ATTACH`, `DETACH`, unsafe `PRAGMA` statements, virtual-table extensions and other features not required by the objective.
- Apply statement/output/time bounds; cap result rows rendered in the UI.
- Never treat a SQL editor as an entry point to platform account storage or IndexedDB.
- Keep the database Worker isolated from auth/session data.

### Acceptance criteria

1. A fresh reset generates the documented deterministic dataset.
2. The baseline and indexed query return equivalent expected rows.
3. The actual SQLite query plan changes for the intended lab query and the interpretation tests pass against the pinned version.
4. The learner can inspect the underlying query/plan and understands what the plan demonstrates.
5. Timing uses repeated comparable runs and does not claim production latency.
6. Index trade-offs include write/storage effects.
7. Navigation detours into concepts and back preserve investigation context.
8. Reset, cancellation, reload and initialization failure are understandable and recoverable.
9. A beginner can complete the entire experience without accounts, paid services or external setup.

## 11.6 Python in the browser

Pyodide is an approved optional execution tool for suitable Python-learning and data-manipulation experiences.

- Load it on demand, not in the initial app bundle.
- Run it in a module Web Worker so CPU-heavy Python does not freeze the interface.
- Pin an exact release and host its runtime assets under a reproducible versioned path where practical.
- Test which packages are actually available for the pinned release; Python packages with native extensions may not all work in WebAssembly.
- Bound source/input size, CPU time where enforceable, memory and output size.
- Clearly label package/runtime limitations and any differences from native CPython.
- Do not make Pyodide a substitute for system-level Python, OS tools, GPU training or packages unavailable in the browser.

## 11.7 Learner-local and learner-managed environments

When the learning objective requires native tools, multiple processes, realistic networking, privileged kernel interaction or larger datasets, provide local setup and reproducible instructions.

A setup guide should include:

1. What the tool/environment does in this activity.
2. Why the objective requires it.
3. Supported operating systems and tested versions.
4. Minimum hardware/storage/network prerequisites.
5. Guided setup, quick setup, verify-existing and advanced/custom paths.
6. A verification command and expected output.
7. Common errors and recovery steps.
8. Resource use and security implications.
9. Reset and safe cleanup.
10. A fallback path where feasible without falsely claiming identical fidelity.

Examples include local PostgreSQL, Linux system tools, local message brokers, container networking, VM-based operating-system labs and local model inference. Foundry provides the manifests and learning flow, not a paid hosted shell.

## 11.8 Containers and virtual machines

- Containers are a packaging and process-isolation tool, not a complete security boundary against a hostile learner or hostile workload.
- Teach images, registries, namespaces, cgroups, filesystem mounts, networking and capabilities as appropriate.
- Avoid `--privileged`, broad host mounts, host networking and root execution unless the learning objective specifically requires studying them and the risk is explained.
- Use disposable directories, volumes and networks.
- Recommend a VM for activities that need a stronger guest OS boundary or kernel-level experiments.
- Document CPU, memory, disk and process limits.
- Do not require a cloud VM or paid container registry.
- Docker/Podman are learner tools; Foundry does not run a shared container service in the initial architecture.

## 11.9 Optional external or institutional execution

Learners may use an institution-provided lab or an optional external service if it helps them complete an advanced activity. Such environments:

- Are not required for the core learning outcome.
- Must be described as external to Foundry.
- Must not expose Foundry secrets or learner account data.
- Need a portable local or prepared-trace route when practical.
- Must have explicit cost, privacy, data-residency and terms warnings where applicable.

## 11.10 Prepared traces and simulation integrity

Prepared traces are useful when real-time reproduction is too expensive, unsafe or dependent on specialized hardware. Every trace must include its provenance, collection method, environment, time/version context, known bias and limitations.

Simulations must expose their assumptions and reset behavior. They must not use fabricated numerical outputs that look like measured system behavior without a clear label. A deterministic simulation is often valuable for teaching causality; it should not be presented as a substitute for production measurements.

## 11.11 No shared remote execution in the baseline

There is no approved shared Foundry execution service, remote shell, hosted IDE, remote VM or arbitrary code-running endpoint in the initial architecture. Any future proposal to add it must include a new threat model, isolation design, network policy, per-user quotas, abuse response, resource budgeting, data-loss recovery, operational cost model and proof that it is not mandatory for core completion.

---

# 12. Approved technology toolbox

The toolbox is an approved set of technologies to use where an educational objective requires them. It is **not** an instruction to install every tool, bundle every library, or force every lab to use the same stack. Prefer one primary tool for a given function; add an alternative only when it teaches a materially different mechanism or solves a documented compatibility problem.

## 12.1 Foundry platform toolbox

| Area | Approved baseline | Optional/conditional additions |
|---|---|---|
| Web language | TypeScript | JavaScript only for small browser-specific snippets or teaching contrast. |
| Frontend | React + Vite | Cloudflare Vite integration for same-origin Worker/static build. |
| Routing | React Router | Hash-based routing adapter for static hosts that cannot provide SPA rewrites. |
| Styling | Tailwind CSS + CSS variables/design tokens | Plain CSS for complex component details. |
| UI primitives | Radix UI | Small custom accessible components where primitives are unnecessary. |
| Motion | Motion (`motion` package) | CSS transitions for simple state changes. |
| Remote state | TanStack Query | Direct fetch wrapper only for tiny isolated examples, not a competing state store. |
| Shared client state | Zustand | React local state for component-local values. |
| Complex workflow state | XState v5 | A small explicit reducer for a simple two- or three-state interaction. |
| Local persistence | Dexie + IndexedDB | Browser localStorage only for tiny non-sensitive preferences; never for large learner state. |
| API framework | Hono | Standard Fetch handlers for narrowly scoped adapters. |
| Authentication | Better Auth, GitHub provider | No second sign-in provider in the approved scope. |
| Database | PostgreSQL / Neon | Local PostgreSQL for development/integration testing. |
| ORM/migrations | Drizzle ORM + SQL migrations | Plain parameterized SQL for specialized queries where it is clearer. |
| Cloud DB connection | Hyperdrive isolated in Cloudflare adapter | `@neondatabase/serverless` fallback with a configured connection string. |
| Runtime validation | Zod | JSON Schema for content interchange or external tool interoperability. |
| Content | Markdown/MDX + YAML/JSON | Structured JSON for datasets and machine-generated indices. |
| Content search | MiniSearch over a build-generated static index | PostgreSQL full-text search for server-owned/private data if needed later. |
| Embedded editor | CodeMirror 6 only | None in the baseline; Monaco is excluded. |
| Diagrams | Mermaid | React Flow for manipulable node graphs; D3 for custom mechanisms and charts. |
| Testing | Vitest, Testing Library, Playwright | axe-core integration for accessibility automation. |
| Lint/format | ESLint + Prettier | Additional static-analysis rules as the codebase matures. |
| Package management | pnpm workspaces + lockfile | npm for small independent examples if required. |
| CI | GitHub Actions optional | Local `pnpm` scripts are always sufficient to run required test suites. |

## 12.2 Code editor policy

CodeMirror 6 is the one approved embedded editor. It is modular and supports the language-specific extensions, syntax highlighting, completion, diagnostics, keymaps, folding and mobile-native editing behavior needed by a browser-based learning product.

Provide reusable editor configurations rather than a separate editor implementation per feature:

- Read-only code example.
- Basic source editor.
- SQL editor.
- JSON/YAML editor.
- Challenge editor with test/submit controls outside the editor.
- Diff view.
- Log/configuration viewer.
- Advanced editor configuration when language-server-backed features are justified.

CodeMirror is an editor, not a compiler, debugger, language server or IDE. A feature requiring those capabilities must integrate the real tool/runtime appropriate to the learning objective.

Monaco is not part of the approved stack. It may be reconsidered only as an isolated optional desktop enhancement if a compelling future requirement cannot be met by CodeMirror; it must not become a second mandatory editor bundle.

## 12.3 Ten-domain learner toolbox

These are learner tools that Foundry can teach and orchestrate. They are progressively introduced and are not mandatory platform dependencies.

| Curriculum domain | Approved toolbox examples | What Foundry can teach with them |
|---|---|---|
| **1. Computer science foundations** | TypeScript, Python, Jupyter notebooks/JupyterLab, NetworkX, Graphviz, Mermaid, browser-native visualizations built with D3 | Data structures, algorithms, complexity, graph theory, discrete structures, probability experiments and computational thinking. |
| **2. Programming and problem solving** | TypeScript/JavaScript, Python, C, C++, Rust; Git and Git CLI; Node.js; CodeMirror 6 in-browser; optional learner-selected local editors such as Vim/Neovim or VS Code/VSCodium | Types, control flow, memory, functions, OOP/functional patterns, references/pointers, compilation, debugging, CLI and version control. |
| **3. Software engineering and code architecture** | TypeScript, Node.js, Git, Vitest, Testing Library, Playwright, ESLint, Prettier, Zod, OpenAPI, GitHub code review and CI | Modularity, contracts, refactoring, unit/integration/e2e testing, API design, architectural boundaries, code review and technical debt. |
| **4. Computer architecture and operating systems** | Linux, Bash, GCC/Clang, GDB, strace, perf, Valgrind, QEMU, xv6 or another openly licensed teaching OS, Docker Engine/Podman where useful | Processes/threads, scheduling, virtual memory, system calls, file systems, concurrency, deadlocks, compilation/linking/loading and resource behavior. |
| **5. Networking and internet infrastructure** | curl, dig, ping, traceroute/mtr, tcpdump, Wireshark, OpenSSL, Nginx, Caddy, local DNS/HTTP servers, Mininet where useful | DNS, IP/subnetting, TCP/UDP, TLS, HTTP, WebSockets, routing, proxies, reverse proxies, load balancing, NAT, latency and network diagnosis. |
| **6. Databases and data engineering** | SQLite, PostgreSQL, DuckDB, SQL, `EXPLAIN`/query plans, Python, pandas, dbt Core for suitable pipelines, local ETL scripts, Redis-compatible Valkey where a key-value store is the objective | Relational modeling, SQL, normalization, B-trees/indexes, query execution, transactions, isolation, caching, pipelines, data integrity and system-specific trade-offs. |
| **7. System design and distributed systems** | PostgreSQL, NATS, RabbitMQ, Apache Kafka, Valkey, Docker/Podman, `tc`/`netem`, Toxiproxy, OpenTelemetry, TLA+ for selected formal reasoning | Queues, brokers, ordering, idempotency, retries, backpressure, replication, consistency, failure injection, leader election, distributed transactions and resilience. |
| **8. Production engineering and infrastructure** | Linux, Bash, Docker Engine/Podman, kind/k3d/minikube for local Kubernetes, OpenTofu, Ansible, GitHub Actions, Prometheus, Grafana, Loki, Tempo, OpenTelemetry, BuildKit | Containers, VMs, CI/CD, infrastructure-as-code, deployments, service health, metrics/logs/traces, incident response, SLOs, capacity, backups and recovery. |
| **9. Security and software reliability** | OWASP materials and Juice Shop, OWASP ZAP, OpenSSL, age, SOPS, Gitleaks, Trivy, Syft/Grype, Semgrep Community Edition where its license/maintenance is suitable, standard Linux security tools | Threat modeling, auth/authz, sessions/tokens, TLS, secrets, secure API design, input handling, dependency vulnerabilities, scanning, integrity and safe failure. |
| **10. AI and Machine Learning Systems** | Python, NumPy, pandas, SciPy, scikit-learn, PyTorch, JAX, ONNX Runtime, Pyodide, local `llama.cpp`, Hugging Face Transformers, sentence-transformers, FAISS, pgvector, MLflow for local experiment tracking | Linear algebra/statistics, supervised/unsupervised learning, evaluation, neural networks, transformers, tokenization, embeddings, inference, quantization, RAG, vector search, serving, batching, MLOps and LLMOps. |

A tool is included as a teaching option only after checking its current license, maintenance, hardware needs, supported platform and installation/recovery story. Docker Desktop licensing, proprietary cloud account requirements, model-weight licenses and hardware constraints must be explained rather than quietly assumed.

## 12.4 Additional specialization toolbox (future)

The knowledge architecture can later connect to specializations without changing its core model. Examples include:

| Specialization | Possible tools |
|---|---|
| Programming language theory and compilers | LLVM/Clang, ANTLR, Tree-sitter, compiler construction projects and language-specific toolchains. |
| Graphics and rendering | Three.js, WebGL/WebGPU, Blender, OpenGL/Vulkan where learner hardware supports them. |
| Computer vision | OpenCV, NumPy, scikit-image and local image datasets. |
| Robotics | ROS 2, Gazebo and simulator-based workflows before optional hardware. |
| Embedded systems | Zephyr, PlatformIO, QEMU and optional microcontroller boards. |
| Cryptography | OpenSSL, libsodium and age; use established libraries for real cryptographic operations rather than teaching learners to invent production cryptography. |
| Data science | Python, Jupyter, pandas, NumPy, SciPy, scikit-learn, DuckDB and local datasets. |
| Human-computer interaction | Browser APIs, accessibility tooling, usability-test methods and open prototyping tools such as Penpot where suitable. |
| Formal methods | TLA+, Alloy and model-checking tools appropriate to the topic. |

These remain future curriculum expansion, not an initial delivery commitment.

## 12.5 Tool introduction policy

- Introduce one tool when an experience needs it; do not create a giant mandatory onboarding install.
- State whether the tool is required, optional or an advanced alternative.
- Provide guided, quick, verify-existing and advanced/custom setup tracks.
- Pin or declare tested versions for reproducible labs.
- Provide commands for verification and cleanup.
- Offer OS-specific instructions where needed.
- Avoid tools whose free tier or hosted endpoint is the only path to the activity.
- Where a tool is large (Pyodide, language toolchain, local model), load/download it only when selected.
- Show the educational reason for introducing the tool. Installation is not itself evidence of mastery.

## 12.6 License and maintenance policy

- The source and content license choices must be recorded in a separate explicit legal decision before public release. A reasonable candidate is Apache-2.0 for source and CC BY-SA 4.0 for original educational content, but these are **recommendations for review, not locked legal decisions**.
- Third-party libraries, fonts, icons, datasets, model weights, screenshots and copied snippets retain their own license/attribution obligations.
- Do not assume that a model being downloadable means its weights are open source or commercially reusable.
- Maintain a dependency inventory with purpose, license, maintenance status, version range and owning module.
- Prefer dependencies with clear licenses, stable releases, active maintenance and portable local behavior.
- Review licenses before adding system tools to learner setup instructions, particularly container tooling, model weights and datasets.

---

# 13. Learner portfolio and artifact architecture

## 13.1 Ownership principle

A learner's engineering work belongs to the learner. Foundry may organize, describe, assess and link to that work, but it must not make the platform database the only place where a meaningful artifact can exist.

The preferred durable location for source code and substantial project files is a learner-controlled local directory or Git repository. Foundry stores the minimum metadata needed to make the learning journey coherent: references, artifact descriptions, evidence provenance, version identifiers and optional hashes. It does not need to mirror every repository or retain every large binary.

The platform must remain useful to a learner who never signs into GitHub, never grants a repository permission, or chooses not to publish work online.

## 13.2 Recommended portfolio layout

For a learner who uses Git, Foundry supports two complementary repository models:

### A. Personal Foundry Labs monorepo (`foundry-labs`)

Recommend one personal repository named `foundry-labs` for smaller, self-contained labs and experiments across domains:

```text
foundry-labs/
├── README.md
├── portfolio-index.yaml
├── foundations/
├── programming/
├── software-engineering/
├── computer-architecture-os/
├── networking/
├── databases-data-engineering/
├── distributed-systems/
├── production-infrastructure/
├── security-reliability/
├── ai-ml-systems/
├── evidence/
└── .github/
    └── workflows/
        └── verify.yml
```

### B. Standalone flagship project repositories

Substantial projects should use separate repositories created from versioned Foundry templates so each project has an independent README, commit history, tests, documentation and lifecycle:

```text
flagship-project/
├── src/
├── tests/
├── docs/
│   ├── ARCHITECTURE.md
│   └── DECISIONS.md
├── .github/
│   └── workflows/
│       └── verify.yml
├── package.json
├── README.md
└── .gitignore
```

Do not create a new repository for every tiny exercise; that creates unnecessary administration. Portfolio entries link to the learner's own artifact location and may include title, summary, domain, learning objectives, repository or local path, artifact version or commit SHA, test/evidence references, environment description and reflection. Avoid storing private source code in a publicly readable portfolio index.

## 13.3 Template repositories and versioning

A template repository is useful for substantial project starting points. A learner-created repository is a snapshot; later changes to the original template do not automatically flow into the learner's copy. Therefore:

- Version template repositories and tag meaningful template releases.
- Include the template version and source commit in the generated project README or manifest.
- Document breaking changes and a manual upgrade path.
- Keep starter templates small and explain their important files.
- Do not force a learner to accept upstream changes that could overwrite their work.
- Include a starter `.github/workflows/verify.yml` calling the Foundry-maintained reusable verification workflow pinned to an immutable full commit SHA, while ensuring local test commands always work without GitHub Actions.

Use templates when they reduce repeated setup without hiding the underlying engineering work. A starter project should not become a black box that learners merely fill in.

## 13.4 Repository integration boundaries

The portfolio target architecture includes a read-only GitHub App integration. Implementation is scheduled for Phase 6; this is not an unresolved architectural choice. GitHub OAuth App identity and GitHub App repository authorization remain separate boundaries.

The GitHub App is installed only on repositories explicitly selected by the learner. Request the minimum read-only permissions needed: repository metadata read, contents read, Actions read and Checks read only if the implementation needs the Checks API. Do not request write permissions. Installation tokens are minted server-side, short-lived and never exposed to the browser or stored in PostgreSQL. The app stores the immutable repository ID and selected installation metadata, not a broad OAuth credential.

A learner can use a public repository, a private repository or no remote repository at all. Public repositories are recommended for portfolio visibility but are never required. Private repositories remain supported; hosted Actions usage may be subject to GitHub allowance or billing policy. Local test commands remain authoritative and available without GitHub Actions. Foundry never publishes, creates or changes repository visibility without explicit learner action.

### CI verification is on-demand pull

Initial CI verification is initiated by the learner through `POST /api/v1/portfolio/repositories/{id}/verify`. Foundry pulls GitHub Actions run data for the submitted commit SHA and validates it server-side. No webhook listener, webhook secret, webhook delivery store or background event consumer is required initially. The API can be invoked again to refresh the observed result. A later webhook design is optional and requires a separate security, replay and delivery-idempotency decision.

The verifier must confirm the immutable repository ID, exact commit SHA, expected workflow path and workflow file blob SHA at that commit, completed successful run, run attempt, approved suite ID/version, and trusted reusable workflow reference pinned to an approved full commit SHA. A learner-controlled workflow that merely reports success is not authoritative. The trusted reusable workflow and test harness are maintained in a Foundry-controlled repository. `ci_observed` proves that a qualifying CI run was observed for the commit; it does not prove authorship, originality or learner understanding.

Do not request broad `repo` OAuth scope merely to display a portfolio link or authenticate a user. Never persist a long-lived personal access token. Treat repository content and API responses as untrusted input.

## 13.5 GitHub App verification contract

The GitHub App integration uses the following API surface:

| Endpoint | Method | Purpose |
|---|---|---|
| `/api/v1/portfolio` | GET | List the current learner's portfolio entries. |
| `/api/v1/portfolio/entries` | POST | Create a portfolio metadata entry. |
| `/api/v1/portfolio/entries/{id}` | PATCH | Update learner-editable entry metadata with revision checking. |
| `/api/v1/portfolio/entries/{id}` | DELETE | Delete an entry, not the repository or artifact. |
| `/api/v1/portfolio/github/install` | POST | Begin GitHub App installation flow with validated state. |
| `/api/v1/portfolio/github/callback` | GET | Validate installation callback state and record the installation. |
| `/api/v1/portfolio/repositories` | GET | List repositories available through the learner's installation. |
| `/api/v1/portfolio/repositories/{id}` | DELETE | Disconnect the selected repository from Foundry. |
| `/api/v1/portfolio/repositories/{id}/verify` | POST | Pull and verify CI evidence for an exact commit SHA. |
| `/api/v1/portfolio/repositories/{id}/verifications` | GET | List verification records for a connected repository. |
| `/api/v1/portfolio/verifications/{id}` | GET | Read one verification record. |

Installation callback state is single-use, time-limited and bound to the initiating authenticated user. Verify the installation ID and repository ownership against GitHub before persisting a connection. Repository listing and every subsequent operation are scoped to the authenticated user and stored repository ID. Disconnecting a repository revokes or removes Foundry's integration relationship where supported; it does not delete learner content.

On-demand verification sequence:

1. Learner installs the Foundry GitHub App on selected repository/repositories.
2. Foundry validates callback state, checks installation identity and persists selected repository IDs.
3. Learner submits an exact commit SHA to the verify endpoint.
4. The Worker creates a GitHub App JWT and exchanges it for a short-lived installation access token.
5. Foundry requests workflow runs filtered by `head_sha`, then retrieves the selected run, jobs and workflow file at that commit.
6. Foundry verifies repository ID, exact commit SHA, workflow path and blob SHA, run completion/conclusion, run attempt, expected suite ID/version and trusted reusable workflow reference pinned to a full approved SHA.
7. Foundry persists a `ci_verification_records` row with unique `(repository_connection_id, run_id, run_attempt)` and creates or links a `ci_observed` evidence record.
8. The response explains pass/fail/unknown and the checks that were actually verified.

The verify endpoint must be idempotent for the same repository/run/attempt. A changed run attempt is a distinct record. Do not trust client-submitted conclusions, workflow metadata or result payloads. Limit response payloads to the fields needed for evidence and learner explanation.

## 13.6 Portable artifact contract

Where a lab produces a machine-readable result, define a small documented artifact manifest. A conceptual record is:

```json
{
  "formatVersion": 1,
  "foundryActivityId": "why-is-this-api-slow",
  "activityVersion": "1.0.0",
  "runId": "learner-generated-stable-id",
  "createdAt": "2026-12-21T00:00:00Z",
  "contentVersion": "2026.12",
  "datasetVersion": "1.0.0",
  "testSuiteVersion": "1.0.0",
  "environment": {
    "kind": "browser-wasm",
    "runtime": "sqlite-wasm",
    "runtimeVersion": "recorded-at-run-time"
  },
  "source": {
    "repository": null,
    "commit": null
  },
  "result": {
    "status": "completed",
    "measurements": [],
    "checks": []
  },
  "provenance": "local_reported"
}
```

This is a portable concept, not a command to embed personally identifying details in a public file. Do not include secrets, access tokens, private URLs or unnecessary personal data. Use stable activity IDs and explicit schema versions. Unknown future fields should be handled according to a documented forward-compatibility policy.

## 13.7 Portfolio privacy and export

- Foundry's account-level portfolio view and personal records remain private to the learner by default unless the learner explicitly chooses to publish or export a summary.
- For learner-owned GitHub portfolio repositories, public repositories are recommended by default (for recruiter visibility and free standard GitHub Actions runners), while private repositories and local-only work remain fully supported (matching Section 13.4). Foundry never makes a repository public automatically.
- Foundry must clearly distinguish a local artifact, a private repository link and a public repository link.
- Do not expose internal account IDs, email addresses, session identifiers or private evidence in a public index.
- Allow export of portfolio metadata in documented JSON or YAML and Markdown summaries.
- Preserve links and commit identifiers when exporting, but do not claim to preserve the repository itself when it remains hosted elsewhere.
- Provide a manual path: download the artifact, initialize Git locally, or push to a learner-chosen Git host.

---

# 14. Assessment, evidence and engineering capability architecture

## 14.1 Assessment is multi-layered

Foundry must not treat one quiz score, one successful test run or one activity completion as a universal measure of engineering ability. Assessment should match the capability and learning objective being observed.

Use four complementary evidence layers:

### Layer 1 — Deterministic browser-side checks

These checks validate things the platform can observe directly: expected state transitions, interaction completion, output shape, selected configuration, deterministic invariants, known-answer cases and simple local assertions. They are useful for immediate feedback and progression.

They are not tamper-proof. A browser check can be changed, skipped or replayed by a determined learner. Label it as a `browser_checked` result, not an independently verified engineering certification.

### Layer 2 — Bundled local tests

A lab or project may include a test harness that learners can run on their own machine. Depending on the activity, it may include:

- Unit tests for isolated behavior.
- Integration tests for real component boundaries.
- API or protocol contract tests.
- Edge-case and boundary-condition tests.
- Property or invariant checks.
- Regression tests for a reproduced failure.
- Static analysis and type checks.
- Performance or resource measurements where the environment makes them meaningful.

Ship the test command, expected prerequisites, fixture data, version and interpretation. The learner must be able to run core validation without signing in or using a paid CI service. Avoid tests that require an undocumented network endpoint.

### Layer 3 — Optional CI evidence

GitHub Actions may run the same documented tests in a repository. CI is optional evidence, not a gate that blocks core learning. The workflow should record the repository, commit SHA, workflow identity, test harness release or immutable commit, activity version and result. If Foundry later recognizes CI automatically, verify that the observed run belongs to the expected repository and commit and used an approved harness/version. A green status from an unrelated or learner-modified workflow is not authoritative proof of correctness.

### Layer 4 — Engineering reasoning and qualitative review

Some outcomes cannot be reduced to automated assertions. Use structured rubrics, design artifacts, failure investigations, written explanations, experiment plans, trade-off analysis, debugging timelines, diagrams and reflection. Where appropriate, ask the learner to reproduce a failure, defend a design choice, explain an unexpected measurement or revise an earlier decision after new evidence.

Do not imply that a rubric completed by the learner is independent expert review. Label self-assessment, peer review (if a future feature is approved) and educator/expert review distinctly.

## 14.2 Eight capability dimensions

The platform's capability model retains the eight dimensions established in the product blueprint, using stable `snake_case` machine-readable IDs across schemas, rubrics, APIs and database records:

| ID | Canonical name | Description |
|---|---|---|
| `problem_understanding` | Problem understanding | Clarify the situation, goals, constraints, stakeholders and observable symptoms. |
| `fundamental_understanding` | Fundamental understanding | Explain relevant concepts, mechanisms, assumptions and limits. |
| `design_and_abstraction` | Design and abstraction | Model a system, define interfaces, compare approaches and select an appropriate level of abstraction. |
| `construction` | Construction | Implement, configure, integrate and deliver a working solution. |
| `investigation_and_empirical_reasoning` | Investigation and empirical reasoning | Form hypotheses, collect evidence, design experiments, measure behavior and interpret results. |
| `systems_thinking` | Systems thinking | Reason about interactions, dependencies, scale, failure propagation and system-level effects. |
| `engineering_judgment` | Engineering judgment | Evaluate trade-offs, risk, complexity, maintainability, reliability, security and operational consequences. |
| `continuous_learning_and_adaptation` | Continuous learning and adaptation | Incorporate feedback, revise beliefs, investigate gaps and improve the solution over time. |

An experience may contribute to one or more dimensions. It must declare which ones it is designed to observe and which are outside its scope.

## 14.3 Evidence states

Use the following evidence states for a capability observation:

- **Not yet observed** — no relevant evidence has been collected. This is not a claim that the learner lacks the capability.
- **Emerging evidence** — some relevant evidence exists, but it is partial, highly scaffolded, narrow or not yet repeatable.
- **Demonstrated** — evidence shows the learner can perform the target capability in the stated context with the expected degree of independence.
- **Well-supported** — multiple meaningful, sufficiently independent pieces of evidence support the capability across contexts or over time.

Do not create one global “engineering score”. A learner's profile should show the capability dimension, context, evidence, level of independence, recency and known limitations. Absence of evidence is not evidence of absence.

Initial observation policy (version this policy and retain the policy version with derived observations):

- `not_yet_observed`: no qualifying evidence is linked to the capability.
- `emerging_evidence`: at least one relevant, valid evidence item exists, but evidence is partial, scaffolded or narrow.
- `demonstrated`: multiple independent activities, or one substantial rubric-assessed artifact, demonstrates the stated criteria in context.
- `well_supported`: repeated corroborating evidence exists across activities and preferably across evidence types, contexts or higher-trust review.

An evidence item maps only to explicitly declared capability dimensions, with a rationale. One item may support more than one dimension only when the activity rubric justifies each mapping. Quiz/test completion alone does not automatically advance every dimension. Evidence supports contextual observations; it is not a universal score. If evidence is deleted, withdrawn or invalidated, recompute affected observations and show the learner why the state changed. Thresholds are initial product policy, not scientifically validated psychometric claims.

## 14.4 Evidence provenance labels

Every evidence item should declare how it was obtained. The initial vocabulary is:

| Provenance | Meaning | What it does not prove |
|---|---|---|
| `browser_checked` | A Foundry client-side check observed a result in the browser. | That the result is tamper-proof or independently reproduced. |
| `local_reported` | A learner ran a local test or experiment and imported/reported its output. | That Foundry observed the machine or authenticated the raw execution. |
| `ci_observed` | Foundry verified an external CI run using the configured repository/commit/workflow checks. | That the learner personally authored the work or understands every part of it. |
| `manual_review` | A named reviewer performed a review under a documented rubric. | A universal or permanent measure of ability beyond the reviewed context. |
| `self_reflection` | The learner recorded an explanation, assessment or reflection. | Independent verification of the claim. |

These five values are the complete canonical provenance vocabulary for APIs, database records, artifact manifests, local test-runner output, content schemas and UI labels. Store the machine value exactly as shown; human-readable labels may use spaces. Unknown provenance values are rejected, not normalized silently.

Use clear labels in UI and exports. Never silently upgrade a `local_reported` artifact to `ci_observed` or `manual_review` based only on a user-supplied screenshot or text claim.

## 14.5 Evidence record model

The `evidence_records` table in Section 8 stores the account-associated metadata. A practical evidence payload should carry, where relevant:

- Stable evidence ID and learner owner.
- Activity ID and exact activity/version identifier.
- Assessment/test suite ID and version.
- Content, scenario and dataset versions.
- Execution adapter and environment class.
- Relevant OS, runtime, toolchain and version details.
- Configuration that affects reproducibility, excluding secrets.
- Result summary and machine-readable check outcomes.
- Measurement units, number of trials, summary statistics and known noise sources when recording performance.
- Artifact reference, optional commit SHA and optional content hash.
- Provenance method and verification timestamp.
- Learner explanation or reflection, if supplied.
- Creation time and any revision/supersession relationship.

Store the smallest data set necessary. Large logs, source files, packet captures, model weights and datasets belong in learner-controlled artifacts unless an activity has a clearly justified, bounded, non-sensitive local storage requirement.

## 14.6 Measurement integrity

For performance-focused labs:

- State whether a measurement is real, simulated, replayed or estimated.
- Record the measurement environment and tool/runtime version.
- Distinguish warm-up from timed trials.
- Use repeated trials and show variation where useful.
- Explain device and browser variability.
- Avoid comparing absolute times from unrelated devices as if they were directly equivalent.
- Prefer structural evidence (for example, query-plan changes, operation counts or algorithmic invariants) where raw speed is too noisy.
- Preserve enough inputs and version metadata to reproduce the experiment.

A performance score without methodology or context is not credible evidence.

---

# 15. Deployment architecture and operating model

## 15.1 Deployment targets and hierarchy

The frontend is a Vite-built static application. The approved hosting options are:

1. **Cloudflare Workers with Static Assets — preferred integrated deployment.** Build the Vite app to static assets and serve them from the same Worker deployment as the Hono API and Better Auth routes. The browser sees one origin, avoiding cross-site cookie complications in the default deployment. The Worker handles `/api/*`; the static asset binding serves the app shell and hashed assets. Use one `wrangler.jsonc` configuration and one entry point at `apps/api-worker/src/index.ts`. Configure the asset directory explicitly, set `not_found_handling` to `single-page-application`, and set `run_worker_first` for `/api/*` so API/auth requests reach Hono while client routes receive the SPA shell. Do not maintain a parallel `wrangler.toml` or a second `src/worker.ts` entry point.
2. **Cloudflare Pages — approved static frontend hosting option.** Pages is a suitable Vite static host. Pages Functions can be used for server-side routes, and same-origin integration is possible with an appropriate Pages/Worker configuration. However, do not casually place the API on a separate `workers.dev` origin and assume cookie-based sessions will work. For a new integrated full-stack deployment, Cloudflare's current documentation favors Workers with Static Assets. A Pages-only deployment is a static guest-capable deployment unless an authenticated same-origin API path has been explicitly configured and tested.
3. **GitHub Pages — portable static fallback.** Suitable for the guest experience and public learning content. It does not run the Hono server or Better Auth. It must not contain private learner data, server secrets or pretend to provide signed-in synchronization. Configure the Vite base path for the repository URL and test SPA routing under the Pages path model.
4. **Local build — always-available portable fallback.** `pnpm build` creates a static output directory. A learner can serve it with any suitable local static server or inspect the build artifacts. Guest persistence uses browser IndexedDB for the supported local origin. Signed-in functionality is unavailable unless the learner points the local frontend to a separately configured API and the origin/cookie/CORS policy has been deliberately set up.

Static hosting is a delivery mechanism, not a guarantee of a permanently free hosted backend. The app must continue to provide meaningful guest learning when optional infrastructure is unavailable.

## 15.2 Same-origin authentication default

The default deployment should expose:

```text
https://<foundry-host>/              -> Vite static app
https://<foundry-host>/api/v1/*      -> Hono API
https://<foundry-host>/api/auth/*    -> Better Auth GitHub OAuth and session routes
```

This arrangement makes host-only, secure, HTTP-only session cookies straightforward and keeps credential-bearing browser requests same-origin. If the frontend is on `foundry.pages.dev` and the API is on `foundry-api.workers.dev`, they are different sites. `SameSite=Lax` cookies will not behave as same-site credentials across that boundary; a cross-site setup may require `SameSite=None; Secure`, explicit credentialed CORS, exact allowed origins and additional CSRF review, and browser privacy restrictions may still affect it. Do not make that split the default or rely on permissive wildcard CORS.

For a no-custom-domain initial deployment, a single Worker with Static Assets and API routes is the preferred way to keep one origin. If a Pages deployment is chosen, use a documented same-origin Worker route/advanced integration and test the complete OAuth redirect and callback flow in real browsers.

## 15.3 Cloudflare Worker deployment

The Worker deployment package contains:

- Hono request router and route modules.
- Request-scoped database client and request-scoped Better Auth factory; no live connection or pool is retained across invocations.
- Better Auth GitHub OAuth integration.
- Drizzle application repositories and migrations reference.
- Cloudflare environment adapter.
- Hyperdrive binding and connection initialization, isolated within `apps/api-worker/adapters/cloudflare/`.
- Vite static asset binding and fallback behavior for SPA routes.

Set `nodejs_compat` explicitly where required by Better Auth and dependencies, and pin a reviewed compatibility date. Do not enable compatibility flags without testing the runtime surface they affect. The application-level Hono routes and repository interfaces must not import Cloudflare-specific globals.

Use one canonical `wrangler.jsonc` configuration at `apps/api-worker/wrangler.jsonc` and one Worker entry point at `apps/api-worker/src/index.ts`. Configure the built asset directory explicitly. The Static Assets configuration must set `not_found_handling` to `"single-page-application"` and `run_worker_first` to `["/api/*"]`, ensuring API/auth requests reach Hono while client-side routes receive the SPA shell. Keep Hyperdrive binding IDs and environment-specific settings in the appropriate environment configuration; never commit live credentials. Do not maintain a parallel `wrangler.toml` or alternate `src/worker.ts` entry point.

## 15.4 Cloudflare Pages deployment

For a static Pages deployment:

- Build command: `pnpm build` (or a workspace-specific filtered command once the monorepo scripts are finalized).
- Output directory: the Vite app's `dist` folder.
- Runtime configuration: public, non-secret configuration only.
- Authenticated API: absent unless a same-origin Pages Functions/Worker route is explicitly deployed and tested.
- Guest data: browser IndexedDB, with export/import.
- API route behavior: show a clear unavailable/not-configured state, not an infinite loading spinner.

If Pages Functions are used, they run under the Workers runtime and consume applicable Workers usage. Keep the same Hyperdrive boundary in the Cloudflare adapter and do not duplicate database connection initialization in page feature code.

## 15.5 GitHub Pages deployment

GitHub Pages is a fallback for static educational content and the guest web app. It is not a replacement for the API or database. Deployment must:

- Set Vite `base` to the repository path where necessary.
- Use relative-safe asset links and ensure the router supports a configurable basename or hash routing if required by the Pages path limitation.
- Avoid relying on rewrite rules that GitHub Pages does not provide.
- Avoid placing private API keys or OAuth client secrets in frontend variables.
- Leave signed-in account pages hidden or clearly unavailable when no backend is configured.
- Provide export/download for local work.

Do not expose private portfolio information or account records through a public Pages repository.

## 15.6 Neon PostgreSQL configuration

Use separate databases/projects or at least isolated credentials and schemas for development, preview/test and production as practical within free-plan limits. Never let a preview deployment share production write credentials by default.

The Cloudflare adapter creates a new request-scoped database client from its Hyperdrive binding. Configure Hyperdrive with the appropriate Neon connection string and pooled connection mode. The adapter converts the binding into the database driver shape expected by Drizzle. Hyperdrive retains the origin-side pooled connections; the Worker-side client is never retained across requests. The application sees only the repository interface. Better Auth is constructed from the same request-scoped database dependency inside the auth handler, not as a module-global instance that closes over a live client.

The fallback driver is `@neondatabase/serverless`. It is the zero-additional-Hyperdrive-setup option: it avoids provisioning a Hyperdrive binding, but it still requires a correctly scoped `DATABASE_URL`, environment configuration and compatible query usage. It is not literally configuration-free. Select the driver mode based on transaction requirements: HTTP mode is appropriate for single queries and supported non-interactive batches; WebSocket `Pool`/`Client` mode can support interactive transactions but must be created, used and closed inside one Worker request. Keep the fallback isolated behind the same adapter/repository contract and run the same integration tests against both paths. For Better Auth, do not accept weaker multi-record consistency just to use HTTP mode: prefer the request-scoped Hyperdrive/native PostgreSQL connection or prove the WebSocket fallback's transaction behavior.

No frontend module receives `DATABASE_URL`, Hyperdrive credentials or a raw database connection. All database access is server-side.

## 15.7 Current free-tier operational envelope (verified 21 December 2026)

The following is a snapshot for planning. Provider terms, quotas and features can change without Foundry's control. None of these allowances is an architectural guarantee, and a free plan must never become the only route through a core learning objective.

| Service | Current free allowance / behavior to plan around | Architectural response |
|---|---|---|
| Cloudflare Workers Free | Current documentation states 100,000 requests/day, 10 ms CPU time per HTTP request, 128 MB memory, up to 50 subrequests/request and up to 6 simultaneous outgoing connections. Network waiting is distinct from CPU time. | Keep handlers small, avoid heavy synchronous computation, measure CPU use, rate-limit expensive endpoints and preserve static/guest learning when API capacity is unavailable. |
| Cloudflare Pages static assets | Static asset delivery is free and has no request limit under the current Pages pricing model. Pages Functions are a different matter and use Workers pricing/limits. | Use Pages as a static distribution option; don't confuse static request availability with backend API capacity. |
| Cloudflare Pages builds | Free plan currently allows 1 concurrent build, 500 builds/month and a 20-minute build timeout; static asset requests remain free and unlimited. | Cache package installation and avoid deploying every content edit separately if a content release can be bundled. Validate quotas before relying on frequent preview builds. |
| Neon Free | Current plan documentation states 100 CU-hours per project/month, 1 GB Postgres storage/project (20 GB total across Free projects), 5 GB monthly public network transfer/project, scale-to-zero after five minutes of inactivity and no uptime SLA. The plan currently includes up to six hours of instant restore history (subject to the 1 GB change-history limit) and one manual snapshot; scheduled backup schedules are not included on Free. Exceeding the 5 GB egress allowance suspends compute and returns HTTP 402 until the next period or upgrade. | Keep account records compact, index access patterns, avoid storing artifacts, inspect egress and query volume, retain manual exports and test restoration. Free-plan restore features are useful but are not a substitute for learner exports or an operator recovery plan. |
| GitHub Pages | Static-only; public repositories can use it on GitHub Free. Published site ≤1 GB, soft bandwidth limit 100 GB/month and soft build limit 10/hour. GitHub Pages is not intended for sensitive transactions or as a SaaS hosting service. | Treat as an optional guest/static mirror, not authenticated app hosting or a backend; do not collect learner account data on this deployment. |
| GitHub Actions | Public standard runners are currently free; private usage is governed by account-specific included usage and billing/limits. | CI remains optional. Local scripts are mandatory; workflows should fail clearly when unavailable rather than blocking the curriculum. |

At implementation time, capture the exact free-plan terms in deployment notes and re-check provider documentation before setting quotas or alert thresholds. Do not publish a lifetime promise based on these numbers.

## 15.8 Operational budgets and limits

Set application-level limits lower than provider hard limits where possible. Initial limits should be tuned through measurement rather than treated as arbitrary forever-values:

- Request body size caps per endpoint.
- Pagination limits on list endpoints.
- Maximum number and size of imported guest records per batch.
- Maximum evidence payload size; large artifacts stay out of the API.
- Query timeout and bounded result rows for user-facing operations.
- Rate limits for OAuth callbacks, guest import, evidence writes and account deletion.
- Maximum number of simultaneous lab workers in a browser tab.
- Worker CPU measurement for authentication, JSON validation and response serialization.

Return a stable error code and a helpful retry or export route when a limit is reached. Do not silently discard learner work.

## 15.9 Environment variables and configuration

Separate public build-time values from server secrets.

**Frontend public configuration may include:** API base path (prefer relative `/api` in same-origin deployment), content release identifier, public feature flags and public documentation links. These values are not secrets.

**Server-only secrets and bindings may include:** GitHub OAuth client secret, Better Auth secret, database connection string or Hyperdrive binding, application encryption keys if a feature later requires them, and any future webhook secret. Never prefix these with Vite's public environment variable convention or ship them in the static bundle.

Maintain `.env.example` with names and safe placeholders only. Local development should use untracked environment files. Production secrets must be configured in the hosting environment and rotated using a documented process.

## 15.10 Database migrations and schema lifecycle

- Use Drizzle schema and versioned SQL migrations as the source of truth.
- Review generated SQL before applying it.
- Apply additive migrations first where possible: add nullable columns/tables, deploy compatible code, backfill bounded data, then enforce constraints in a later release.
- Avoid a single deploy that both removes fields and deploys code that still reads them.
- Record the migration version in deployment output.
- Never let every request execute migrations.
- Run migrations through an explicit deployment/admin command with a tightly scoped migration credential.
- Test clean database creation, upgrade from the previous schema and rollback/forward-repair strategy.
- Treat destructive rollback as a data-recovery event, not a routine button.

## 15.11 Backups, export and restoration

The zero-cost architecture cannot assume a paid backup service. It must still have an honest recovery plan:

- Learner account export is a product feature and should include preferences, progress, notes, saved items, evidence metadata and references in a documented format.
- Guest export is available without authentication.
- Keep code/content curriculum in version control; learner artifacts stay in learner-owned repositories or files.
- Maintain an operator database export process (for example `pg_dump`) and document where an operator can store it without assuming a free unlimited storage bucket.
- As verified on 21 December 2026, Neon Free lists up to six hours of instant restore history (subject to its change-history limit) and one manual snapshot; scheduled backup schedules are not included on Free. Re-check these terms before relying on them.
- This is not an uptime SLA, a long-term backup guarantee or a substitute for a learner export and a separately stored operator backup.
- Test restoration into a clean database at release intervals and after schema changes.
- State recovery point and recovery time expectations honestly. Early Foundry may have best-effort operator recovery rather than a formal high-availability guarantee.
- Make learner export easy enough that the provider database is not the sole copy of meaningful learner work.

## 15.12 Release and deployment pipeline

A release should pass the following sequence:

1. Format, lint and type-check.
2. Validate content manifests and link/reference integrity.
3. Run unit and component tests.
4. Run API and database integration tests.
5. Run lab harness tests.
6. Run Playwright end-to-end smoke tests against a preview deployment or local production build.
7. Run accessibility checks and review critical flows manually.
8. Review migration SQL and dependency/license changes.
9. Build the Vite frontend and Worker artifact.
10. Deploy preview and verify OAuth redirect/callback, API health, guest mode and one representative lab.
11. Deploy production and verify health/read-only behavior before enabling writes if a migration is involved.
12. Record the deployed commit, content version, schema version, test harness version and compatibility date.

Rollback must not corrupt data. Prefer backward-compatible code rollback while retaining additive schema changes. If a schema migration is destructive, define a forward-fix or tested restore plan before release.

## 15.13 Useful developer commands

The following are target workspace commands; they must be created and kept accurate as the monorepo takes shape:

```bash
pnpm install
pnpm dev
pnpm build
pnpm lint
pnpm format:check
pnpm typecheck
pnpm test
pnpm test:integration
pnpm test:e2e
pnpm content:validate
pnpm db:generate
pnpm db:migrate
pnpm db:check
```

A command that needs a local PostgreSQL service must say so and provide a portable local-development setup. Core guest learning and the first browser-local vertical slice must remain runnable without running PostgreSQL.

---

# 16. Failure handling and graceful degradation

Failure handling is part of the learning experience. The platform must not silently lose notes, experiments or evidence, and it must not present a provider outage as a learner mistake.

| Failure | Detection / user-facing behavior | Recovery and architecture response |
|---|---|---|
| GitHub OAuth provider unavailable | Sign-in clearly reports that authentication is temporarily unavailable. Guest mode remains available. | Retry later; do not block public content or guest labs. Avoid retaining half-created sessions. |
| OAuth callback mismatch or denied consent | Show a safe, actionable sign-in error without leaking provider tokens or internal stack traces. | Check callback URL, client ID, allowed redirect URI and exact origin; never ask the learner to paste a client secret. |
| Worker CPU limit exceeded | Return a stable service error, log endpoint and CPU timing without personal content, and avoid an indefinite spinner. | Profile the handler, reduce synchronous work, split bounded tasks into separate requests only if semantically safe, and move heavy work to the browser or learner device. Never use a paid remote worker as the default fix. |
| Worker request quota exhausted | API becomes unavailable or rate-limited while static assets may remain available. | Guest mode and local artifacts continue. Retry after quota reset or deploy a portable alternate host; do not drop pending work silently. |
| Neon database sleeping / cold start | First authenticated request may take longer. Show a bounded loading state and allow retry. | Keep connection pooling configured, avoid overly aggressive request retries and never create an uncontrolled connection storm. |
| Neon database unavailable or quota suspended | API indicates temporary database unavailability; do not display empty progress as if data was deleted. | Preserve local drafts where supported, permit account export when service resumes, alert operator and keep guest/public learning usable. |
| Hyperdrive binding missing or invalid | Worker health check marks database unavailable; logs identify adapter configuration failure. | Fix environment binding; use `@neondatabase/serverless` only as a deliberately configured adapter fallback, not a runtime guess that changes database semantics. |
| Database query or transaction failure | Return structured API error and correlation ID; do not expose SQL or database credentials. | Roll back the transaction, leave the client record unsynced, allow retry after recovery. Use idempotency on imports and other retried writes. |
| Database migration fails | Deployment halts before enabling incompatible application code. | Inspect migration logs, restore compatible code/schema, repair forward or restore from a tested backup. Never automatically continue with a partially applied destructive migration. |
| IndexedDB unavailable or storage quota reached | Guest save shows a visible failure and offers export/cleanup options. | Keep unsaved content in memory only with clear warning; do not claim it is durable. Offer download/export and a retry route. |
| Guest import interrupted | The import screen reports that the batch did not finish and that guest data remains on the device. | Re-submit using the same idempotency key and local IDs; server returns the existing result or safely resumes. Do not delete local records until learner confirms the import report. |
| Guest import contains conflicts | Show conflicting fields/records and let the learner choose the intended version or retain both as separate records. | Never silently overwrite distinct notes or evidence. Record import batch and mapping outcome. |
| Static frontend unavailable | Browser displays hosting error; local build and repository source remain portable. | Restore deployment from a known commit or use the documented alternative static host/local build. Keep content source in Git. |
| Content release has an invalid manifest | Content validation/build fails before publication. | Roll back to last valid release; preserve old content version in learner evidence. Do not silently remap saved progress to a different topic. |
| Browser Worker or WASM initialization fails | Lab explains browser requirement and includes diagnostic information. | Offer supported browser/device guidance or a learner-local execution path where educationally equivalent; never fabricate a result. |
| COOP/COEP header missing for an OPFS workflow | Feature check identifies missing cross-origin isolation before the lab runs. | Use the default in-memory database mode for the first vertical slice; enable OPFS only in a host that can provide the required headers. |
| Learner's local setup fails | Show the failing verification step and environment details requested by the lab. | Offer guided, quick, verify-existing and advanced troubleshooting; permit reset/cleanup; do not mark the activity complete merely because setup instructions were shown. |
| Local test harness version differs | Warn that the test suite and activity versions are not aligned. | Pin a compatible release or require explicit upgrade; preserve old evidence's original suite version. |
| GitHub Actions quota or service unavailable | CI evidence is unavailable; local test instructions remain visible. | Run the same commands locally; no required curriculum step depends on hosted CI. |
| Browser privacy settings block cookies | Sign-in may fail with a clear message while guest mode remains available. | Keep same-origin cookie deployment, correct cookie attributes, avoid cross-site default deployment and test browser privacy modes. |
| Provider changes free-tier terms or discontinues a feature | Architecture review identifies a new operational cost or feature removal. | Deploy to an alternate compatible host/DB where possible, use export/migration tooling, or temporarily disable sign-in while retaining guest access. Never make paid conversion mandatory for core learning. |
| Learner artifact link is missing or inaccessible | Portfolio clearly marks the artifact as unavailable and retains metadata. | Ask learner to reconnect the local file/repository; do not infer that the artifact was deleted or erase its evidence. |
| Measurement result is implausible or unstable | Show methodology, variance and limitations; avoid ranking the learner based on raw timing. | Repeat trials, inspect query plan/invariants and mark the result inconclusive if the environment prevents meaningful comparison. |

## 16.1 Retry policy

- Retry only transient, idempotent operations automatically.
- Use bounded exponential backoff with jitter for safe GETs and explicitly idempotent writes.
- Never automatically retry a non-idempotent import or deletion without an idempotency key.
- Do not create multiple simultaneous retries after a tab resumes from sleep.
- Expose a manual retry action for account writes when the server cannot confirm success.
- Treat timeout as an unknown outcome until a request status or idempotent replay resolves it; do not assume timeout means the server did nothing.

## 16.2 Logging and diagnostics

Logs should support debugging without becoming a shadow learner database:

- Include timestamp, route/template ID, request correlation ID, deployment commit, content/schema version and outcome code.
- Exclude OAuth access tokens, cookies, session secrets, raw database URLs, passwords (not collected), private notes, source code and full evidence payloads.
- Use aggregate counts and timings where possible.
- Define retention and access for logs; avoid collecting analytics that are not needed to operate the service.
- Make diagnostic export opt-in and show the learner what it contains before download or submission.

---

# 17. Testing and verification strategy

## 17.1 Testing principles

Testing must validate both platform correctness and educational integrity. A technically working widget is not sufficient if the learner can complete it without understanding the intended mechanism or if the displayed result misrepresents simulated data as a real measurement.

Tests should be runnable locally. Hosted CI is optional. Do not require GitHub Actions, paid browsers, paid test services or proprietary device farms for a learner to complete an activity.

## 17.2 Unit tests

Use Vitest for isolated logic, including:

- Content manifest parsing and schema validation.
- Domain/topic/prerequisite relationship integrity.
- Pure lab calculations and expected invariants.
- State-machine transitions and invalid transition rejection.
- Progress state normalization.
- Guest export/import serialization and version upgrades.
- API request validation and error mapping.
- Authorization predicates and ownership filters.
- Evidence provenance label mapping.
- Artifact manifest parsing.

Test boundary conditions, invalid values and version mismatch cases, not only happy paths.

## 17.3 Component and interaction tests

Use React Testing Library (or equivalent testing-library packages) for:

- Keyboard navigation and focus states.
- Empty, loading, error, offline and success states.
- Editor configuration selection and accessible labeling.
- Dialogs and conflict resolution flows.
- Reduced-motion behavior where motion is used.
- Progress indicators and evidence labels.
- Import confirmation and data-retention warnings.

Avoid tests that couple to fragile internal DOM structure when user-observable behavior is the contract.

## 17.4 Content and curriculum validation

A content-validation command should verify:

- Unique stable IDs and valid slugs.
- Every content file matches its versioned schema.
- Prerequisite and relationship references resolve.
- No invalid graph cycles where the chosen relationship type forbids cycles.
- Each activity declares learning objectives, expected evidence and supported execution modes.
- External references include source attribution and a review date where relevant.
- Simulation/replay/measurement labels are explicit.
- Lab test suite and activity versions are compatible.
- All ten core curriculum domains remain represented in the source tree or registry even when a particular domain has not shipped content yet.
- Deferred features (AI assistant, community) do not appear as required services in initial release configuration.

Content validation must run before publishing a content release.

## 17.5 API and database integration tests

Use a real PostgreSQL test database or a disposable local PostgreSQL instance for repository and migration tests. Mocking every SQL interaction is not enough to catch transaction, constraint, type, index and query behavior errors.

Verify:

- Fresh schema creation from migrations.
- Upgrade from previous migration.
- Unique and foreign-key constraints.
- Owner-scoped reads and writes.
- No cross-user access by changing IDs in requests.
- Transaction rollback when one operation in a multi-step write fails.
- Pagination stability and sort behavior.
- Guest-import idempotency across retries and interrupted requests.
- Export completeness and deletion semantics.
- Query counts and response sizes on representative data.
- Neon/Hyperdrive adapter integration.
- `@neondatabase/serverless` fallback integration against the same repository contract.

Run integration tests against an actual PostgreSQL service in local development. Keep the test setup portable; don't require a paid hosted Neon database for contributors.

## 17.6 Worker runtime tests

Test the Hono app in a Worker-compatible runtime rather than assuming Node behavior is identical. Include:

- Hono route handling and middleware order.
- `nodejs_compat` behavior required by Better Auth.
- Session cookie attributes and callback redirect.
- Worker environment binding validation.
- Hyperdrive connection creation and release behavior.
- CPU time of representative hot endpoints under the actual Worker limit.
- Static asset and SPA fallback routing.
- Error response and request cancellation behavior.
- Body size, memory and subrequest boundaries.

Keep a Node adapter test so the Hono application remains portable. A portable core does not remove the need to verify each host adapter separately.

## 17.7 Authentication and browser tests

Use Playwright for end-to-end flows. GitHub OAuth provider interactions should use a controlled test strategy (test OAuth application or test account) and should not be automated against a real learner's private account.

Test:

- Guest use with no OAuth environment configured.
- GitHub OAuth start/callback, denial, cancel and provider error.
- Session persistence and logout.
- Cookie flags in local HTTPS-like and production environments.
- Exact CORS allowlist where a cross-origin API is deliberately used.
- Browser privacy behavior and blocked-cookie fallback.
- Account deletion and session invalidation.
- API unauthorized/forbidden cases.

Never record credentials, OAuth authorization codes or session cookies in test artifacts.

## 17.8 Guest import reliability tests

This flow is a major data-integrity boundary and requires dedicated testing:

1. Empty guest database.
2. Large but permitted guest database.
3. Duplicate local ID in payload.
4. Same import request sent twice.
5. Network interruption before server receives the request.
6. Network interruption after the server commits but before the browser receives the response.
7. Conflicting notes or progress records.
8. Invalid schema version.
9. Partial validation failure.
10. User reloads or closes tab during import.
11. Learner cancels before commit.
12. Learner confirms import report and only then clears guest data.

The invariant is: no guest data is deleted merely because the browser attempted an import.

## 17.9 Execution and lab tests

Each lab must have its own test matrix based on its pedagogical objective. At minimum:

- Deterministic seed/dataset fixture.
- Initial-state validation.
- Correct and incorrect learner paths.
- Reset and retry behavior.
- Timeouts and cancellation.
- Browser Worker failure behavior.
- Real-vs-simulated label validation.
- Output artifact schema validation.
- Version compatibility.
- Device resource boundary where meaningful.

For the API latency/database slice, test that the query plan changes as expected when an index is added/dropped, SQL results remain correct, the write cost is described, and measurement methodology is visible. The test should assert the meaningful structural claim rather than a fixed number of milliseconds.

## 17.10 Security tests

- Dependency and lockfile audit.
- Secret scanning on repository commits.
- Authorization tests for every account-owned API operation.
- CSRF and origin validation for cookie-authenticated writes.
- XSS safety for learner-authored notes and Markdown.
- Upload/file type and size validation if uploads are later implemented.
- Rate-limit and abuse behavior.
- OAuth scope and redirect validation.
- Cross-tenant IDOR testing.
- Content Security Policy and security-header checks.
- Static analysis appropriate to the codebase.
- Threat-model review whenever a new execution adapter, integration or data class is introduced.

Scanning tools are advisory; review findings and false positives. A green scanner is not a security certification.

## 17.11 Accessibility verification

Automated accessibility checks are necessary but not sufficient. Use axe or an equivalent open-source checker, plus manual review:

- Keyboard-only navigation.
- Screen-reader labels and reading order.
- Focus management in dialogs and state changes.
- Contrast, text scaling and zoom.
- Reduced-motion preferences.
- Visualizations that have text or tabular alternatives.
- Touch target and mobile editor interaction.
- Error messaging that is not color-only.

Target WCAG 2.2 AA as stated in the product requirements.

## 17.12 Cross-platform compatibility matrix

Maintain a risk-based, representative test matrix rather than running the full compatibility suite on every change. The cadence below is the baseline; raise frequency when a change touches the affected risk area.

| Cadence | Minimum verification | Trigger / rationale |
|---|---|---|
| Every pull request | Unit tests, TypeScript/type checks, lint/format checks, content/schema validation, API contract tests and Chromium smoke/e2e path | Fast feedback on every change. |
| Regular integration run | Cloudflare Worker runtime, local PostgreSQL, Hyperdrive adapter and `@neondatabase/serverless` fallback | Catch runtime/connection lifecycle regressions without burdening every small UI change. |
| Weekly or scheduled | Firefox, WebKit/Safari, representative Android/iOS mobile viewport and touch checks | Cross-browser/mobile regressions are important but slower and less likely to be introduced by every isolated change. |
| Major release / pre-production | Expanded browser matrix, accessibility review, hosting targets, auth/CSRF, backup/restore and deployment rollback | Higher confidence before user-facing release. |
| Environment-guide change | Relevant Windows, macOS and Linux setup/verification paths | Run only the platform checks affected by the guide/tool change, expanding when shared prerequisites change. |
| Periodic support review | Review supported browser/OS/runtime versions and retire stale combinations | Keep the published support matrix realistic and current. |

Maintain a representative, not exhaustive, compatibility matrix:

| Area | Minimum coverage target |
|---|---|
| Desktop browsers | Current stable Chromium-based browser, Firefox and Safari/WebKit. |
| Mobile browsers | Current supported Android Chrome and iOS Safari; test touch and keyboard viewport behavior. |
| Operating systems for local setup | Windows, macOS and major Linux distributions where a local toolchain is required. |
| Static hosting | Worker Static Assets, Cloudflare Pages static, GitHub Pages path-based deployment and local build. |
| API runtime | Cloudflare Workers adapter and portable Node adapter. |
| Database | Local PostgreSQL baseline and Neon-compatible Postgres deployment. |
| Persistence | IndexedDB guest mode, signed-in API mode, export and import. |

Document unsupported combinations rather than leaving learners to infer them.

## 17.13 CI policy

GitHub Actions may run the same checks on pull requests. For public repository standard runners, current GitHub documentation describes free usage; private repositories have usage allowances and possible billing or limits. The CI plan must not require a paid runner or paid third-party test service.

The authoritative commands must also run locally. A contributor should be able to clone the project, install supported free dependencies and run required tests without a paid account. CI unavailable, quota exhausted or external service disruption must never block a learner from completing a local learning experience. For portfolio verification, the trusted test harness and reusable workflow are maintained by Foundry and pinned by full commit SHA; a learner-controlled workflow alone is not accepted as `ci_observed` evidence.

---

# 18. Non-functional requirements and quality attributes

## 18.1 Performance

Performance should be measured on representative low-, mid- and high-capability devices, including mobile hardware and constrained networks. Do not optimize solely for a high-end developer laptop.

- Keep the initial route bundle small and split domain/lab experiences at route or feature boundaries.
- Lazy-load expensive editor modes, D3 visualizations, Pyodide, large datasets and WASM modules.
- Keep animation work off the critical interaction path.
- Use Web Workers for CPU-heavy browser tasks where supported and pedagogically appropriate.
- Avoid blocking the main UI thread with parsing or measurement loops.
- Use HTTP cache headers and content-hashed immutable assets; revalidate HTML entry points.
- Avoid a mandatory service worker. Add one only after a demonstrated offline requirement and a clear cache invalidation strategy.
- Set budgets based on actual build results. Track initial JavaScript, CSS, font and image transfer size and long-task behavior in release reviews.
- On Workers, keep synchronous compute within the free CPU envelope; network wait is not CPU, but it still affects response latency and concurrent connection constraints.

## 18.2 Accessibility and responsive behavior

The target is WCAG 2.2 AA. The user interface must support keyboard navigation, visible focus, semantic structure, accessible dialogs, screen-reader labels, reduced motion, contrast, zoom and text alternatives for visual content.

Responsive design is not merely desktop shrinkage. Editors, graphs, interactive tables, terminal-like panels and multi-pane investigations require explicit narrow-screen behavior. Provide alternative views or stepwise layouts when a wide workspace cannot fit on a phone. Do not remove critical content from mobile without a clear equivalent.

## 18.3 Reliability and data integrity

- Never silently discard learner work.
- Use transactions for related database updates.
- Use idempotency keys for retriable imports and other non-idempotent commands.
- Version activity definitions, datasets and tests.
- Preserve the context in which evidence was produced.
- Treat missing backend data as an error state, not an empty learner history.
- Provide export and recovery paths.
- Test restore and migration procedures.

## 18.4 Privacy and data minimization

Collect only what the product needs to provide identity, progress, continuity and user-requested features. The product does not need invasive activity surveillance, keystroke monitoring, arbitrary source-code upload or detailed device fingerprinting to teach engineering.

Do not treat analytics data as a substitute for demonstrated capability. Keep telemetry limited, transparent and configurable. Use aggregate operational metrics where possible. Define retention for logs and account data before public launch.

## 18.5 Security

Security is a continuous property of the platform, not a one-time implementation task. Revisit the threat model when adding a new execution mode, repository integration, file type, authentication route, public endpoint or external dependency. Keep the execution sandbox separate from the trusted account/control plane.

## 18.6 Maintainability and portability

- Keep a modular monolith until independent deployment or scaling is justified by measured needs.
- Use explicit interfaces at host-specific boundaries.
- Avoid business logic coupled to Cloudflare bindings, Neon driver objects or browser globals.
- Keep schema migrations and content definitions version-controlled.
- Pin direct dependencies and commit the lockfile.
- Document supported versions and upgrade procedures.
- Prefer open standards and exported formats over proprietary state formats.
- Maintain a local-development path that does not require production credentials.

## 18.7 Cost integrity

The architectural rule remains **₹0 mandatory spend** for Foundry's core product and for learners to complete core learning paths. This is not a promise that external providers will supply free infrastructure forever or that every learner's computer, internet connection or optional hardware has no cost.

- No mandatory paid API, AI model, hosted IDE, cloud VM, GPU, database tier, CI tier or storage service.
- A provider's free plan is an optional operating convenience, not a fundamental learning dependency.
- Every hosted feature must have a degraded or portable route where core product value is affected.
- Advanced labs may require substantial learner-owned hardware or local tools; disclose requirements and provide pedagogically honest alternatives where possible.
- Do not lower the educational objective just to avoid setup or compute complexity.

---

# 19. Delivery sequence and architecture implementation roadmap

The product and technical delivery sequence uses one canonical Phase 0–6 numbering. Phase 1 contains the first vertical slice and its Milestones 1.0–1.7; those milestone numbers are not separate product phases. This technical roadmap does not replace the detailed learner-facing milestones in Document 2.

## Phase 0 — Repository and technical foundation

- Establish the reduced monorepo: `apps/web`, `apps/api-worker`, `packages/api-core`, `packages/database`, `packages/shared`, one top-level `content/`, `docs/`, `scripts/` and `tests/`.
- Configure React, TypeScript, Vite, routing, design tokens and baseline accessibility.
- Establish `apps/api-worker/src/index.ts`, Hono application composition and the portable API core, without making Phase 1 depend on an operational account backend.
- Define repository interfaces and database boundaries; add Drizzle schema/migration workflow and local PostgreSQL development configuration.
- Isolate Cloudflare bindings in `apps/api-worker/adapters/cloudflare/`; configure `wrangler.jsonc`, Worker Static Assets SPA fallback and `/api/*` routing.
- Define Hyperdrive and `@neondatabase/serverless` fallback adapters; validate request-scoped database/auth lifecycle.
- Add Better Auth configuration and a GitHub OAuth integration spike; use separate production/staging OAuth Apps. Full account services activate in Phase 2.
- Add health endpoint, shared request/response contracts, Worker-compatible tests, content schemas and build-time content validation.
- Establish the risk-based testing cadence and local commands.

Acceptance: clean clone installs and builds; static guest app runs locally; content validation passes; Hono core can be tested without Cloudflare globals; Worker adapter smoke test passes; local PostgreSQL schema/migrations can be applied; no paid dependency is required.

## Phase 1 — First complete vertical slice and guest experience

Build **“Why Is This API Slow?”** as a complete browser-local experience. The Phase 1 milestones are numbered 1.0–1.7 in Document 2 (Milestone 1.0 is the phase foundation; Milestones 1.1–1.7 cover visual foundation, experience skeleton/navigation, SQLite experiment, teaching visualizations, comparison/challenge/reflection, local persistence/resilience and founder pilot/revision).

- Start from the real API symptom and trace to data access.
- Introduce necessary table/filter concepts.
- Execute real SQL in SQLite WebAssembly inside a dedicated Web Worker.
- Compare table scan and indexed lookup with a deterministic dataset.
- Inspect actual query plans and measure repeated runs without fixed absolute timing thresholds.
- Demonstrate index storage/write-maintenance trade-offs.
- Capture structured result and learner explanation.
- Provide reset, retry, progressive help and export.
- Implement guest persistence through Dexie/IndexedDB as part of the Phase 1 milestones, with clear degraded behavior and export/import.

Acceptance: the complete slice works without account creation, OAuth, GitHub repository access, external database, paid service or cloud execution. Guest progress survives reload, and meaningful work can be exported and imported through a file.

## Phase 2 — Signed-in platform services

- Activate Hono account routes and domain services.
- Implement GitHub OAuth via Better Auth with separate staging and production OAuth Apps.
- Deploy the Worker and same-origin static asset arrangement; configure Hyperdrive and Neon PostgreSQL.
- Add preferences, progress, bookmarks, notes, workspace/recent items and evidence metadata.
- Add one-time guest import with stateless preview, conflict resolution and idempotent transactional commit.
- Add account export, deletion with recent re-authentication and session invalidation.
- Test the `@neondatabase/serverless` fallback and portable adapter.

Acceptance: signed-in ownership is tested, account writes are confirmed by the API, import is idempotent and guest data is retained until the learner confirms the result.

## Phase 3 — Knowledge Explorer and Interactive Playground

- Expand curriculum navigation and metadata across the ten domains.
- Add concept pages, prerequisite/related-topic navigation and content release manifests.
- Add interactive mechanism visualizations.
- Connect concepts to labs, challenges and real-world system case studies.
- Add static search indexes and merge with private learner search where signed in.

## Phase 4 — Engineering Labs

- Add lab execution adapters based on learning objectives.
- Introduce learner-local command-line tools and native dependencies contextually.
- Add advanced container/VM/home-lab experiences where necessary.
- Provide setup verification, cleanup and safe reset instructions.
- Develop deterministic test fixtures, failure injection and measurement contracts.

## Phase 5 — Challenges and Projects

- Add challenge templates and open-ended evaluation.
- Add multi-step projects and project workspaces.
- Support local artifact manifests and learner-owned repositories.
- Introduce versioned engineering rubrics and reproducibility evidence.

## Phase 6 — Portfolio and Learning Navigator

- Build portfolio index from evidence and artifact references.
- Implement the read-only GitHub App integration with selected-repository installation, portfolio metadata and on-demand CI verification.
- Add transparent learning-path suggestions based on content relationships and explicit learner goals; no AI service dependency.
- Add capability evidence summaries using the eight dimensions and four evidence states.
- Support exporting capability/evidence context.

## Deferred future directions

AI-assisted features, community and collaboration, broader specialization coverage, webhook-driven GitHub updates, optional service-worker offline support and any shared remote execution remain deferred until separately justified, security-reviewed and approved. They are not implied by completion of the core platform.

---

# 20. Proof-of-concept and release gates

The architectural direction is approved. The following items are implementation validation gates, not reasons to reopen every settled decision. A failure requires fixing the implementation or selecting a compatible adapter, not silently discarding product requirements.

## 20.1 GitHub OAuth and Worker CPU gate

- Confirm Better Auth GitHub provider configuration and callback behavior in the selected Cloudflare runtime.
- Confirm `user:email` scope behavior and test accounts with private or no public email; verify the reserved `.invalid` fallback is unverified and never treated as a contact address.
- Verify the Better Auth instance is created inside the request handler when it depends on a connection-backed database client; verify no client, pool or Drizzle connection is retained across Worker invocations.
- Verify sign-in, callback, session read and logout under the actual 10 ms Worker CPU budget.
- Measure CPU separately from network wait.
- Test `nodejs_compat` and dependency compatibility.
- Remove unused password, email verification, password reset and password hashing code paths; no email/password sign-in is in scope.
- Verify exact redirect URL configuration and secure cookie attributes.

The 10 ms limit is a reason to profile and keep the auth path lean, not a guarantee that every Better Auth flow will fit without measurement.

## 20.2 Hyperdrive and database gate

- Provision a test Neon PostgreSQL database.
- Configure Hyperdrive entirely through the Cloudflare adapter.
- Verify Drizzle queries, transactions, prepared statements and connection behavior under Worker execution.
- Create the native PostgreSQL client and Better Auth instance inside the request handler; prove that a later Worker invocation gets a fresh client and no stale I/O context is reused.
- Verify Better Auth GitHub callback creates/links the user, provider account and session with the intended transactional guarantees; inject a failure between writes and confirm rollback behavior.
- Confirm the pinned Better Auth Drizzle adapter's `transaction: true` behavior with the request-scoped Hyperdrive driver; do not silently fall back to sequential writes if transactions are unsupported.
- Verify the request-scoped Neon WebSocket Pool fallback for interactive transactions; test Neon HTTP mode only for the operations it supports, and do not assume HTTP and WebSocket transaction semantics are identical.
- Verify idle database wake-up and connection pooling behavior.
- Confirm secrets and credentials never enter the Vite build.
- Run repository integration suite against the Hyperdrive path.
- Run the same contract suite against `@neondatabase/serverless` as the zero-additional-Hyperdrive-setup fallback, using an explicit connection string.
- Compare functionality and operational limits; document unsupported driver features if any.

## 20.3 Same-origin deployment gate

- Deploy Vite static assets and Hono routes to one Worker origin.
- Verify SPA navigation, `/api/v1/*` and `/api/auth/*` routing.
- Run full GitHub OAuth redirect/callback in desktop and mobile browsers.
- Verify session cookies and CSRF protections.
- Deploy a separate Pages static site and verify guest mode.
- If Pages is integrated with same-origin API routing, repeat the entire authentication and cookie test suite; do not infer that it works from a successful static deploy.
- Test a GitHub Pages build with a repository path and no backend; confirm guest learning and static routes work.

## 20.4 Worker performance gate

- Measure cold and warm requests for `GET /me`, progress writes, evidence writes and import preview/commit.
- Profile request validation, auth/session parsing, JSON serialization and database driver initialization.
- Record CPU time, memory, subrequest count, connection count and p50/p95 latency for representative calls.
- Ensure expensive activity calculations run in browser Workers or locally instead of request CPU.
- Set conservative rate/body limits and observe behavior under concurrency.

## 20.5 Guest import integrity gate

- Implement an explicit preview and selection screen.
- Test stable IDs, idempotency keys, duplicate records, conflict mapping and partial failure.
- Ensure imported records are associated with the signed-in account and validated server-side.
- Ensure retries return the same import outcome rather than duplicating records.
- Keep source guest database intact until the learner confirms success.
- Test export of the resulting account data.

## 20.6 CodeMirror responsive gate

- Test keyboard, touch, copy/paste, selection and virtual keyboard behavior on mobile and tablet.
- Verify language extensions are lazy-loaded and don't inflate the initial application bundle.
- Test large source files and read-only code examples.
- Check screen-reader labeling, focus order and reduced-motion behavior.
- Confirm no feature silently expects Monaco APIs.

## 20.7 SQLite WASM gate

- Verify the current `@sqlite.org/sqlite-wasm` package's supported browser and Worker API.
- Use the current supported API; do not use deprecated Worker1/Promiser1 interfaces.
- Confirm database initialization, deterministic fixture loading, schema, SQL execution and query-plan capture.
- Start with in-memory database mode; use OPFS only if persistent file semantics are truly required.
- If OPFS is introduced, verify COOP/COEP and cross-origin isolation on each hosting target.
- Confirm worker termination/reset cannot corrupt learner progress or account data.

## 20.8 Provider portability gate

- Run Hono app under Cloudflare adapter and Node adapter.
- Run content build and guest app on a local static server.
- Run a GitHub Pages path-based build.
- Test PostgreSQL repositories with local PostgreSQL and Neon.
- Verify that changing database hosting does not require rewriting domain services.
- Verify that Cloudflare-specific imports are confined to the Cloudflare adapter.

---

# 21. Architecture risks and mitigations

| Risk | Why it matters | Mitigation / trigger for review |
|---|---|---|
| Free-tier terms change | Could make a hosted service unavailable or chargeable. | Keep host adapter portable, preserve static/guest mode, export data, periodically review provider terms. |
| Worker CPU budget too tight for auth middleware | Synchronous auth or serialization can exceed 10 ms. | Profile real requests early, minimize middleware, keep payloads bounded, test Node fallback; do not add password hashing. |
| Neon scale-to-zero adds latency | First signed-in request after inactivity can feel slow. | Show bounded loading, use pooling, avoid unnecessary DB reads, keep local guest experience functional. |
| Database egress or storage quota reached | Account service may pause or become unavailable. | Store metadata only, paginate, monitor use and preserve learner export. |
| Same-origin auth misconfigured | OAuth cookie may fail across different hosting origins. | Default integrated Worker+Static Assets, explicit origin/cookie testing and no wildcard CORS. |
| Guest import conflict complexity | A careless import can overwrite learner work. | One-time preview, explicit conflict handling, idempotency, preserve original guest copy until confirmation. |
| IndexedDB is cleared by browser or user | Guest data may be lost. | Frequent export reminders for meaningful milestones, downloadable backup and clear storage warnings. |
| Browser-only test tampering | Browser result is not a secure proof of skill. | Label provenance and combine with local tests, optional CI and reasoning evidence. |
| Performance measurements vary by device | Learners may compare incomparable timings. | Use structural signals, repeated trials and visible environment metadata. |
| SQLite WASM or browser API changes | First lab implementation may break. | Pin versions, isolate adapter and test supported API. |
| Advanced labs need heavy resources | Some learner devices may not run every workload. | Honest requirements, learner-managed environments, smaller pedagogically sound examples and prepared traces where appropriate. |
| CI allowance exhausted | Tests may stop running on hosted runners. | Local commands remain required; CI optional. |
| Repository integration scope grows | OAuth or GitHub App permissions can become excessive. | Separate identity from repository access; least privilege; defer automation until justified. |
| Dependency ecosystem changes | A package may become unmaintained, change license or break compatibility. | Dependency inventory, pinning, license review, upgrade cadence and replaceable adapters. |
| Scope expands too quickly | Full product ambition can overwhelm initial delivery. | Preserve long-term curriculum model while shipping by validated vertical slices and phased capabilities. |

Review this risk table at architecture changes and major releases. Add a risk whenever a new external system, execution type or personal-data category is introduced.

---

# 22. Operational readiness and critical procedures

Expand detailed incident runbooks into `docs/operations/` when the relevant deployment exists; do not maintain duplicate long runbooks in this architecture document. Before signed-in account data relies on PostgreSQL, a tested backup/restore procedure is mandatory. Before public account launch, the security incident response procedure must be operational.

## 22.1 Authentication / OAuth failure

1. Confirm the expected host, deployment commit, exact GitHub OAuth callback URL and same-origin redirect configuration.
2. Verify server-only secrets (`GITHUB_CLIENT_SECRET`, `BETTER_AUTH_SECRET`) and bindings are present without logging tokens, codes or cookies.
3. Verify `user:email` scope and `.invalid` fallback behavior for accounts with private emails.
4. Keep guest mode and public curriculum accessible while authentication is unavailable.

## 22.2 Database outage or failed migration

1. Check `/api/v1/health`, Neon project/quota status and the Hyperdrive binding without exposing `DATABASE_URL`.
2. If a migration fails, halt production promotion immediately, inspect partial state, never blindly rerun non-idempotent SQL, and apply a forward repair or tested backup restore.
3. If the Hyperdrive binding is faulty, deploy the tested adapter configuration rather than patching feature modules.
4. Preserve guest learning, communicate clearly that signed-in writes are unavailable, and verify account data before asking learners to retry pending writes.

## 22.3 Security incident and credential rotation

1. Identify affected deployment, route, data class and time window.
2. Revoke or rotate exposed secrets/tokens through provider controls and invalidate affected sessions.
3. Disable or rate-limit the affected feature without disrupting independent guest learning unnecessarily.
4. Preserve redacted logs, assess notification obligations, patch, test, deploy and record root-cause prevention changes.

---

# 23. Governance, versioning and change control

## 23.1 Decision statuses

Use these statuses for technical decisions:

- **Approved** — selected direction; implementation must follow it unless a new decision supersedes it.
- **Approved with validation gate** — direction is selected, but implementation must pass an explicit proof-of-concept or security gate.
- **Recommended** — preferred option for a future decision; not yet locked.
- **Deferred** — intentionally excluded from current implementation.
- **Rejected** — considered and not selected.

Do not describe a recommended tool as a mandatory dependency. Do not silently promote deferred features into the baseline.

## 23.2 How to change an approved decision

A material change should record:

- Decision ID and date.
- What changes and why.
- Product requirements affected.
- Cost implications (including whether a paid dependency would be introduced).
- Security/privacy impact.
- Migration and portability impact.
- Alternatives considered.
- Validation evidence.
- Approval and superseded ADR, if any.

A change that violates the ₹0 mandatory-spend rule or makes paid external compute necessary for a core learning path is not a routine technical optimization; it requires explicit reconsideration of the product's governing constraint and cannot be slipped into implementation.

## 23.3 Versioning policy

- Use semantic versioning for public API contracts and reusable artifact formats where compatible with their lifecycle.
- Version learning content and experience definitions independently from software releases.
- Version lab datasets, test harnesses and execution adapters.
- Store the exact relevant version on evidence records.
- Use database migrations for relational schema evolution.
- Pin the package manager and commit the lockfile.
- Keep a reviewed compatibility date for the Cloudflare Worker runtime.
- Record a release manifest containing source commit, app version, content release, DB schema version, test suite version, build timestamp and deployment target.

## 23.4 Security and dependency review

Any new dependency must have a documented purpose, owner/module, license, bundle or runtime cost, maintenance status and replacement strategy. Any new external service must have a documented zero-cost/portable alternative for core paths, data-flow description and threat-model update.

---

# 24. Glossary

| Term | Meaning in Foundry |
|---|---|
| Activity | A versioned learning experience such as a lab, challenge, visualization or project task. |
| Artifact | A learner-owned file, codebase, report, trace, diagram, dataset or other work product. |
| Capability observation | A statement about a capability dimension supported by one or more evidence records in a defined context. |
| Content release | A versioned set of curriculum, explanations, media and activity definitions. |
| Execution adapter | An implementation that runs a lab in a defined environment such as browser, WASM, local machine or learner-managed VM. |
| Evidence provenance | The method by which an evidence item was produced or reviewed. |
| Guest mode | Foundry use without an account, with learner state stored in the browser and exportable. |
| Hyperdrive adapter | Cloudflare-specific database connection code that is isolated from application/domain logic. |
| Learner-managed environment | A local machine, container, VM or home lab controlled by the learner, not hosted as mandatory Foundry infrastructure. |
| One-time guest import | A learner-initiated operation that transfers selected local guest records into a signed-in account, with preview, idempotency and explicit confirmation. |
| Prepared trace | A pre-recorded or generated sequence of events used to teach analysis when live execution is unsuitable; it must be labelled as such. |
| Simulation | An intentionally simplified model of a mechanism, with documented assumptions and fidelity limits. |
| Signed-in mode | Foundry use with GitHub OAuth identity and account-associated server records. |
| Worker Static Assets | Cloudflare's mechanism for serving static frontend assets alongside Worker request handling. |

---

# 25. Official references and implementation documentation

Provider limits and third-party APIs change. These links are the starting points for implementation verification; check the live documentation at implementation and before deployment. The architecture choices above are Foundry decisions informed by these sources, not guarantees made by the providers.

## Cloudflare runtime, static assets and Hyperdrive

- [Workers platform limits](https://developers.cloudflare.com/workers/platform/limits/)
- [Cloudflare Workers pricing](https://developers.cloudflare.com/workers/platform/pricing/)
- [Workers Static Assets](https://developers.cloudflare.com/workers/static-assets/)
- [Cloudflare Pages Functions pricing](https://developers.cloudflare.com/pages/functions/pricing/)
- [Cloudflare Pages platform limits](https://developers.cloudflare.com/pages/platform/limits/)
- [Neon integration with Cloudflare Workers / Hyperdrive](https://developers.cloudflare.com/workers/databases/third-party-integrations/neon/)
- [Hyperdrive supported databases and features](https://developers.cloudflare.com/hyperdrive/reference/supported-databases-and-features/)
- [Hyperdrive configuration and connection pooling](https://developers.cloudflare.com/hyperdrive/)
- [Hono on Cloudflare Workers](https://developers.cloudflare.com/workers/framework-guides/web-apps/more-web-frameworks/hono/)

## Authentication and database

- [Better Auth GitHub social provider](https://www.better-auth.com/docs/authentication/github)
- [Better Auth Cloudflare guide](https://better-auth.com/docs/guides/cloudflare)
- [Better Auth OAuth providers without an email](https://better-auth.com/docs/concepts/oauth#handling-providers-without-email)
- [Hono example: Better Auth on Cloudflare Workers](https://www.honojs.com/examples/better-auth-on-cloudflare)
- [Cloudflare Hyperdrive connection lifecycle](https://developers.cloudflare.com/hyperdrive/concepts/connection-lifecycle/)
- [Drizzle ORM Neon connection methods](https://orm.drizzle.team/docs/connect-neon)
- [Better Auth Drizzle adapter](https://better-auth.com/docs/adapters/drizzle)
- [Neon plans](https://neon.com/docs/introduction/plans)
- [Neon serverless driver](https://neon.com/docs/serverless/serverless-driver)
- [Drizzle ORM documentation](https://orm.drizzle.team/docs/overview)
- [PostgreSQL documentation](https://www.postgresql.org/docs/)

## Frontend and static hosting

- [Vite static deployment guide](https://vite.dev/guide/static-deploy)
- [GitHub Pages limits](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits)
- [GitHub Actions billing and usage](https://docs.github.com/en/actions/concepts/billing-and-usage)
- [React documentation](https://react.dev/)
- [React Router documentation](https://reactrouter.com/)
- [CodeMirror documentation](https://codemirror.net/docs/)

## Browser execution and learning tools

- [SQLite WASM project](https://github.com/sqlite/sqlite-wasm)
- [SQLite WASM npm package documentation](https://sqlite.org/wasm/doc/trunk/npm.md)
- [Pyodide documentation](https://pyodide.org/en/stable/)
- [Pyodide Web Worker usage](https://pyodide.org/en/stable/usage/webworker.html)
- [Dexie documentation](https://dexie.org/docs/)
- [Playwright documentation](https://playwright.dev/docs/intro)
- [Vitest documentation](https://vitest.dev/guide/)
- [TanStack Query documentation](https://tanstack.com/query/latest/docs/framework/react/overview)
- [Zustand documentation](https://zustand.docs.pmnd.rs/getting-started/introduction)
- [XState documentation](https://stately.ai/docs/xstate)

## Foundry canonical product documents

- `docs/01_PRODUCT_VISION_AND_REQUIREMENTS.md` — authoritative product vision, ten-domain curriculum, learning philosophy, product requirements and zero-cost constraints.
- `docs/02_COMPLETE_PRODUCT_BLUEPRINT.md` — detailed product behavior, learner experience, first vertical slice, content/experience requirements and phased delivery.
- `docs/03_TECHNICAL_ARCHITECTURE_AND_DESIGN.md` — approved technical architecture and implementation contracts.

These are the only three canonical documents. This technical document is subordinate to the product requirements in Documents 1 and 2. If a technical implementation conflicts with product learning integrity, accessibility, learner ownership or zero-cost core-access constraints, the implementation must be changed or the conflict explicitly returned for a product decision.

---

# Appendix A — Architecture decision register (consolidated)

This appendix is a compact index of approved and deferred decisions. Detailed rationale and implementation notes appear in the relevant sections and the ADRs near the beginning of this document.

| Area | Approved direction | Status / boundary |
|---|---|---|
| Product architecture | Modular monolith with clear domain boundaries | Approved; no premature microservices. |
| Frontend | React, TypeScript, Vite | Approved. |
| Routing | React Router | Approved. |
| UI styling | Tailwind CSS plus design tokens/CSS variables | Approved. |
| UI primitives | Radix UI primitives where useful | Approved toolbox. |
| Server state | TanStack Query | Approved. |
| Shared client state | Zustand | Approved, used selectively. |
| Complex lab state | XState v5 | Approved where state-machine value exists. |
| Local persistence | Dexie over IndexedDB | Approved for guest work and local workspace data. |
| Signed-in persistence | Hono API and PostgreSQL | Approved; browser never connects directly to database. |
| Guest and account relationship | Explicit one-time guest import | Approved; no permanent event-sourced sync. |
| Backend framework | Hono | Approved; host-agnostic core. |
| Backend runtime | Cloudflare Workers | Preferred hosted runtime under current free tier, with portable adapter. |
| Database | Neon PostgreSQL | Preferred managed option, subject to free-tier change and portability. |
| ORM/migrations | Drizzle ORM | Approved. |
| DB connection | Cloudflare Hyperdrive inside `adapters/cloudflare/` | Approved primary Cloudflare path. |
| DB fallback | `@neondatabase/serverless` | Approved portable/fallback driver; still requires explicit DB configuration. |
| Authentication | Better Auth with GitHub OAuth only | Approved. No email/password, password hashing, password reset or email verification flows. |
| GitHub repo access | Separate read-only GitHub App with selected-repository installation and on-demand CI verification | Approved target architecture; implementation in Phase 6; OAuth identity never implies repository access. |
| Frontend hosting | Cloudflare Workers Static Assets preferred integrated target; Cloudflare Pages static option | Approved. |
| Portable frontend hosting | GitHub Pages and local Vite build | Approved; guest/static route only unless separately configured API. |
| Editor | CodeMirror 6 | Approved. Monaco excluded from baseline. |
| Offline caching | No mandatory service worker | Approved; browser cache headers and IndexedDB are baseline. |
| Diagrams | Mermaid, React Flow, D3 as appropriate | Approved toolbox, selective use. |
| Browser Python | Pyodide in Worker where useful | Approved selective tool; lazy-load. |
| Browser SQL lab | SQLite WASM in dedicated Worker | Approved for first vertical slice after package/API validation. |
| Execution | Browser, WASM, learner-local, learner-managed, optional institution/external | Approved architecture classes. No mandatory hosted execution service. |
| CI | GitHub Actions optional | Local tests are the required source of reproducibility. |
| AI tutor/grading/recommendations | Not in initial product | Deferred. Core learning cannot depend on paid AI. |
| Community/collaboration | Not in initial product | Deferred. |
| PWA service worker | Not mandatory | Deferred until demonstrated need. |
| Shared remote compute | Not baseline | Deferred; would need separate cost/security decision and cannot become core dependency. |

# Appendix B — First vertical slice technical acceptance contract

**Activity:** `why-is-this-api-slow`  
**Purpose:** Show how a database access path can affect an API response and how an engineer investigates the cause through actual SQL, query plans, controlled changes and evidence.

## B.1 Execution contract

- Runs in the learner's browser using SQLite WebAssembly.
- Runs database work in a dedicated Web Worker so SQL and experiment loops do not block the main UI thread.
- Starts with an in-memory database and a deterministic, versioned dataset.
- Does not require account login, external database hosting, network API, Cloudflare database or paid service.
- Uses the current supported SQLite WASM API; deprecated Worker1/Promiser1 interfaces must not be used.
- OPFS persistence is not part of the first implementation unless a demonstrated need justifies cross-origin isolation and a host-compatible header policy.

## B.2 Required learner-visible experiment

1. Observe a simple API symptom and identify the data retrieval step.
2. Inspect a small relational schema and deterministic fixture data.
3. Execute a representative filter query without a supporting index.
4. Inspect the actual query plan and explain the access path.
5. Add a suitable index.
6. Execute the same query and inspect the changed query plan.
7. Compare repeated measurements while showing variance and device/browser context.
8. Observe the write/storage maintenance trade-off of maintaining an index.
9. Make a justified recommendation supported by structural and measured evidence.
10. Export the learner's result summary and explanation.

## B.3 Correctness invariants

- Query results must remain logically correct before and after the index is added.
- The selected query plan should provide meaningful structural evidence that the index is used where intended; tests must tolerate SQLite planner changes by validating relevant plan properties rather than exact unversioned text fragments.
- Performance values are measured in the current execution environment. Do not display a hard-coded speedup as if measured.
- The experiment should disclose limitations of a small local SQLite dataset compared with a production API/database/network.
- Index maintenance and storage costs must be explained; “add an index” is not the universal solution.
- Reset restores a known baseline deterministically.
- A failed or unsupported browser environment must not produce fabricated success.

## B.4 Completion evidence

A completed result should capture:

- Activity and activity version.
- Dataset/schema version.
- SQL query or a normalized query identifier.
- Baseline and indexed query plan summaries.
- Trial count and measurement summaries, with units.
- Index configuration and relevant table row count.
- Environment/runtime version where available.
- Learner's conclusion and trade-off explanation.
- Provenance label `browser_checked` or `self_reflection` as appropriate.

No global capability rating should be inferred from this one lab. It contributes contextual evidence to the capability dimensions declared by its rubric.

## B.5 First-slice acceptance checklist

- [ ] Guest learner can start without an account.
- [ ] No external paid or account-based service is required.
- [ ] SQLite runs in a dedicated Worker.
- [ ] Real SQL is executed against deterministic data.
- [ ] Query-plan evidence is accessible to the learner.
- [ ] Measurements are repeated and clearly contextualized.
- [ ] Index trade-offs are explicit.
- [ ] The UI supports keyboard and mobile access with suitable responsive layout.
- [ ] Loading, error, reset and cancellation states are implemented.
- [ ] Evidence export is documented and versioned.
- [ ] Browser-side checks are not described as tamper-proof certification.
- [ ] Test harness validates correctness and structural behavior without fixed millisecond thresholds.

---

# Appendix C — Suggested repository module ownership

This appendix clarifies code ownership so that a modular monolith remains understandable as the platform grows.

| Module | Owns | Must not own |
|---|---|---|
| `curriculum` | Domain/topic/concept schemas, relationships, prerequisites and content registry | Account session or browser execution globals. |
| `content` | Content loading, validation, version selection and source attribution | Learner private state or database credentials. |
| `experiences` | Activity manifests, step orchestration and common activity contracts | A generic arbitrary-code execution service. |
| `labs` | Lab-specific logic and test harness contracts | Account-level identity. |
| `execution` | Adapter contracts, worker lifecycle, environment detection and result normalization | Hono routes or direct database access. |
| `assessment` | Rubrics, evidence structures, provenance and capability observations | Unqualified global learner scores. |
| `progress` | Progress state transitions and persistence interface | Direct Cloudflare bindings. |
| `workspace` | Notes, saved items and local workspace records | Arbitrary source-code upload as default behavior. |
| `portfolio` | Artifact references, learner-owned repo metadata and exported portfolio index | Broad GitHub repository access by default. |
| `identity` | User/session boundary and authorization context | Password authentication or repository token management. |
| `api` | Hono transport, validation, middleware and route composition | Curriculum feature logic embedded in HTTP handlers. |
| `repositories` | PostgreSQL persistence implementations and contracts | Browser imports. |
| `adapters/cloudflare` | Worker entry point, Hyperdrive, environment binding and Cloudflare-specific response/config behavior | Domain rules. |
| `adapters/node` | Portable Node entry, DB driver setup and local/test host configuration | Cloudflare global objects. |

Keep import direction one-way: presentation depends on feature/domain contracts; application services depend on interfaces; host adapters implement interfaces. Avoid circular feature dependencies. If two modules need shared behavior, extract a small explicit contract rather than importing each other's internal files.

---

# Final technical position

Foundry is a modular, learner-owned engineering learning platform. The frontend is a React/TypeScript/Vite application. Its guest mode uses IndexedDB through Dexie and can run core experiences without an account. Its signed-in mode uses GitHub OAuth only, a Hono API and PostgreSQL. Guest data moves to an account only through an explicit one-time import with preview, conflict handling, idempotency and learner confirmation.

The hosted API is designed for Cloudflare Workers, with Hono kept host-agnostic and Cloudflare-specific Hyperdrive code isolated in `adapters/cloudflare/`. `@neondatabase/serverless` is the documented zero-additional-Hyperdrive-setup fallback and still requires explicit connection configuration. Neon PostgreSQL is the preferred database option, but database and hosting choices remain replaceable.

The Vite frontend can be served through Cloudflare Workers Static Assets for the preferred same-origin full-stack deployment, hosted statically on Cloudflare Pages, or built locally and published through GitHub Pages as a guest/static fallback. Authentication is only enabled where the API and frontend have a deliberately configured, tested origin/cookie arrangement.

The editor is CodeMirror 6. There is no mandatory service worker, no Monaco dependency, no password-based authentication, no AI API, no paid hosted execution and no required CI tier. Browser, WASM, learner-local, learner-managed container/VM and optional institution environments are selected according to the actual learning objective. The first “Why Is This API Slow?” experience remains browser-local, deterministic and account-independent.

This architecture preserves the ten-domain educational ambition while shipping in validated phases. Its controlling rule is unchanged: **Foundry owns the pedagogy and orchestration; learners own their work and execution environments; core learning remains independently usable without mandatory paid services.**
