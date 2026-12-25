# 04 — Sub-App 4: Non-Linear Story Nodes (Pass 4)

## 1. Purpose
Scrap the fixed chronological plot of Pass 2 and fracture the hidden truth into an **open, connected web of non-linear story nodes** that players can explore in multiple orders. This pass is strictly **story-driven and mechanics-free**—no D&D 5e DCs, no stat blocks, and no Agro Base Kit technical assignments yet.

---

## 2. Inputs & Data Sources
- **Locked Pass 1 Output (`pass_1.json`)**
- **Locked Pass 2 Output (`pass_2.json`)**
- **Locked Pass 3 Output (`pass_3.json`)** — specifically the locked `selectedOpening` (Surface Premise, Party Hook, Apparent Goal, Reveal Alignment).

---

## 3. LLM Processing Rules
1. **Dismantle Linearity:** Replace fixed Act 1→2→3 sequencing with an interconnected scenario web (typically 5–8 nodes) with multiple viable investigative/action paths.
2. **Distribute Truth Fragments Across 3 Discovery Channels** (every node must supply all three where natural, contradicting or reframing the Pass 3 opening):
   - **NPC Cues:** Dialogue, evasions, behaviors, or visible motives of locked Severed Valleys catalog NPCs.
   - **Environmental Cues:** 2–3 concrete physical/visual scenery details communicating backstory silently without exposition.
   - **Literal Handouts:** Tangible in-world props (letters, ledgers, signets, maps, receipts, manifests) players can physically hold/read.
3. **Explicit Node Connectivity:** Every node receives a stable `nodeId` (e.g., `N1`, `N2`...) and explicit links (`connections[]`) naming target `nodeId`s plus the clue/lead/consequence connecting them.
4. **Zero Mechanics Rule:** Explicitly forbid 5e skill check DCs, monster stat blocks, initiative rules, Foundry macros, or Agro Base Kit recipes in this pass.
5. **Preserve Locked Decisions:** Keep every canonical entity, motive, and stake from Passes 1–3 intact while expanding creatively.

---

## 4. UI & Gate Controls
- **Opening Entry Point Banner:** Where the party starts under the Pass 3 misunderstanding and which initial Node IDs they can pursue immediately.
- **Interactive Node Web View:**
  - Visual node map / connection badges showing `nodeId` links (`N1 → N2, N4`) so the user can inspect non-linear connectivity at a glance.
  - Structured Node Cards listing: Surface Belief vs. Hidden Truth Fragment, Catalog NPCs Present, NPC Cues, Environmental Cues, Literal Handouts, and Outgoing Connections.
- **Convergence & Reveal Trigger Panel:** How fragments gathered along any viable path bring Pass 2's True Story into focus and force a decisive choice.
- **Buttons:**
  - **Generate Story Web**
  - **Re-roll**
  - **Approve & Lock** (explicit human gate; locks `pass_4.json` and unlocks Pass 5)

---

## 5. Structured Output Schema (`pass_4.json`)
```json
{
  "status": "draft | locked",
  "lockedAt": "ISO-8601 | null",
  "result": {
    "openingEntryPoint": {
      "location": "string",
      "setupSummary": "string",
      "initialNodeIds": ["N1", "N2"]
    },
    "nodes": [
      {
        "nodeId": "N1",
        "title": "string",
        "surfaceExpectation": "string",
        "hiddenTruthFragment": "string",
        "catalogEntitiesPresent": [
          { "catalogId": "string", "name": "string", "behaviorSignal": "string" }
        ],
        "discoveryChannels": {
          "npcCues": ["string"],
          "environmentalCues": ["string"],
          "literalHandouts": [
            { "title": "string", "description": "string" }
          ]
        },
        "connections": [
          { "targetNodeId": "N2", "leadOrTrigger": "string" }
        ]
      }
    ],
    "convergenceAndReveal": {
      "triggerCondition": "string",
      "revelationSynthesis": "string",
      "decisiveChoices": ["string"]
    }
  }
}
```

---

## 6. API Endpoints
- `POST /api/jobs/:jobId/pass/4/generate` — Body: `{ mode: "generate" | "reroll" }`.
- `POST /api/jobs/:jobId/pass/4/lock` — Locks Pass 4 and advances `job.json` to Pass 5.
