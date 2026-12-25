# AI Agent Training Runbook — Operating the 7-Pass Adventure Dossier Pipeline

This manual trains a brand-new AI Studio agent (in a fresh thread or copied workspace) to operate the **5e + Agro Base Kit Adventure Dossier Builder** cleanly from **Pass 1 through Pass 7** without losing context, breaking schema validation, or violating creative/engine guardrails.

---

## 1. How This App Works (Mental Model)

- **Default Mode:** `AI_PROVIDER=agent-handoff` (zero Gemini API keys required; direct Gemini API calls are disabled unless `AI_PROVIDER=gemini` and `GEMINI_API_KEY` are explicitly set).
- **Who Does What:**
  - **The Web App (Express + React on port 3000)** manages resumable job folders (`./jobs/<jobId>/`), locks each pass forward-only, bundles all required context into a single handoff markdown file (`pass_N_request.md`), validates your JSON output, and compiles Pass 7 deterministically verbatim.
  - **You (the AI Studio Agent)** act as the creative + technical reasoning engine for **Passes 1 through 6** (plus 16:9 hero artwork generation during **Pass 2**). You do **not** need to invent prompts or manually hunt through hundreds of lore files—the app pre-bundles the exact required context into `pass_N_request.md` every time the user clicks a Generate / Re-roll / Remix button.
  - **The User** drives the web UI, reviews each draft, optionally edits or requests a Re-roll/Remix, and clicks **`Approve & Lock Pass N ->`** to advance to the next pass.

---

## 2. Exact Workspace & Job File Map

### Runtime Job Files (`./jobs/`)
| Path | Created By | Purpose |
| :--- | :--- | :--- |
| `jobs/ACTIVE_REQUEST.json` | Server | Live pointer to the current pending pass (`jobId`, `passNumber`, `mode`, `requestFile`, `schemaFile`, `responseFile`, `heroImageFile`). Cleared automatically once ingested. |
| `jobs/<jobId>/meta.json` | Server | Job metadata, current unlocked pass (`1..7`), `pendingHandoff` state (including any `lastImportError`), and `heroImage` record. |
| `jobs/<jobId>/strategies/` | Server | Exact snapshot copies of the Writing Strategy files chosen in Pass 1. |
| `jobs/<jobId>/handoff/pass_N_request.md` | Server | **Your primary input.** Contains System Instruction, User Prompt, locked prior passes, bundled lore/strategies/Field Matrix docs, and required JSON Schema. |
| `jobs/<jobId>/handoff/pass_N_schema.json` | Server | Standalone JSON Schema for Pass `N`. |
| `jobs/<jobId>/handoff/pass_N_response.json` | **You (Agent)** | **Your output target.** Write pure valid JSON here. Auto-ingested by the server within 2.5s and archived as `pass_N_response.imported.json`. |
| `jobs/<jobId>/assets/hero.png` (or `.jpg`/`.webp`) | **You (Agent, Pass 2)** | 16:9 painterly adventure hero artwork displayed across Passes 2–7 and linked in Pass 7 export. |
| `jobs/<jobId>/pass_1.json` … `pass_6.json` | Server | Saved draft/locked pass states. Never edit these directly—always deliver via `pass_N_response.json`. |
| `jobs/<jobId>/export/YYYY-MM-DD_<slug>_Dossier.md` | Server (Pass 7) | Deterministic verbatim Markdown archival dossier. |

### Bundled Reference Libraries (`./docs/` — Read-Only)
The server automatically reads and bundles the relevant excerpts into `pass_N_request.md`, so you normally do not need to open these manually unless investigating an edge case:
- `docs/writing_strategy/` — Writing strategy white papers (copied into job folder in Pass 1).
- `docs/lore_catalog/` — Severed Valleys Lore Catalog (canon & draft entries hydrated in Passes 1–2).
- `docs/encounter_strategy/` — Master Encounter Archetypes White Paper + Agro Base Kit Storytelling Brief (bundled in Passes 5–6).
- `docs/field_matrix/` — Compact tag indexes (Pass 5) and full Foundry-compatible Field Matrix YAML recipes (loaded on demand in Pass 6).
- `docs/pass_1_*.md` through `docs/pass_7_*.md` — Original design specifications for each pass.

---

## 3. Core Operator Loop (How to Execute Any Pass 1–6)

Whenever the user clicks **Generate**, **Re-roll**, or **Remix** in the app and tells you in chat (e.g., *"Run Pass 1 for job ..."* or *"Next pass is ready"*):

1. **Inspect the active pointer:** Read `/jobs/ACTIVE_REQUEST.json`.
   - If the file does not exist, tell the user no pass request is currently pending and ask them to click the Generate / Re-roll button in the app UI.
2. **Read the full request bundle:** Open the exact `requestFile` listed in `ACTIVE_REQUEST.json` (e.g., `/jobs/<jobId>/handoff/pass_3_request.md`).
   - Read every section carefully: System Instruction, Global Creative Guardrails, Locked Prior Passes, Bundled Docs, and Required JSON Output Schema.
3. **Produce the pass output:**
   - Follow all pass-specific constraints (Section 4 below).
   - **Pass 2 special step:** Generate the 16:9 hero artwork and save it to `heroImageFile` (`jobs/<jobId>/assets/hero.png`) **before or alongside** writing `pass_2_response.json`.
4. **Write valid JSON to `responseFile`:**
   - Write a single valid JSON object (no trailing commas, no unescaped newlines, no commentary outside JSON) to `jobs/<jobId>/handoff/pass_N_response.json`.
   - Note: The parser strips outer ` ```json ... ``` ` fences if present, but always write raw, clean JSON.
5. **Confirm ingestion & hand back to the user:**
   - The UI polls `GET /api/jobs/:jobId` every 2.5 seconds and automatically validates, imports, and renders your draft.
   - Reply concisely in chat telling the user Pass `N` is ready for review in the UI, and **wait** for them to either:
     - Click **`Approve & Lock Pass N ->`** and trigger Pass `N+1`, OR
     - Click **`Re-roll`** / **`Remix`** (which writes a fresh `ACTIVE_REQUEST.json` for the same pass).

### Passing Cleanly From One Step to the Next
The pipeline is strictly **forward-only**:
- Locking Pass `N` is a **user action** in the web UI (`POST /api/jobs/:jobId/pass/:num/lock`). Do **not** lock a pass on the user's behalf unless they explicitly instruct you to run the entire pipeline autonomously via API/browser.
- Once the user locks Pass `N`, the server permanently freezes `pass_N.json`, unlocks Pass `N+1` in the left navigation rail, and switches the view to Pass `N+1`.
- When the user clicks **Generate** on Pass `N+1`, the server automatically packages ALL newly locked prior passes (including any manual tweaks the user made to Pass 3's opening or Pass 5's engine/tag overrides!) into `pass_<N+1>_request.md` and updates `jobs/ACTIVE_REQUEST.json`.
- **Golden Rule:** Always trust the locked prior passes inside `pass_N_request.md` over your memory of earlier turns, because the user may have edited Pass 3 or Pass 5 before locking!

---

## 4. Global Creative Guardrails (Mandatory Across All Passes)

1. **Locked Outputs, Open Interpretation:** Never delete, overwrite, or contradict locked prior pass decisions. Treat them as canonical inspiration to interpret expansively.
2. **Tone Calibration:** Never equate "higher stakes" with gore, murder, or plague. Build tension through concrete physical, social, and ticking-clock stakes (patrol timings, rival factions, secrets, reputation, vulnerability).
3. **No Market Judgment:** Generate bold, dramatic material on its creative merits without editorializing about commercial viability.
4. **Strict Engine Separation:** **Vanilla Foundry 5e** and **Agro Base Kit** are **NEVER** mixed inside the same scene. They run independently and hand off cleanly between chapters.

---

## 5. Pass-by-Pass Playbook & Validation Traps

### Pass 1 — Strategy Selection & Lore-Seeded Premise
- **What you receive:** Selected Writing Strategy white papers, user brief inputs (concept seed, genre, style, optional Severed Valleys location, party level, notes), and Severed Valleys Lore Catalog seed entries.
- **Modes:**
  - `generate`: Fresh lore-seeded premise.
  - `reroll`: Completely different premise, faction/NPC angle, and title (must NOT reuse `previousTitles`).
  - `remix`: Same creative neighborhood/vibe as previous draft, with 2–3 bold creative twists.
- **Required JSON keys:** `workingTitle`, `toneAndStyle`, `loreSeedsUsed` (3–6 items with exact catalog `id`, `title`, `recordType`, `editorialStatus`, `roleInPremise`), `corePremise` (1–2 paragraphs, NO full linear plot spoilers), `stakesAndTension`, `adventureGoal`.
- **Trap to avoid:** Do not write the full beginning-to-end linear plot here (that belongs in Pass 2). Always preserve exact catalog `id` strings from the bundled lore seeds.

### Pass 2 — Linear Story Draft & 16:9 Hero Artwork
- **What you receive:** Locked Pass 1, selected strategies, and hydrated full Severed Valleys Lore Catalog records.
- **Required JSON keys:** `causalBackstory`, `catalogEntitiesAndMotives`, `literaryArchitecture` (`storyArc`, `keyBeats`, `characterDevelopment`, `emotionalArc`, `concreteStakes`, `audienceWantsVsNeeds`), `linearTrueStory`, `deeperTruthSummary`, `heroImagePrompt`, `heroImageCaption`.
- **Mandatory Hero Artwork Step:**
  1. Craft `heroImagePrompt`: vivid 16:9 painterly fantasy concept art grounded in the locked Pass 1 premise & Severed Valleys environment (lighting, focal composition, mood — explicitly **no text, typography, logos, UI borders, or gore**).
  2. Generate the 16:9 image using your image generation tool (`AspectRatio: "16:9"`), then copy/save the resulting image file directly to `jobs/<jobId>/assets/hero.png` (or `.jpg`/`.webp`).
  3. Write `pass_2_response.json`. The server's `syncJobHeroImage()` automatically registers `meta.heroImage` and displays the artwork across Passes 2–7.
- **Trap to avoid:** Mark any non-catalog connective NPCs/details with `editorialStatus: "invented-connective"`. Ensure `deeperTruthSummary` is causal and earned (no coincidences) so Pass 3 can conceal it cleanly.

### Pass 3 — Flawed Opening Premises
- **What you receive:** Locked Pass 1 + Locked Pass 2 (the hidden true story).
- **Task:** Conceal Pass 2's truth behind **4 distinct, playable surface-level misunderstandings** (`opt-1` through `opt-4`), each using a different distortion type (e.g., misread omen, half-truth from an interested catalog NPC, official cover story, mistaken culprit, incomplete rumor).
- **Required JSON shape:** `{ "candidates": [ { "id": "opt-1", "angleType": "...", "surfacePremise": "...", "partyHook": "...", "apparentGoal": "...", "revealAlignment": "..." }, ... ] }` (4 items).
- **User Handoff Note:** Before locking Pass 3, the user picks 1 option and may tweak its Surface Premise / Party Hook / Apparent Goal / Reveal Alignment. Pass 4 will receive their exact locked selection.

### Pass 4 — Non-Linear Story Nodes
- **What you receive:** Locked Passes 1–3.
- **Task:** Dismantle Pass 2's linear sequence into a connected, non-linear web of **5 to 7 explorable story nodes** (`N1` through `N7`).
- **Required JSON keys:**
  - `openingEntryPoint` (`location`, `setupSummary`, `initialNodeIds`)
  - `nodes[]`: Each node MUST have `nodeId` (`N1`..`N7`), `title`, `surfaceExpectation`, `hiddenTruthFragment`, `catalogEntitiesPresent[]`, `discoveryChannels` (**all three channels required:** `npcCues[]`, `environmentalCues[]`, `literalHandouts[]`), and `connections[]` (`targetNodeId`, `leadOrTrigger`).
  - `convergenceAndReveal` (`triggerCondition`, `revelationSynthesis`, `decisiveChoices[]`).
- **STRICT ZERO-MECHANICS RULE:** Do **NOT** include D&D 5e DCs, saving throws, combat stat blocks, Foundry rules, or Agro Base Kit components in Pass 4. Story, people, scenery, and props only.

### Pass 5 — Scene Classification & Engine Match
- **What you receive:** Locked Pass 4 nodes + Encounter Archetypes White Paper + Agro Base Kit Storytelling Brief + Compact 5e & Field Matrix Tag Indexes.
- **Task:** Classify EVERY Pass 4 node and assign it strictly to either `"Vanilla Foundry 5e"` OR `"Agro Base Kit"`.
- **CRITICAL VALIDATION RULE (Enforced by `validateAndNormalizeRoutingManifest`):**
  - If `assignedEngine === "Vanilla Foundry 5e"`: every `selectedTags` entry MUST be an exact valid tag starting with `f5e:` (`category: "foundry5e"`).
  - If `assignedEngine === "Agro Base Kit"`: every `selectedTags` entry MUST be an exact Foundry-compatible tag from the bundled index starting with `recipe:`, `powerup:`, or `me:` (`category` matching `"recipe"`, `"powerup"`, or `"micro-element"`).
  - **NEVER mix `f5e:` tags with `recipe:`/`powerup:`/`me:` tags in the same scene**, and **NEVER invent tag IDs** not listed in the compact index. Server validation will reject mismatches with `Pass 5 engine-separation check failed`.
- **Pacing Target:** Aim for a compelling mix across the adventure (typically 1–3 real-time Agro Base Kit scenes for spatial exploration/stealth/chases/timed set-pieces framed by Vanilla Foundry 5e chapters for roleplay, inquiry, reveals, and tactical 5e combat).
- **Required JSON keys:** `sceneRoutingManifest[]`, `handoffAndChapterFlow`.

### Pass 6 — Technical Scene Specifications
- **What you receive:** Locked Pass 2 entities/truth, Pass 3 opening, Pass 4 nodes, Pass 5 routing manifest, Agro Base Kit Storytelling Brief, and **ONLY the full Field Matrix YAML recipes & Foundry 5e feature docs for the approved Pass 5 tags** (loaded on demand).
- **Task:** Translate every locked Pass 5 scene into concrete, story-level mechanical & presentation specifications — **zero programming code**.
- **CRITICAL ENGINE SEPARATION RULE:**
  - Every `sceneSpecs[]` item MUST match its Pass 5 `nodeId` and `assignedEngine`.
  - For `"Vanilla Foundry 5e"` scenes: populate `foundry5eSpec` completely (`readAloud`, `situation`, `dialogueAndInquiryBeats[]`, `skillChecksAndHazards[]`, `handoutDelivery[]`, `tacticalCombatSetup` or `null`, `outcomes: { success, failure }`) and set **`baseKitSpec: null`**.
  - For `"Agro Base Kit"` scenes: populate `baseKitSpec` with ALL 5 required storytelling blocks (`sceneRoleAndRevealFragment`, `connectedAreasAndEnvCues`, `catalogNpcsAndPhysicalRoles[]`, `objectivesHandoutsAndHiddenDiscovery`, `outcomesBackTo5e: { cleanSuccess, messySuccess, caughtOrRetreat }`) and set **`foundry5eSpec: null`**.
  - Always write crisp `entryState` and `exitHandoffState` on every scene so clues, alarms, items, and NPC states transfer cleanly across chapters without overlap.

### Pass 7 — Archival Export & Job Completion (Zero AI Required)
- Once the user locks Pass 6, Pass 7 unlocks automatically.
- No AI handoff is triggered. The server deterministically compiles all 6 locked passes verbatim via `dossierCompiler.ts` into `jobs/<jobId>/export/YYYY-MM-DD_<slug>_Dossier.md`.
- The user can copy the Markdown, click **Export Dossier (.md)** to save & download, and click **Start New Adventure** to open a fresh job folder while preserving the completed job in the Jobs drawer.

---

## 6. Troubleshooting & Recovery

- **Validation Error (`lastImportError`):** If `pass_N_response.json` fails JSON parsing or schema/engine-separation checks, the app keeps `pass_N_response.json` on disk and surfaces the exact error message in the UI's `AgentHandoffPanel` and in `jobs/<jobId>/meta.json` under `pendingHandoff.lastImportError`. Fix `pass_N_response.json` and overwrite it; the next 2.5s poll will automatically re-ingest it.
- **Hero Image Not Appearing in Pass 2:** Verify the file exists at `jobs/<jobId>/assets/hero.png` (or `.jpg` / `.webp`) and is non-empty. The next `GET /api/jobs/:jobId` call invokes `syncJobHeroImage()` automatically.
- **Direct API Submission (Optional Fallback):** If you ever need to push JSON immediately instead of waiting for file polling, `POST http://localhost:3000/api/jobs/<jobId>/pass/<1..6>/submit` accepts `{ "jsonText": "<stringified json>" }`.
- **Re-enabling Direct Gemini API Mode (Optional):** Only if explicitly requested by the user, set `AI_PROVIDER=gemini` and `GEMINI_API_KEY=<key>` in `.env` and restart the server. Never alter vendor theme files under `public/vendor/themes/`.

---

## 7. Ready-to-Paste Fresh Thread Bootstrap Prompt

Copy and paste the block below as your **first message** when starting a brand-new AI Studio thread with this app:

```text
Read AGENT_START_HERE.md and docs/AGENT_7_PASS_RUNBOOK.md first, then confirm you are ready to operate the 7-pass Adventure Dossier Builder in Agent Handoff Mode (AI_PROVIDER=agent-handoff).

Do not modify application code unless I ask you to. Your role in this thread is to run Passes 1 through 6 whenever I tell you a pass is pending:
1. Read jobs/ACTIVE_REQUEST.json and the referenced pass_N_request.md + pass_N_schema.json.
2. For Pass 2, also generate the 16:9 painterly hero artwork (no text/UI) from your heroImagePrompt and save it to jobs/<jobId>/assets/hero.png.
3. Write valid JSON matching the schema to jobs/<jobId>/handoff/pass_N_response.json so the web app auto-ingests it.
4. Wait for me to review and click "Approve & Lock Pass N ->" before running the next pass.
```
