# 00 — System Architecture: 5e + Agro Base Kit Adventure Dossier Builder

## 1. Overview & Product Goal
A unified, stateful, human-in-the-loop web application that orchestrates **7 isolated sequential passes** ("sub-apps") to transform selected writing strategies and Severed Valleys world lore into a complete, archival **D&D 5e + Agro Base Kit Adventure Dossier** (`.md`).

Each pass is a strict forward-only gateway:
- **Pass N+1 stays locked** until the user explicitly clicks **Approve & Lock** on Pass N.
- **No backtracking or retroactive editing** of locked passes (keeps creative momentum forward and welcomes experimental results).
- **Isolated LLM calls:** Every AI pass (Passes 1–6) executes with its own dedicated system prompt, structured JSON output schema, and scoped context. Passes are never collapsed into a single generation.
- **Strict 5e vs. Base Kit Separation:** Every scene is assigned exclusively to **Vanilla Foundry 5e** OR **Agro Base Kit**—never mixed in the same scene, because the two runtimes are incompatible inside a single scene but hand off cleanly between scenes.

---

## 2. Tech Stack & Runtime Layout
- **Frontend:** React + TypeScript + Tailwind CSS (Vite SPA) hosting a unified shell:
  - **Job Dashboard / Switcher:** Start a new job or resume any in-progress/archived job where it left off.
  - **7-Pass Stepper Rail:** Visual gateway showing Locked / Active / Completed passes (read-only peek at locked passes; active controls only on the current pass).
  - **7 Modular Sub-App Views:** `src/passes/Pass1Premise.tsx` through `src/passes/Pass7Export.tsx`.
- **Backend:** Express + TypeScript (`server.ts`, mounting Vite middleware in dev on port 3000):
  - **AI Orchestration:** Server-side `@google/genai` calls using `GEMINI_API_KEY` (never exposed to browser).
  - **Local Reference Loaders:** Reads bundled local snapshots directly from `/docs/` (zero external network/Cloudflare/GitHub dependency at runtime).
  - **Job Folder Manager:** Creates, updates, and resumes per-attempt job directories on disk under `./jobs/<jobId>/`.

---

## 3. Local Reference Data Adapters (`/docs/`)
All static reference corpora are pre-loaded/indexed server-side from local storage:

| Corpus | Local Path | How Used |
|---|---|---|
| **Writing Strategies (16 files)** | `/docs/writing_strategy/` | Listed with checkboxes in Pass 1 (`.txt`, `.md`, `.json`, `.docx` text-extracted). Checked files are **copied verbatim** into `jobs/<jobId>/strategies/` and injected in full into Passes 1 & 2. |
| **World Lore & NPC Catalog** | `/docs/lore_catalog/` | Reads `indexes/canon-index.yaml` (693 records) & `indexes/location-index.yaml` (168 locations) across **all statuses (`canon` + `draft`)**. Two-step lookup loads full entity & relationship YAMLs on demand for Passes 1–2. |
| **Encounter Strategy Docs (2 files)** | `/docs/encounter_strategy/` | `WHITE PAPER_ ENCOUNTER ARCHETYPES & GENERATION - v3.md` + `AGRO_BASE_KIT_STORYTELLING_BRIEF.md` injected into Pass 5 (and the Storytelling Brief into Pass 6). |
| **Field Matrix (Agro Base Kit)** | `/docs/field_matrix/` | Pass 5 reads compact `search-index.json` filtered by `catalog/basekit-manifest.yaml` (excluding `notCompatibleWithFoundryIds` and `supersededIds`). Pass 6 loads **only** full YAMLs (`micro-elements/*.yaml`, `components.yaml`, `powerups.yaml`) for tags approved in Pass 5. |
| **Vanilla Foundry 5e Index** | Built-in server module (`src/server/data/foundry5eIndex.ts`) | Compact capability index (Pass 5) + detailed feature/scene specs (Pass 6) curated from standard Foundry VTT dnd5e capabilities. |

---

## 4. Job Folder Lifecycle & Persistence
Every human attempt to build an adventure creates a dedicated **Job** with its own folder:

```text
jobs/
  <YYYYMMDD-HHMMSS>_<shortId>/
    job.json                 # Status, currentPass (1..7), lockedPasses[], workingTitle, timestamps
    strategies/              # Verbatim copies of checked Pass 1 strategy files
      <filename_1>
      <filename_2>
    pass_1.json              # Draft + locked output for Pass 1
    pass_2.json              # Draft + locked output for Pass 2
    pass_3.json              # Draft + locked output for Pass 3
    pass_4.json              # Draft + locked output for Pass 4
    pass_5.json              # Draft + locked output for Pass 5
    pass_6.json              # Draft + locked output for Pass 6
    export/
      YYYY-MM-DD_<slug>_Dossier.md
```

### Resume Semantics
- A user may close the browser or exit mid-process at any time.
- Returning to the app lists all existing jobs from `./jobs/*/job.json` with their current pass, working title, and status (`in_progress` | `exported`).
- Opening a job restores the exact active pass and any current unapproved draft (or empty trigger state if not yet generated), while keeping prior locked passes visible as read-only reference.
- **Optional Cloud Durability Note:** On a hosted Cloud Run deployment, local `./jobs/` files persist during a running container's lifetime, while container restarts can reset ephemeral disk. If cross-restart cloud persistence is desired later, the Job Store interface (`JobRepository`) is cleanly abstracted so Firestore can be plugged in alongside local disk with zero UI changes.

---

## 5. Global Creative Guardrails (Injected Into All AI Passes)
1. **Locked Outputs, Open Interpretation:** Downstream passes never delete, overwrite, or omit locked prior decisions; they treat them as canonical inspiration to expand upon.
2. **Tone Calibration:** Never equate "higher stakes" with gore, murder, or plague. Escalate tension via concrete physical and narrative stakes (patrol timing, rival factions, ticking clocks, reputation, vulnerability, secrets).
3. **No Market Judgment:** Never critique or filter ideas for commercial appeal or taste.
4. **Strict Scene Engine Separation:** Never combine Agro Base Kit and Vanilla Foundry 5e inside the same scene; design clean chapter handoffs between them.

---

## 6. Sub-App Index
1. `01_pass1_strategy_premise.md` — Strategy Checkboxes, Unified Brief Form & Lore-Seeded Premise
2. `02_pass2_linear_story.md` — Linear True Story Draft & Severed Valleys Canon Grounding
3. `03_pass3_flawed_openings.md` — Flawed Opening Premises (3–5 Misunderstandings)
4. `04_pass4_nonlinear_nodes.md` — Non-Linear Story Nodes (Pure Narrative, Zero Mechanics)
5. `05_pass5_scene_routing.md` — Scene Classification & Strict Engine Match (5e vs. Base Kit)
6. `06_pass6_technical_spec.md` — On-Demand Recipe Loading & Technical Scene Specifications
7. `07_pass7_archival_export.md` — Verbatim Markdown Archival Export & Job Completion
