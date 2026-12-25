# Complete Product Blueprint

**Project:** Foundry  
**Tagline:** Learn the science. Practice the engineering.  
**Status:** Canonical product experience and capability blueprint  
**Purpose:** Translate the agreed Foundry vision into a coherent product model: application structure, learner journeys, experience types, interaction requirements, shared capabilities, quality requirements and phased delivery.

## 1. How this document relates to the Product Vision & Requirements

`01_PRODUCT_VISION_AND_REQUIREMENTS.md` is authoritative for why Foundry exists, whom it serves, the learning philosophy, curriculum scope and product requirements.

This document defines how that product should work and what the learner should experience.

The two documents are the canonical product definition. Detailed technology selection, deployment topology, HLD, LLD, threat models and implementation-specific decisions are documented in `03_TECHNICAL_ARCHITECTURE_AND_DESIGN.md`.

### Decision precedence

- The final scope decisions in the Product Vision & Requirements document govern product scope.
- This blueprint governs the intended product experience and capability behavior.
- Implementation details may evolve as technical decisions are tested.
- Future features must not silently become initial-release requirements.

### Authoritative zero-cost and execution principles

Foundry is intended to be a free-to-access, open-source engineering education platform. Core learning, practical completion, project work and evidence must not require paid subscriptions, paid APIs, paid hosted IDEs, paid cloud VMs, paid GPUs or other mandatory paid third-party services.

**Learner-owned execution, Foundry-owned pedagogy and orchestration** is the guiding model. Foundry provides the curriculum, explanations, interactive experiences, lab/project definitions, setup guidance, assessment criteria and continuity. Learners use the browser, their own machines, open-source tools, locally managed containers/VMs/home labs, or optional free/institutional environments as appropriate.

Zero cost must not reduce educational ambition. Use real tools and environments when the learning objective needs them, even when that means learners must install and configure software or create a local VM. A simulation is not an automatic substitute for a real engineering experience. Choose the execution method according to the learning objective and clearly disclose fidelity and limitations.

No named external free tier is guaranteed. Optional external services may improve convenience, but core paths must retain independent, portable alternatives. Specific hosting, persistence, sync, sandbox and technology choices are documented in `03_TECHNICAL_ARCHITECTURE_AND_DESIGN.md`.

## 2. Product model at a glance

Foundry is one connected engineering learning environment, not a set of disconnected applications.

It connects three dimensions:

1. **Knowledge:** concepts, principles, mechanisms, relationships and foundations.
2. **Engineering practice:** exploration, experiments, investigations, challenges, projects and real-world system studies.
3. **Capability:** evidence that a learner can understand, design, build, investigate, reason about trade-offs and continue learning.

The same concept may be discovered from a curriculum topic, a lab, a challenge, a project or a real-world system. The learner should be able to move between these contexts without losing their place.

### First-class entry points

- **Knowledge-led:** “I want to understand databases.”
- **Problem-led:** “My API is slow. Help me investigate why.”
- **Project-led:** “I want to build a payment processing system.”

These routes converge on the same knowledge model, experience formats, learner workspace and evidence model.

## 3. Application structure and global navigation

The application should feel like one coherent product with a stable global shell.

### Recommended primary navigation

| Destination | Purpose |
|---|---|
| Home | Personal overview, continue learning, active work and relevant next steps |
| Explore | Browse domains, concepts, relationships and learning paths |
| Practice | Access Playground, Labs and Challenges |
| Projects | Discover and work through engineering projects and system case studies |
| Portfolio | Review evidence, completed work and demonstrated capabilities |

The Learning Navigator is a cross-product capability rather than necessarily a separate top-level destination. Search, saved work, notes, help and account preferences should be accessible consistently.

### Global shell requirements

- Persistent, understandable navigation.
- Universal search across relevant knowledge and experiences.
- Clear breadcrumbs or equivalent orientation in deep content.
- A reliable way to return to active work.
- Consistent save/bookmark behavior.
- Responsive layouts for desktop, tablet and mobile.
- Keyboard-accessible navigation and controls.
- Avoid duplicating the same feature in multiple navigation destinations.
- Preserve context when navigating from a problem or project into a concept and back.

### Home experience

Home should answer:
- What was I working on?
- Where can I continue?
- What have I recently explored?
- What useful next step is available?
- What active investigations or projects need attention?

Home should not become a noisy feed or gamified dashboard. Prioritize active work, meaningful progress and learner-controlled recommendations.

## 4. Core product areas

These are conceptual responsibilities within one application. They are not a commitment to six or more separate applications or services.

### 4.1 Knowledge Explorer

**Purpose:** Let learners deliberately explore computer science and engineering knowledge, from foundations to advanced depth.

**Primary learner activities**
- Browse the ten core knowledge domains.
- Search for a concept or topic.
- Explore prerequisites and related concepts.
- Choose a suitable depth.
- Read concise explanations and open optional deeper material.
- Inspect visual explanations or mechanisms where useful.
- Follow connections to experiments, labs, challenges and projects.
- Save concepts and return later.

**Topic experience structure**

A topic page should select the formats that best fit the learning objective. It may include:
1. Purpose and learning outcome.
2. Context or motivating problem.
3. Concise conceptual explanation.
4. Visual explanation, interactive diagram or simulation where useful.
5. Mechanism exploration or implementation example.
6. Prediction or conceptual check.
7. Experiment or application.
8. Common misconceptions and failure modes.
9. Real-world connections.
10. Related concepts and suggested next steps.
11. Optional advanced depth and references.

Not every topic requires every element. A simple concept should not be inflated into an elaborate interactive lesson.

**Knowledge relationships**

The knowledge model should support meaningful relationships such as:
- Prerequisite for.
- Builds on.
- Related to.
- Implemented by.
- Used in.
- Investigated by.
- Demonstrated through.
- Contrasts with.

The graph must remain navigable. Do not expose an enormous unfiltered graph as the default interface. Start with local, relevant relationships and allow progressive exploration.

**Depth model**

Support five flexible depths:
1. Understand.
2. Implement.
3. Investigate.
4. Engineer.
5. Explore and innovate.

These are navigation and content-depth aids, not mandatory gates. Learners may skip familiar foundations; the platform may surface prerequisites and recommend refreshers without blocking progress.

### 4.2 Interactive Playground

**Purpose:** Make internal mechanisms of computing explorable through direct interaction.

**Suitable subject areas**
- Algorithms and data structures.
- Programming execution and memory.
- CPU and computer architecture.
- Operating systems.
- Networking.
- Databases.
- Concurrency.
- Distributed systems.
- AI/ML mechanisms.

**Common interaction capabilities**
- Play, pause, step, reset and replay where appropriate.
- Change inputs and parameters.
- Predict outcomes before execution.
- Inspect internal state.
- Compare alternative mechanisms.
- View relevant code or pseudocode.
- Change speed or level of detail where useful.
- Explain what is simplified or abstracted.

**Fidelity contract**

Each playground must state whether it is:
- A conceptual animation.
- A controlled simulation.
- A real local execution.
- A measurement of a real system.

Do not imply that a simulation is a production system or that illustrative timings are real measurements. The visualization must teach the mechanism, not merely look impressive.

### 4.3 Engineering Labs

**Purpose:** Give learners a controlled environment to investigate engineering problems, form hypotheses, run experiments, inspect evidence and justify improvements.

**Typical lab journey**
1. Understand the scenario and success criteria.
2. Inspect the system and available evidence.
3. Identify what is known and unknown.
4. Form a hypothesis.
5. Predict an outcome.
6. Change one or more controlled conditions.
7. Run the experiment.
8. Inspect measurements and system behavior.
9. Compare outcomes.
10. Improve or redesign.
11. Explain trade-offs and limitations.
12. Save the investigation and evidence.

**Lab families**
- Database performance and query behavior.
- CPU, memory and operating system behavior.
- Network behavior and performance.
- Concurrency and synchronization.
- Distributed systems and failure handling.
- Reliability and fault tolerance.
- Security investigation.
- Production monitoring and diagnosis.
- AI/ML system behavior and performance.

**Execution and environment approaches**

A lab must declare how its practical work is performed and what that approach can demonstrate. These are experience classes, not commitments to particular technologies or separate platform services.

| Approach | Meaning | Typical use |
|---|---|---|
| Browser-based conceptual or controlled simulation | A bounded model with explicit assumptions and simplified behavior | Mechanism exploration, prediction and safe failure experiments |
| Browser-local real execution | Real computation in the learner's browser, within browser security and resource limits | Suitable SQL/database work, small programs and bounded experiments |
| Learner-local execution | Real tools and programs run on the learner's own operating system | Compilers, interpreters, debuggers, databases, local services, Git and system tools |
| Learner-managed isolated environment | A container, VM, virtual network, multiple local processes or home lab configured and operated by the learner | System-level, multi-process, networking, security, distributed-systems and infrastructure labs where stronger separation or realistic tooling is educationally justified |
| Optional external or institution-provided environment | A free, community, institutional or learner-selected service/environment | Convenience or workloads a learner chooses to run elsewhere; never the sole route through a core experience |
| Prepared trace or reference experiment | Reproducible data, logs, traces, benchmark records or a prepared scenario, explicitly labelled as such | Understanding resource-intensive or difficult-to-reproduce behavior when live execution is impractical |

The default is not “simulate everything” or “install everything.” Choose the least burdensome approach that still teaches the intended concept with adequate fidelity. Escalate to real local tools, multiple processes, containers or learner-managed VMs when the learning objective requires them. Do not require learners to install tools before they are needed.

A Foundry-operated paid remote execution service is not a required product capability and must not be introduced as the only way to complete core labs. If a future activity genuinely benefits from remote execution, first evaluate learner-managed and institution-provided alternatives, free optional services, smaller reproducible workloads and other ways to preserve the objective. Any fidelity or access limitation must be explicit.

**Environment setup is part of the pedagogy.** For each activity requiring a local environment, provide the appropriate level of guidance:
- **Guided setup:** beginner-friendly purpose, prerequisites, installation/configuration steps, expected result, verification and common troubleshooting.
- **Quick setup:** concise steps and commands for learners already familiar with the tools.
- **Verify existing environment:** required versions/configuration checks so experienced learners can proceed without repeating installation instructions.
- **Advanced/custom setup:** documented alternatives and configuration details for learners with non-default environments or deeper experience.

These are optional levels of assistance, not different learning outcomes. A learner may skip setup explanations without skipping the underlying concept or engineering work. Introduce setup contextually at the point of need, and remember a learner's preferred guidance level where appropriate without making it a mandatory onboarding questionnaire.

**Lab safety and isolation requirements**

Safety requirements depend on where execution occurs. A learner running a project on their own machine is not the same threat boundary as untrusted code running on a shared Foundry server, but local execution still needs responsible guidance.

For browser-local execution:
- Respect browser security boundaries and avoid exposing platform state or secrets.
- Bound computation and memory where possible; provide responsive cancellation/reset behavior.
- Validate imported files and inputs, and clearly explain what the browser experiment can access.

For learner-local execution and learner-managed containers/VMs:
- Explain the privileges, filesystem access, network access and resource use required by the activity.
- Recommend least privilege and avoid unnecessary administrator/root execution.
- Use disposable project directories, environments, snapshots or VMs where appropriate.
- Restrict experiments to local or explicitly authorized targets; do not direct learners to test systems they do not own or have permission to assess.
- Explain cleanup, reset, resource limits and recovery steps.
- Make clear that containers are not equivalent to strong VM or host isolation in every threat model.

For any optional shared/remote execution:
- Never execute arbitrary untrusted code inside the main application process or an unrestricted application server.
- Use isolation appropriate to the threat model.
- Enforce CPU, memory, storage, process and wall-clock limits.
- Restrict network access by default; explicitly allow only what a lab requires.
- Prevent access to platform secrets, internal services, host resources and other learners' data.
- Use disposable environments, validate inputs, constrain file operations and separate experiment state from shared platform state.
- Provide reset, termination, timeout and cleanup behavior.
- Apply quotas, abuse detection and operational monitoring.
- Do not expose production credentials or sensitive infrastructure to lab environments.

Optional shared/remote execution is not a prerequisite for core learning. Detailed sandbox technology and threat models are defined in `03_TECHNICAL_ARCHITECTURE_AND_DESIGN.md`.

**Experiment integrity**

- Distinguish measured results from illustrative values.
- Explain environmental variability.
- Record relevant configuration and experiment parameters.
- Make experiments repeatable where practical.
- Do not claim causation from insufficient evidence.
- Explain model limitations and omitted variables.

### 4.4 Engineering Challenges

**Purpose:** Develop engineering reasoning and practice across a range of task types. This is not a conventional question bank.

**Challenge types**
- Conceptual explanation.
- Implementation.
- Debugging.
- Investigation.
- Design and architecture.
- Optimization.
- Trade-off analysis.
- Open-ended engineering work.

**Challenge behavior**
- State the problem, constraints and success criteria clearly.
- Provide enough context for the intended learner level.
- Make evaluation criteria transparent where possible.
- Use automated checks for objectively testable outcomes.
- Use rubrics, evidence and explanation for open-ended work.
- Provide graduated support rather than immediately revealing solutions.
- Encourage reasoning and explanation, not only a final answer.
- Allow learners to revisit and improve their work.

**Graduated assistance**
1. Clarify the task and success criteria.
2. Surface a relevant concept or prerequisite.
3. Offer a small hint.
4. Suggest an inspection or diagnostic action.
5. Offer a stronger hint or partial worked example.
6. Provide a full explanation after meaningful effort or when the learner requests it.

No mandatory diagnostic questionnaire or forced progression is required.

### 4.5 Engineering Projects and Real-World Systems

**Purpose:** Help learners connect multiple concepts and practices by understanding and building systems.

Projects should range from small concept-focused implementations to multi-stage system projects.

**Project scale**
- Small implementation projects.
- Guided component projects.
- Multi-stage engineering projects.
- Open-ended system projects.

**Project lifecycle**
1. Problem and context.
2. Users, requirements and constraints.
3. Relevant knowledge and prerequisites.
4. System decomposition.
5. Architecture exploration.
6. Implementation milestones.
7. Testing and debugging.
8. Performance, security and reliability investigation.
9. Design decisions and trade-offs.
10. Documentation and reflection.
11. Evidence and portfolio capture.

**Real-world system experience catalogue**

Representative system families include:

| System | Engineering topics learners may investigate |
|---|---|
| Payment processing | Authorization, idempotency, webhooks, retries, ledgers, reconciliation, failure handling and fraud controls |
| Search engine | Crawling, indexing, inverted indexes, ranking, query execution, distributed storage and performance |
| E-commerce | Catalogues, inventory, carts, orders, checkout, concurrency and fulfillment |
| Video streaming | Encoding, adaptive bitrate, content delivery, caching and playback |
| Ride-hailing | Geospatial indexing, location updates, matching, dispatch and real-time communication |
| Social platforms | Feed generation, fan-out, ranking, caching, messaging and notifications |
| Messaging systems | Delivery semantics, ordering, queues, persistence, retries and scaling |
| Recommendation systems | Data pipelines, candidate generation, ranking, evaluation and serving |
| Banking and account systems | Ledgers, transaction integrity, consistency, auditability and security |
| Cloud and production systems | Deployment, load balancing, observability, autoscaling, resilience and incident response |
| AI inference services | Model serving, batching, latency, throughput, resource utilization and monitoring |
| Data platforms | Ingestion, transformation, storage, orchestration, quality and governance |

A real-world system experience should let learners:
- Understand the problem the system solves.
- Discover requirements and constraints.
- Explore components and responsibilities.
- Follow a request, event or transaction through the system.
- Learn the underlying mechanisms.
- Inspect architecture choices and alternatives.
- Investigate failure and load scenarios.
- Build simplified but meaningful components.
- Evaluate performance, security and reliability.
- Explain trade-offs and limitations.

**Accuracy rule:** Distinguish documented facts, common industry patterns and Foundry-created reference designs. Do not claim to reproduce proprietary company internals without credible public evidence.

### 4.6 Engineering Portfolio

**Purpose:** Preserve meaningful evidence of engineering development rather than reward activity volume.

**Evidence types**
- Implementations and code artifacts.
- Investigations and diagnostic reasoning.
- Experiment configurations and results.
- Design documents and architecture decisions.
- Technical explanations.
- Projects and improvements.
- Debugging records.
- Reflections and revisions.

**Capability dimensions**
1. Problem understanding.
2. Fundamental understanding.
3. Design and abstraction.
4. Construction.
5. Investigation and empirical reasoning.
6. Systems thinking.
7. Engineering judgment.
8. Continuous learning and adaptation.

**Progress rules**
- Show the evidence behind progress.
- Distinguish emerging, demonstrated and well-supported capability.
- State uncertainty and evidence limitations.
- Do not infer broad mastery from a single quiz or completed lesson.
- Allow evidence to be revisited and supplemented.
- Do not use points or streaks as the primary motivation.

### 4.7 Learning Navigator

**Purpose:** Help learners find meaningful next steps across knowledge, problems, projects and specializations.

It should:
- Support knowledge-led, problem-led and project-led discovery.
- Show relevant prerequisites and related concepts.
- Suggest useful experiments, challenges and projects.
- Explain why a next step is relevant.
- Respect learner agency and allow exploration.
- Preserve the context of the original task.
- Support returning from a concept detour to the original investigation.

The Navigator is a shared capability. It need not become a separate application or an AI-powered feature.

### 4.8 Personal Engineering Workspace

**Purpose:** Let learners keep their work and return to it over time.

**Initial workspace capabilities**
- Active investigations.
- Saved concepts and experiences.
- Personal notes.
- Project artifacts and code where supported.
- Experiment configurations.
- Experiment history and results.
- Unresolved questions.
- Bookmarks.
- Recent activity and learning history.
- Portfolio evidence.
- Export of learner-owned work where practical.

The workspace should preserve context sufficiently to resume a multi-step investigation. It should not require community or collaboration features.

### 4.9 Environment Setup and Tooling Guidance

**Purpose:** Make real engineering environments approachable without forcing every learner through the same setup explanation or requiring tools before they are relevant.

Environment setup is a contextual learning capability, not a one-time installation gate. When an experience requires a tool or environment, Foundry should explain:
- What the tool/environment is and what role it plays in the activity.
- Why it is needed for this learning objective.
- Supported operating systems and minimum software/hardware prerequisites.
- What the learner needs to install, configure or already have.
- How to verify that setup succeeded and what a successful result looks like.
- Common failure symptoms, likely causes and recovery steps.
- How to reset or clean up the environment safely.
- Any security, network, storage or resource implications.

**Guidance modes**
1. **Guided setup:** complete beginner-oriented explanations, prerequisites, step-by-step instructions, verification and troubleshooting.
2. **Quick setup:** concise instructions and commands for learners who already understand the tools.
3. **Verify existing environment:** check versions and configuration, then proceed when the environment is suitable.
4. **Advanced/custom setup:** document supported alternatives, manual configuration and relevant environment details.

Learners should be able to switch guidance level. Experienced developers must not be forced through elementary explanations or redundant installation steps. Conversely, skipping setup guidance must not silently skip the learning objective, safety notes or required verification.

**Progressive introduction**
- Introduce tools only when an activity needs them; do not require a complete domain toolchain upfront.
- Distinguish required tools from optional tools and convenience integrations.
- Explain prerequisites before the learner invests time in setup.
- Where feasible, provide platform/OS-specific instructions and a path for unsupported environments.
- Make setup state recoverable and avoid assuming that a command succeeded merely because it was displayed.
- Keep tool instructions versioned and review them as supported tool versions change.

This capability should reduce beginner frustration while respecting experienced learners' time.

## 5. Shared experience contracts

The product areas should feel coherent. Use shared interaction principles while allowing the right experience to differ by subject.

### 5.1 Learning experience contract

A learning experience should make clear:
- Why the learner is here.
- What they should understand or be able to do.
- What context or problem motivates the topic.
- What action is expected.
- What feedback means.
- What evidence can demonstrate learning.
- What useful next step is available.

A flexible learning pattern is:

**Purpose → Context → Understand → Predict → Explore → Apply → Feedback → Demonstrate → Reflect**

This is a design pattern, not a mandatory template for every page.

### 5.2 Navigation continuity contract

When a learner moves from an investigation into a concept, the product should preserve:
- The original problem or project.
- The learner's current step.
- Relevant experiment configuration and results.
- Notes and hypotheses.
- The point from which the learner navigated away.

The learner should have an obvious route back.

### 5.3 Feedback contract

Feedback should:
- Explain why an answer or result is correct, incomplete or incorrect.
- Identify the relevant evidence.
- Avoid false certainty.
- Encourage the next useful action.
- Offer progressively stronger support.
- Avoid shaming or artificial gamification.

### 5.4 Content and experience fidelity contract

Every interactive element should communicate what it represents and what it omits. Label simulations, illustrative data and real measurements clearly.

## 6. Screen and experience map

The following is the intended screen-level product map. Exact visual layouts will be refined through design and usability validation.

| Screen / surface | Main content | Primary actions |
|---|---|---|
| Home | Continue learning, active work, recent items, useful next steps | Resume, explore, search |
| Explore landing | Domains, featured topics, paths and problem entry | Browse, search, choose a domain |
| Domain overview | Domain map, topics, prerequisites and applications | Open topic, filter, follow relationships |
| Topic page | Explanation, visual, examples, experiments and connections | Learn, predict, explore, save, apply |
| Knowledge relationship view | Local concept relationships and prerequisites | Navigate, expand, compare |
| Playground | Interactive mechanism, controls, code/state inspection | Run, pause, step, change input, reset |
| Lab overview | Scenario, goals, requirements and execution class | Start or resume |
| Lab workspace | Context, inspection tools, experiment controls, results and notes | Hypothesize, run, compare, improve |
| Challenge | Task, constraints, editor or workspace, feedback and hints | Attempt, test, request hint, submit |
| Projects landing | Project catalogue, difficulty/depth and domains | Discover, start, resume |
| Project workspace | Requirements, milestones, architecture, implementation and evidence | Plan, build, test, document |
| System case study | System context, components, flows, failure modes and trade-offs | Explore architecture, trace flow, experiment |
| Portfolio | Evidence, projects and capability development | Review, add evidence, export |
| Workspace / saved work | Active investigations, notes, bookmarks and recent work | Resume, organize, export |
| Search results | Relevant concepts, experiences, projects and system studies | Filter, open, save |

Avoid turning every row into a separate top-level navigation destination. Use contextual tabs, panels, drawers or sub-navigation where appropriate.

## 7. Learner journeys

### Journey A — Knowledge-led

1. Learner opens Explore.
2. Chooses a domain such as Databases.
3. Sees an understandable overview and topic map.
4. Opens a topic such as indexing.
5. Learns foundations appropriate to their selected depth.
6. Uses a visualization or Playground interaction.
7. Runs a related experiment or lab.
8. Applies the concept in a challenge or project.
9. Records useful evidence in the Portfolio.
10. Chooses another concept or returns later.

### Journey B — Problem-led

1. Learner chooses a problem such as “My API is slow.”
2. Sees the context, constraints and evidence available.
3. Inspects the system and forms a hypothesis.
4. Encounters a knowledge gap.
5. Opens the relevant concept or prerequisite.
6. Explores it at an appropriate depth.
7. Returns to the original investigation with state preserved.
8. Tests an improvement and compares evidence.
9. Explains the outcome and trade-offs.
10. Saves the investigation and evidence.

### Journey C — Project-led

1. Learner selects a project such as a payment processing system.
2. Understands its problem, requirements and constraints.
3. Explores system components and architecture.
4. Identifies relevant knowledge and prerequisites.
5. Learns and experiments when gaps appear.
6. Implements selected components.
7. Tests, debugs and investigates failures.
8. Documents decisions and trade-offs.
9. Completes or iterates on the project.
10. Records evidence in the Portfolio.

### Beginner and advanced learner support

- Beginners receive contextual foundations, clear explanations and guided environment setup when tools are first needed.
- Experienced learners can select deeper material, use quick setup or verify an existing environment, and skip familiar explanations without skipping meaningful engineering work.
- Advanced learners can use documented custom configurations and alternative tools where supported.
- Prerequisites are visible and recommended, not used as arbitrary blockers.
- Onboarding is short; no mandatory questionnaire is required.
- Optional diagnostics may help recommend content but must not gate access.
- Learners can explore outside a prescribed path.
- Tool familiarity and subject-matter understanding are treated separately: knowing how to install a tool does not prove conceptual mastery, and skipping installation instructions does not mean the learner should skip an unfamiliar concept.

## 8. First complete vertical slice: “Why Is This API Slow?”

This is the selected first complete learning experience and the initial test of Foundry's educational and product model.

### 8.1 Purpose

A learner investigates an application endpoint that retrieves records. It performs adequately with a small dataset but becomes slower as the dataset grows. The learner discovers how data retrieval works, explores a table scan and an index, runs a controlled comparison, understands trade-offs and justifies an improvement.

### 8.2 Intended learner

A complete beginner in database concepts should be able to complete the experience. Do not assume prior knowledge of SQL, tables, rows, columns, indexes or query plans. More experienced learners should be able to move quickly through familiar foundations.

### 8.3 Learning outcomes

The learner should be able to:
- Describe at a high level how an application request retrieves data.
- Understand tables, rows, columns and filtering in context.
- Explain a basic table scan.
- Explain what an index does and why it can reduce search work.
- Predict how data size affects retrieval work.
- Compare unindexed and indexed retrieval under controlled conditions.
- Interpret relevant measurements and their limitations.
- Explain index storage and write-cost trade-offs.
- Justify an improvement using evidence.

### 8.4 Learner flow

1. **Entry and promise:** Introduce the slow endpoint and the investigation goal.
2. **Meet the application:** Show the simplified request-to-data flow.
3. **Establish a baseline:** Let the learner observe retrieval with a small dataset and a larger dataset.
4. **Understand the mechanism:** Teach tables, records, filtering and a table scan in context.
5. **Introduce the index:** Explain the index as an additional structure that helps locate matching records.
6. **Investigate and compare:** Let the learner predict, run and compare indexed and unindexed retrieval.
7. **Explore trade-offs:** Show that indexes consume storage and add work to writes and maintenance.
8. **Challenge:** Ask the learner to choose an appropriate approach for a stated workload and explain why.
9. **Explain and reflect:** Ask what changed, what evidence supports the conclusion and what limitations remain.
10. **Evidence summary:** Preserve the learner's result, reasoning and demonstrated capabilities.

### 8.5 Interface surfaces

The experience should provide:
- A clear scenario and investigation goal.
- A simple application/request flow.
- A beginner-friendly representation of records and filtering.
- A visualization of search work.
- A controlled way to vary dataset size.
- A clear indexed/unindexed comparison.
- Measurement presentation with caveats.
- A trade-off explanation.
- A challenge and reflection surface.
- A saved evidence summary.

Do not overwhelm beginners with a full database administration interface or a large query-plan panel at the start. Advanced details may be progressively revealed.

### 8.6 Measurement integrity

- Distinguish operation counts or modeled work from wall-clock timing.
- If real timing is measured, identify the execution environment and its variability.
- Do not promise fixed speedups.
- Avoid misleading comparisons caused by warm-up, caching or uncontrolled variables.
- Explain that an index does not make every query faster and has costs.
- Make the underlying experiment reproducible where practical.

### 8.7 Initial slice boundaries

Included:
- Request-to-data retrieval context.
- Basic table/record/filter concepts.
- Table scan.
- Index concept and simplified structure.
- Controlled comparison.
- Measurements or clearly labeled modeled work.
- Storage/write trade-offs.
- A challenge, explanation and evidence summary.
- Beginner support and navigation continuity.

Excluded from this first slice:
- Full production profiling.
- Distributed databases.
- Caching strategies.
- Network optimization.
- Complex query optimization.
- Production cloud infrastructure.
- Arbitrary SQL execution unless a later technical decision explicitly justifies and safely supports it.

These subjects may appear in later experiences; their exclusion protects the first slice.

### 8.8 Success criteria

Learner success:
- A beginner can understand the scenario and complete the experience without prior database knowledge.
- The learner can explain table scans and indexes in their own words.
- The learner can interpret the comparison without relying only on a displayed speed number.
- The learner can identify at least one relevant trade-off.
- The learner can justify a decision with evidence.

Product success:
- The experience feels like an integrated Foundry experience, not a disconnected demo.
- Navigation into supporting concepts and back preserves context.
- Interactions are understandable and responsive.
- Simulated and measured results are clearly distinguished.
- The interface is polished, accessible and usable on supported screen sizes.
- Progress and evidence are saved reliably within the chosen initial scope.

## 9. Shared platform capabilities

These capabilities support multiple product areas and should not be implemented as unrelated copies.

### 9.1 Content and experience model

The platform needs structured representations for:
- Domains and topics.
- Concepts and prerequisites.
- Learning objectives.
- Explanations and media.
- Interactive experiences.
- Labs and experiment definitions.
- Challenges and evaluation criteria.
- Projects and milestones.
- System case studies.
- References and source attribution.
- Version and revision information.

The exact storage format and authoring technology are documented in `03_TECHNICAL_ARCHITECTURE_AND_DESIGN.md`.

### 9.2 Learner state and continuity

The product must distinguish:
- Global learner preferences.
- Progress and evidence.
- Current topic or experience state.
- Lab and experiment state.
- Project state.
- Notes and saved items.

A learner's active work should survive navigation and, where promised, leaving and returning to the product. State retention requirements must be explicit for each experience.

### 9.3 Search and discovery

Search should help learners find:
- Domains, topics and concepts.
- Labs and playgrounds.
- Challenges and projects.
- Real-world system experiences.
- Saved learner work.

Results should be understandable and filterable. Search ranking and recommendation logic should not depend on AI.

### 9.4 Assessment and evidence

Support different evidence types rather than one universal quiz model:
- Conceptual checks.
- Automated implementation tests.
- Experiment results.
- Debugging traces.
- Design artifacts.
- Written explanations.
- Project milestones.
- Reflection and revisions.

Assessment should state what it can and cannot establish.

### 9.5 Content quality and versioning

- Keep content technically accurate and reviewed.
- Track meaningful content revisions.
- Avoid silently changing the interpretation of saved learner evidence.
- Version lab and experiment definitions when changes affect reproducibility.
- Cite or attribute external sources where appropriate.
- Identify assumptions and simplified models.

### 9.6 Identity, permissions and privacy

The eventual platform must support secure learner identity and access control. Learner data, projects, files, notes and evidence must be protected from access by other learners unless a future sharing feature explicitly permits it.

Community and collaboration are not initial requirements.

### 9.7 Learner-owned execution and artifact portability

The product should treat learner work as portable and learner-owned:
- Provide starter materials, project instructions, test harnesses and experiment definitions in formats learners can use outside Foundry where practical.
- Avoid trapping code, reports, configurations, notes or evidence inside a proprietary hosted workspace.
- Support export of meaningful artifacts and evidence in documented, reusable formats.
- Where work is executed locally, make the expected inputs, outputs, verification steps and evidence requirements clear.
- Distinguish learner-reported results, locally generated test output, platform-verified checks and manually reviewed evidence. Do not imply that locally supplied output has been securely verified by Foundry when it has not.
- Keep the learning experience useful when optional external services are unavailable.

The identity, local persistence, guest import and backup model is documented in `03_TECHNICAL_ARCHITECTURE_AND_DESIGN.md`. The product must preserve a free and portable route; it must not assume that paid cloud storage or a paid account is required.

## 10. Non-functional product requirements

### 10.1 Usability and cognitive load

- Progressive disclosure: show essential controls first and advanced controls when needed.
- One clear primary learning action at a time.
- Avoid unnecessary panels and dense dashboards.
- Keep orientation visible during deep exploration.
- Use consistent patterns across similar experience types.
- Provide clear empty, loading, error, completion and recovery states.
- Preserve learner agency and avoid forced linearity.

### 10.2 Visual and interaction quality

- Distinctive, polished, modern visual identity.
- Strong information hierarchy and readable typography.
- Purposeful motion and animation.
- Interactive elements must contribute to understanding.
- Clear visual feedback for learner actions.
- Consistent design tokens and reusable interface patterns.
- Avoid generic LMS aesthetics and decorative dashboards.

### 10.3 Accessibility

Target WCAG 2.2 AA as the design goal. Include:
- Keyboard navigation.
- Visible focus.
- Screen-reader semantics and labels.
- Sufficient contrast.
- Reduced-motion support.
- Text alternatives or equivalent explanations for visual content.
- Controls that do not rely on color alone.
- Responsive layouts and readable content.

### 10.4 Performance

- Keep navigation responsive.
- Load large experiences and media only when needed.
- Avoid blocking the interface during expensive work.
- Optimize visualization rendering.
- Give long-running experiments visible status and cancellation.
- Set budgets and measure performance on representative devices.
- Design for graceful behavior under constrained networks and hardware.

### 10.5 Security and safety

- Treat learner-provided code, files and input as untrusted.
- Never run arbitrary untrusted code with unrestricted access to the core application.
- Isolate experiments according to their risk.
- Apply CPU, memory, time, storage and network limits.
- Protect secrets, internal services and other learners' data.
- Validate uploads and inputs.
- Use secure authentication, authorization and session practices.
- Apply rate limits and abuse prevention.
- Maintain auditability for sensitive operations.
- Plan vulnerability management, backups and recovery.

### 10.6 Reliability and maintainability

- Test important learning and platform flows.
- Make failures understandable and recoverable.
- Monitor application health and experiment execution.
- Support backups and restoration.
- Keep module boundaries understandable.
- Version content and experiment definitions.
- Prefer the simplest architecture that meets the requirements.
- Avoid premature distributed-system complexity.

### 10.7 Zero-cost access and operational feasibility

- Foundry is intended to be free to access and open source. Core learning, practical completion and evidence must not require paid subscriptions, paid APIs or paid infrastructure.
- Do not make Foundry-operated hosted IDEs, VMs, GPUs or remote compute a mandatory product dependency.
- Design for ₹0 mandatory monetary spend by Foundry and learners for core access and completion, using free distribution/hosting options where feasible. Do not guarantee the permanence of any named provider's free tier.
- Prefer open-source tools, open standards, browser-native/browser-local execution, local learner machines, learner-managed containers/VMs/home labs and portable artifacts.
- Do not require a learner to install every tool upfront. Introduce and explain tools at the point of need, with beginner, quick, verify-existing and advanced/custom setup paths.
- Do not weaken an educational objective merely to avoid setup complexity. Use real tools and environments where required; use simulations, prepared traces and smaller workloads only when pedagogically appropriate and label their limitations.
- Make external free, community or institution-provided services optional, with independent routes through core learning.
- Evaluate resource requirements and hardware limits honestly. Provide smaller meaningful workloads or alternatives without claiming they reproduce production scale.
- Keep hosting, storage, identity, persistence, backups and delivery within the zero-cost constraint wherever technically feasible, with portability and export paths if a provider changes its terms.
- Detailed operating architecture, provider selection and any optional shared execution are documented in `03_TECHNICAL_ARCHITECTURE_AND_DESIGN.md`.

## 11. Conceptual architecture boundaries

This section defines product responsibilities, not a technology stack or final software architecture.

The product should have clear responsibility boundaries around:
- Identity and learner access.
- Curriculum, concepts and relationships.
- Learning content and experience definitions.
- Interactive visualizations and simulations.
- Lab orchestration and experiment definitions across browser, learner-local and learner-managed environments.
- Optional integrations with external/institutional environments where justified.
- Challenges and assessment.
- Projects and learner workspace.
- Progress and evidence.
- Search and discovery.
- Portfolio.
- Analytics and operational monitoring.

**Architectural direction:** favor a cohesive modular platform initially. Do not introduce microservices solely for fashion or hypothetical scale. Separate and isolate experiment execution because it has distinct security, resource and operational requirements. Other boundaries may be separated later when measured needs justify it.

The exact HLD, LLD, APIs, database schema, deployment topology, cloud services and execution technology are documented in `03_TECHNICAL_ARCHITECTURE_AND_DESIGN.md`.

## 12. Phased product delivery

Phases are a proposed sequence aligned with `03_TECHNICAL_ARCHITECTURE_AND_DESIGN.md`. They are not promises that all capabilities in a phase ship together or that the order cannot change after validation.

### Phase 0 — Repository, architecture and technical foundation
- Establish the monorepo, shared design system, content validation and testing setup.
- Scaffold the portable application and backend skeleton (without requiring the hosted backend for guest learning).
- Establish the domain/navigation skeleton for all ten core domains.

### Phase 1 — First complete vertical slice and guest persistence
- Build “Why Is This API Slow?” end to end (detailed milestones in Appendix A).
- Validate beginner accessibility, interactivity and evidence.
- Establish safe, bounded browser-local experiment execution for the first slice.
- Validate local progress/persistence and navigation continuity without requiring paid backend services or sign-in.

### Phase 2 — Signed-in platform services
- Activate optional accounts, progress, notes, bookmarks, evidence metadata and one-time guest import.
- Enable account export, deletion and session management.

### Phase 3 — Knowledge Explorer and Playground
- Expand the domain and topic model.
- Build topic experiences and local concept relationships.
- Introduce more interactive mechanism explorations.
- Connect topics to experiments, challenges and projects.

### Phase 4 — Engineering Labs
- Add more lab types and experiment definitions.
- Expand measurement and comparison capabilities.
- Introduce local native, learner-managed container/VM, virtual-network and other execution approaches only when required by the learning objective.
- Provide reproducible setup instructions, verification and cleanup for advanced environments.
- Establish appropriate isolation, quotas and monitoring for any optional shared execution; do not make paid Foundry-operated remote execution a core dependency.

### Phase 5 — Challenges and Projects
- Expand challenge types and evaluation.
- Add guided and open-ended projects.
- Introduce multi-domain system projects.
- Improve project workspace and artifact handling.

### Phase 6 — Portfolio and Learning Navigator
- Expand evidence capture and capability views.
- Improve saved work and learning continuity.
- Add transparent, non-AI recommendations and learning paths.
- Improve learner-controlled discovery.

### Future expansion — deliberately deferred
- AI-assisted learning, potentially using local or self-hosted models.
- Community and collaboration.
- Additional specializations.
- More advanced system-level and research-oriented labs.
- Broader ecosystem integrations.

## 13. Out of scope for initial implementation

- AI tutor, AI grading, AI assistant and AI-generated recommendations.
- Paid AI API as a core dependency.
- Community forums, messaging, social feeds and peer collaboration.
- Full delivery of every additional specialization.
- Foundry-operated paid cloud IDEs, hosted VMs, GPUs or remote compute as mandatory infrastructure for core learning.
- Production-grade cloud infrastructure for every learning experience.
- Arbitrary unrestricted code execution.
- Premature microservices and infrastructure for unvalidated scale.
- A giant, always-visible knowledge graph.
- Gamification based primarily on points, streaks or leaderboards.
- A large volume of shallow content at the expense of learning quality.

## 14. Product acceptance principles

A product area or experience is not complete merely because it renders or its controls work.

It should be reviewed against:
1. **Learning value:** Does it help develop a defined capability?
2. **Technical integrity:** Are the explanations, models and measurements honest and accurate?
3. **Usability:** Can the intended learner understand what to do?
4. **Continuity:** Can learners navigate away and return without losing important context?
5. **Accessibility:** Can people use it with different devices and interaction needs?
6. **Reliability:** Does it handle errors, reset and recovery?
7. **Security:** Are inputs, files and execution environments appropriately protected?
8. **Evidence:** Can the learner's result and reasoning be meaningfully captured?
9. **Maintainability:** Can the experience be improved without destabilizing unrelated areas?
10. **Scope discipline:** Does it serve the agreed product direction without dragging deferred features into the initial release?
11. **Access and cost integrity:** Can the core experience be completed without a paid service, and are any hardware, setup or fidelity limitations disclosed?
12. **Environment experience:** Are setup instructions appropriate to the learner's experience, verifiable, recoverable and introduced only when needed?
13. **Portability:** Can learners retain and reuse meaningful work outside Foundry?

## 15. Open validation areas

These are questions to investigate during design and implementation, not unresolved product identity decisions:
- Which browser, local, learner-managed VM/container and prepared-trace approaches best fit each lab objective?
- How should environment setup guidance adapt to beginners, experienced developers and advanced/custom environments?
- Which experiment measurements are meaningful and reproducible across different learner hardware?
- How should learner work, evidence and environment configuration be exported and independently reused?
- What free hosting/distribution and optional synchronization approaches are sustainable and portable?
- What accessibility testing and user testing are needed?
- What hardware requirements, local resource limits and safety boundaries are appropriate for each execution class?
- If optional shared execution is ever justified, how can it remain non-essential and avoid paid Foundry infrastructure?

## 16. Final product statement

Foundry should feel like a place where learners can enter with curiosity, build strong foundations, explore how technology works, investigate realistic problems, construct meaningful systems and develop engineering judgment over time.

It should be welcoming to a beginner without becoming shallow, and technically credible to an experienced engineer without overwhelming someone who is just starting.

The product's defining quality is the connection between **understanding how things work** and **learning to engineer systems that work well in the real world**.

Its operating philosophy is equally important: **learner-owned execution, Foundry-owned pedagogy and orchestration**. Foundry should be free to access and open source, preserve the full educational ambition, and make paid infrastructure unnecessary for core learning. It should welcome beginners with contextual setup guidance while allowing experienced engineers to verify an existing environment and get straight to meaningful work. Real engineering should not be diluted for convenience, and simulations or prepared evidence must always disclose what they do and do not demonstrate.

---

# Appendix A — First experience and build plan source specification

**Technical-decision boundary:** This appendix preserves the first-slice product requirements and build/acceptance detail. Implementation choices for this slice are recorded in `03_TECHNICAL_ARCHITECTURE_AND_DESIGN.md`.

**Zero-cost and environment clarification:** The first vertical slice is intentionally browser-local and should remain completable without external setup. This is a property of this particular learning objective, not a general rule that all Foundry experiences must avoid local setup. Later experiences may appropriately require learners to install tools, configure local services, create containers/VMs or operate a home lab. Such setup must be introduced contextually, with beginner and experienced-learner paths, and must not require paid Foundry-hosted compute.

The following appendix preserves the detailed first-experience and build-plan material for the confirmed first vertical slice, “Why Is This API Slow?”.

# First Experience & Build Plan

**Status:** Selected first vertical slice; implementation has not started.  
**Purpose:** Define the first complete learning experience, its boundaries, build sequence, and acceptance evidence.

## Relationship to the long-term product

The first experience, **“Why Is This API Slow?”**, is the selected and deliberately bounded first vertical slice. It tests how the wider platform can connect foundational knowledge, real mechanisms, interactive exploration, engineering investigation, evidence, and reflection. It does not narrow the comprehensive curriculum in `01_PRODUCT_VISION_AND_REQUIREMENTS.md`.

The experience must work for a learner who has never used SQL or studied database indexes. Teach prerequisites in context; do not gate access with a mandatory diagnostic. Let learners choose depth and skip material they already understand.

---

# First Complete Learning Experience — Specification

**Working title:** Why Is This API Slow?  
**Status:** Selected first vertical slice; implementation not started.  
**Primary goal:** Prove that the platform can teach real foundations and connect them to evidence-based engineering investigation in one coherent, engaging experience.

## 1. What this experience is — and is not

It is one complete learning experience inside a much broader engineering knowledge environment. It is not the whole platform, and it must not imply that the product is only a collection of problems.

The learner investigates a simple application endpoint that retrieves records. It behaves acceptably with a small dataset but becomes slower as the dataset grows. The learner learns what is happening, investigates the database behavior, introduces an index, compares the result, and explains the trade-offs.

## 2. Target learner

A beginner to the specific subject. Assume no prior understanding of:
- How an application request reaches data retrieval.
- What a database table and row represent.
- What a SQL query does.
- What a table scan is.
- What an index is or how it helps.
- How to interpret a basic query plan.

Do not assume the learner already knows these concepts. Offer optional deeper routes for people who do.

## 3. Learning outcomes

By the end, the learner should be able to:
1. Describe the simplified path from an API request to a database query and back.
2. Explain what a table, row, filter, and query are in this scenario.
3. Explain the difference between checking records one by one and using an index to narrow a search.
4. Read a simple query plan and identify a table scan versus an indexed search.
5. Run a controlled before/after experiment.
6. Interpret measurements without treating one browser timing as universal truth.
7. Explain that indexes have costs, including storage and additional work during writes.
8. Justify whether an index is a sensible change for the scenario.

## 4. Concept foundation

The learning experience must explicitly teach these ideas in context:

### A. Request and data flow
A visual flow such as:
Browser → API endpoint → SQL query → Database → Results → API response → Browser.

Explain that the first prototype models the application/API path while running the database locally in the browser. Be clear that this is a learning model, not a deployed production API.

### B. Tables, rows, columns, and filtering
Use a small visual dataset. Let learners inspect a few records and see how a filter selects matching records.

### C. Table scan
Animate or step through a search that checks records in sequence. Make the mechanism visible. Let the learner change dataset size and observe the work involved.

### D. Index
Introduce an index as an additional data structure that helps the database find relevant records without checking every table row. Use a visual model of a sorted lookup structure / tree-like navigation, but do not imply that every database index implementation is identical. Explain that this first experience uses SQLite's index behavior.

### E. Query plan
Show the real query plan from SQLite and translate the relevant result into learner-friendly language. Keep the raw/technical details available for deeper inspection.

### F. Trade-offs
Show that an index consumes storage and adds work when indexed data changes. An index is not automatically beneficial for every column, query, or workload.

## 5. Learner flow

The flow is guided but not rigid. Learners may choose a fundamentals-first route, jump to the investigation, or explore the mechanism more deeply. The interface should preserve state when they move between the explanation and the experiment.

### Step 1 — Entry and promise
- Present the scenario in a visually compelling, concise way.
- State the capability outcome: investigate a data-retrieval performance issue using evidence.
- Offer entry choices: **Start with foundations**, **Explore the mechanism**, or **Jump into the investigation**.
- Do not require a quiz or self-assessment.

### Step 2 — Meet the application
- Show the simplified request/data flow as an interactive diagram.
- Let the learner select a component to see a short explanation.
- Keep deeper technical detail optional.

### Step 3 — Establish the baseline
- Present a searchable dataset and a simple query.
- Let the learner select a controlled dataset size (for example, small, medium, large).
- Ask for a prediction before running the query, but allow skipping.
- Run the query against a real in-browser SQLite database.
- Show result rows, query plan, and a clearly labelled measurement.

### Step 4 — Understand the mechanism
- Show a table-scan visualization.
- Let the learner step through or play the scan.
- Explain the core idea in a few short blocks.
- Provide optional deeper explanation of algorithmic growth and why the work grows with dataset size.

### Step 5 — Introduce the index
- Explain the index using a visual model.
- Let the learner create the index in the actual SQLite database.
- Run the same query again.
- Compare query plan and measurement with the baseline.
- Explain the result and why the database can find matching records more directly.

### Step 6 — Investigate and compare
Show a comparison workspace:
- Same query and data conditions.
- Before and after query plans.
- Rows returned.
- Query-plan interpretation.
- Repeated timing summary (median or another robust summary) with a clear note that browser timing is device- and environment-dependent.
- Visual explanation of what changed.

### Step 7 — Explore the trade-off
- Let the learner inspect index size or a simplified storage indicator.
- Run a small insert/update experiment or show measured/illustrative write overhead, clearly distinguishing actual measurements from conceptual estimates.
- Explain that indexes require maintenance and storage.
- Ask when the index would or would not be a good choice.

### Step 8 — Challenge
Give a related but not identical task, such as choosing which field to index for a search workload and explaining the evidence. Do not simply ask the learner to repeat a memorized sequence.

### Step 9 — Explain and reflect
Ask the learner to explain:
- What caused the original behavior?
- What changed?
- What evidence supports the conclusion?
- What did the index cost?
- What would they investigate before making this change in a real production system?

### Step 10 — Evidence summary
Record locally:
- Activities attempted.
- Query-plan evidence.
- Before/after experiment conditions and results.
- Learner's explanation or selected reasoning.
- Concepts explored.
- Suggested next topics, such as SQL basics, algorithmic complexity, B-tree structures, query optimization, database storage, or production profiling.

Do not claim that completing this one experience certifies database expertise.

## 6. Interface surfaces / screen structure

These are functional surfaces, not necessarily separate routes:
1. **Experience introduction:** scenario, outcome, route choice.
2. **System map:** request and data-flow diagram.
3. **Concept cards / drawers:** short explanation, visual, optional deeper detail.
4. **Experiment bench:** query, dataset controls, run/reset actions, output.
5. **Mechanism view:** scan and index visualizations.
6. **Comparison view:** baseline vs indexed evidence.
7. **Challenge and reflection:** transfer and explanation.
8. **Evidence recap:** what was done and what it demonstrates.

Avoid a long linear article with a Next button after every paragraph. The learner should feel they are exploring and working with a system.

## 7. Technical approach to the lab

Implementation requirements for the first prototype (exact package and worker design are defined in `03_TECHNICAL_ARCHITECTURE_AND_DESIGN.md`):
- The learning experience requires a genuine database experiment: learners should be able to execute a query, create an index, compare behavior, and inspect the database's actual query strategy.
- Seed a deterministic dataset on reset.
- Execute actual SQL and create/drop an actual index.
- Use `EXPLAIN QUERY PLAN` to inspect the database's chosen strategy.
- Pin the SQLite WebAssembly dependency version and test the expected plan interpretation.
- Do not make the app depend on parsing a raw plan format as a permanent public API; SQLite documents that the textual output may change between versions.
- Keep the dataset and query selective enough that SQLite's optimizer has a sensible reason to use the index. Do not force index use merely to manufacture a result.
- Run database work in a dedicated Web Worker so query execution never blocks interaction.
- Keep the database session ephemeral for the prototype; reset recreates a known clean state. Save learner progress separately.

## 8. Measurement integrity

- Use repeated runs and report a median or another documented robust summary.
- Warm-up and cache effects should be considered.
- Keep conditions consistent between baseline and indexed runs.
- Do not present tiny timing differences as meaningful.
- Explain that browser, hardware, database version, and runtime conditions affect timings.
- Treat the query plan and the controlled mechanism as primary evidence; timing is supporting evidence.
- Distinguish measured values from illustrative values.
- Never claim that a browser experiment predicts exact production latency.

## 9. Scope boundaries

### Included
- One coherent scenario.
- Foundational teaching for the concepts used.
- One real in-browser SQLite dataset.
- A controlled baseline and indexed experiment.
- Query-plan interpretation.
- A simple scan/index visualization.
- Index trade-off explanation.
- One transfer challenge.
- Local progress/evidence persistence.
- Responsive, accessible, polished interface.

### Explicitly excluded from this first slice
- Full production API or user-facing backend.
- User accounts, authentication, roles, and cloud sync.
- Arbitrary learner code execution.
- Remote containers or cloud lab orchestration.
- Production monitoring and profiling integrations.
- Caching, distributed systems, network optimization, sharding, and broad performance tuning.
- A complete database course or the full curriculum.
- AI tutor or paid AI API.
- Social features, leaderboards, points, streaks, or certificates.

These are scope boundaries, not statements that the long-term platform will never support related topics.

## 10. Learner success criteria

A beginner who completes the experience can, without merely repeating the interface:
- Explain a table scan in their own words.
- Explain what an index changes.
- Identify scan vs indexed search in the displayed query-plan interpretation.
- Compare the controlled experiment fairly.
- Name at least one index trade-off.
- Defend a recommendation with evidence.

The experience should also be useful to a learner who already knows the basics: they can bypass introductory material and focus on internals, investigation, or the challenge.

## 11. Product/build success criteria

The vertical slice is successful when:
- The complete flow works from reset through evidence recap.
- The SQL engine runs locally in the browser without a server.
- The same query and conditions can be compared before and after indexing.
- The query-plan interpretation is tested against the pinned engine version.
- The teaching model explains concepts rather than assuming prior knowledge.
- Learner context survives concept detours and return to the lab.
- The UI meets the design and accessibility acceptance criteria.
- A new learner can complete the experience without external setup.
- The codebase is understandable, tested, documented, and maintainable by the project owner.

---

# Build Plan and Acceptance Criteria

**Status:** Proposed implementation sequence for **Phase 1** (Milestones 1.0–1.7), aligned with `03_TECHNICAL_ARCHITECTURE_AND_DESIGN.md`. No implementation has started.

## Guiding rule

Build one complete learning experience, but do it in small, understandable modules. Do not start by building the entire long-term platform, knowledge graph, account system, or cloud lab infrastructure.

## Milestone 1.0 — Repository and project foundation

### Work
- Create the repository and place the canonical project documents under `docs/`.
- Treat these documents as the source of truth for product direction, the first experience and technical architecture.
- Initialize the project structure defined in `03_TECHNICAL_ARCHITECTURE_AND_DESIGN.md` and establish the essential development and testing commands.
- Add formatting, linting, type checking, and a minimal test setup.
- Create the first Git commit.

### Acceptance
- App runs locally from documented commands.
- Production build succeeds.
- Type checking and linting succeed.
- Repository structure and project docs are understandable.
- No unrelated infrastructure is introduced.

## Milestone 1.1 — Visual foundation and UX prototype

### Work
- Define design tokens: color, type, spacing, radii, borders, elevation, motion, focus.
- Establish page shell, navigation, responsive layout, and interaction primitives.
- Prototype three representative surfaces: entry, concept exploration, and experiment bench.
- Review visual hierarchy and content density before expanding.

### Acceptance
- Visual direction feels distinctive and polished.
- Concept-led and problem-led entry are both apparent in the product shell.
- Layout adapts to desktop, tablet, and mobile.
- Keyboard focus, contrast, and reduced motion are considered.
- Components have documented usage and do not duplicate styles.

## Milestone 1.2 — Experience skeleton and navigation continuity

### Work
- Build the experience introduction.
- Add route choice: foundations, mechanism, investigation.
- Build request/data-flow diagram.
- Add concept panels/drawers and a return-to-lab mechanism.
- Preserve selected route and current experience state.

### Acceptance
- Learner can move from the experience to a concept and back without losing their place.
- Explanations are concise by default with optional depth.
- No mandatory diagnostic blocks entry.
- Navigation/orientation is clear.

## Milestone 1.3 — Database experiment implementation and validation

### Work
- Integrate the SQLite WebAssembly execution approach defined in `03_TECHNICAL_ARCHITECTURE_AND_DESIGN.md`.
- Initialize and seed deterministic data.
- Execute the baseline query.
- Create an index and execute the equivalent query.
- Inspect the actual query strategy where supported.
- Implement and test the interpretation of database evidence.
- Measure repeated runs consistently.
- Add reset and failure handling.

### Acceptance
- SQL runs in the browser without a backend.
- Baseline and indexed queries return equivalent expected rows.
- The actual plan changes in the intended scenario.
- Plan interpretation is tested against the pinned engine output.
- Timing is not presented as guaranteed production performance.
- Reset returns to a known state.
- No false success is displayed when the plan does not use the index.

## Milestone 1.4 — Teaching visualizations and experiment controls

### Work
- Build the table-scan visualization.
- Build the index mechanism visualization.
- Add dataset-size controls and prediction prompts.
- Synchronize the visualization with the actual lab state where appropriate.
- Explain simplifications and assumptions.

### Acceptance
- Learner can inspect how the scan proceeds.
- Learner can understand what the index changes.
- Visualization is technically accurate for the stated model.
- Animation can be paused, stepped, replayed, and reset where useful.
- Keyboard/touch alternatives are available.

## Milestone 1.5 — Comparison, trade-offs, challenge, and reflection

### Work
- Build before/after comparison.
- Add index storage/write-cost explanation or supported experiment.
- Add a transfer challenge.
- Add reflection and evidence recap.

### Acceptance
- Comparison uses the same query and controlled conditions.
- Results distinguish measured from illustrative values.
- Trade-offs are explained honestly.
- Challenge tests transfer, not memorization.
- Evidence summary describes what the learner did without overstating mastery.

## Milestone 1.6 — Local progress, resilience, and polish

### Work
- Save useful progress/evidence locally.
- Add reset/clear progress.
- Handle refresh, errors, empty states, and interrupted lab initialization.
- Test across supported viewport sizes and browsers.
- Conduct a complete beginner walkthrough.

### Acceptance
- Progress survives ordinary reloads where expected.
- Reset behavior is clear.
- Lab failures are understandable and recoverable.
- Main journey works without external setup.
- UI/UX acceptance checklist is satisfied.
- No critical accessibility or usability defects remain.

## Milestone 1.7 — Founder pilot and revision

### Work
- Founder completes the experience as a learner, starting with foundations.
- Record confusion, misconceptions, friction, and moments of insight.
- Revise explanations, interaction, pacing, and lab controls.
- Ask at least a small number of other learners to try it when feasible.

### Acceptance
- A beginner can explain the key concepts in their own words.
- The experience reveals meaningful usability and learning issues.
- Revisions are documented.
- Remaining limitations are explicit.

## Module completion definition

A module is complete only when:
- Its purpose and boundaries are clear.
- It fits the agreed architecture.
- Interfaces and data flow are documented.
- The project owner can explain its role and important logic.
- Tests are added and actually run.
- Manual verification is recorded where relevant.
- Limitations and unfinished work are documented.
- Related project docs are updated.
- Changes are reviewed and committed to Git.

## Initial test strategy

- Unit tests: dataset generation, query construction, plan interpretation, measurement summarization, progress serialization.
- Integration tests: SQLite initialization, baseline/index equivalence, reset behavior, expected plan behavior.
- UI tests: route selection, concept detour/return, experiment controls, error states, evidence recap.
- Browser smoke tests: full learner journey at representative viewport sizes.
- Manual testing: keyboard-only navigation, reduced motion, touch, and screen-reader spot checks.

## Explicitly avoid in the first build

- Microservices.
- Requiring a backend API, hosted database or user authentication to run or complete this first slice.
- Cloud execution environments.
- Paid AI integration.
- Full knowledge graph visualization.
- Full curriculum authoring system.
- Overengineered design system or plugin architecture.
- Premature performance optimization.

---

## Cross-cutting acceptance requirements

The vertical slice is not accepted merely because the database query runs. It must satisfy all of the following:

### Learning and navigation
- A complete beginner can enter without prior SQL, table, scan, index, or query-plan knowledge.
- Learners can enter through the engineering problem or through the relevant concept/foundation route.
- The concept-led and problem-led routes connect to the same learning environment.
- Learners can take a concept detour and return to the original investigation without losing their place or experiment state.
- No mandatory questionnaire or diagnostic blocks access; learner-selected depth is respected.
- Explanations are concise by default, with optional deeper detail where needed.
- Visuals and interactions explain real mechanisms rather than decorate the page.

### Engineering integrity
- The lab uses actual SQLite behavior in the browser, not fabricated performance or query-plan output.
- Baseline and indexed queries return equivalent results for the same dataset and query.
- Measurements are presented honestly as browser-local comparative evidence, not production benchmarks.
- The learner sees index trade-offs, including storage and write overhead, rather than being taught that indexes are universally beneficial.
- Reset and failure behavior are understandable and recoverable.

### Product quality
- The interface is visually distinctive, polished, responsive, and accessible; it must not feel like a generic LMS.
- The core journey works without paid AI, accounts, backend services, or external setup.
- Evidence and explanations matter more than points, streaks, or completion badges.
- The first experience remains a small vertical slice; excluded production-scale features are not pulled into scope without a deliberate decision.

## Scope protection

Do not add caching, distributed systems, networking optimization, broad production profiling, arbitrary learner code execution, cloud lab infrastructure, or a full curriculum/knowledge-graph system to this first slice. These may become later experiences, but they are not required to prove this one.
