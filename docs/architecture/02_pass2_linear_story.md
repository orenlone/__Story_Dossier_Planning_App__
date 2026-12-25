# 02 — Sub-App 2: Linear Story Draft (Pass 2)

## 1. Purpose
Develop the locked Pass 1 premise into a complete, internally consistent **linear true story**—the underlying hidden reality of the adventure (motives, causal history, literary & emotional arc, and Severed Valleys canon entities). Even though this linear structure will be dismantled in Pass 4, establishing a solid true narrative first gives downstream non-linear discovery real weight and coherence.

---

## 2. Inputs & Data Sources
1. **Locked Pass 1 Output (`pass_1.json`):** Treated as canonical inspiration (never deleted or omitted).
2. **Copied Writing Strategy Docs (`jobs/<jobId>/strategies/*`):** Full extracted text of every strategy doc locked in Pass 1.
3. **Two-Step Severed Valleys Lore Retrieval (All `canon` + `draft` records):**
   - **Step A (Index Match):** Server scans `canon-index.yaml` and `location-index.yaml` using Pass 1's `loreSeedsUsed`, selected `locationId` (plus its ancestor/child/connected locations), and premise keywords to gather relevant NPCs, creatures, factions, items, stories, and relationships.
   - **Step B (Full YAML Hydration):** Server reads the full YAML files from `/docs/lore_catalog/catalog/` for matched entities and their linked `relationships/*.yaml` (capped neatly within token budget so prompts stay sharp and grounded), following `/docs/lore_catalog/docs/guides/AGENT_CANON_CHECKLIST.md`.
   - Any invented connective detail not in the catalog is explicitly distinguished from canonical catalog records.

---

## 3. LLM Processing Rules
- Execute the structural and analytical craft of the selected Writing Strategy doc(s) without compressing or skipping steps.
- Build deliberate literary architecture: character development, story arc, key beats, emotional arc, concrete stakes, and audience wants vs. needs.
- Ground all major people (NPCs), monsters/creatures, factions, and locations in real Severed Valleys Lore Catalog records chosen for genuine story fit.
- Establish a causal **deeper truth** capable of supporting an earned reveal later—no reliance on coincidence or disconnected twists.
- Enforce **Tone Calibration:** Raise stakes through vulnerability, ticking clocks, secrets, faction pressure, and reputation—never default to grimdark gore, murder, or plague.

---

## 4. UI & Gate Controls
- Displays a collapsible read-only summary strip of Locked Pass 1.
- Main workspace displays the generated Pass 2 dossier in clearly separated sections:
  1. **Causal Backstory**
  2. **Catalog Entities & Motives** (structured cards showing Catalog ID, Type, `canon`/`draft` badge, Lore Role, and Story Motive)
  3. **Literary & Emotional Architecture** (Arc, Beats, Wants vs. Needs, Concrete Stakes)
  4. **The Linear True Story** (clean readable prose narrative)
- **Buttons:**
  - **Generate True Story** (initial trigger on entering Pass 2)
  - **Re-roll** (fresh linear interpretation of Locked Pass 1)
  - **Approve & Lock** (locks `pass_2.json`, advances `job.json` to Pass 3, unlocks Pass 3)
- Forward-only rule: no button to return to or modify Pass 1.

---

## 5. Structured Output Schema (`pass_2.json`)
```json
{
  "status": "draft | locked",
  "lockedAt": "ISO-8601 | null",
  "loreContextIds": ["string"],
  "result": {
    "causalBackstory": "string",
    "catalogEntitiesAndMotives": [
      {
        "catalogId": "string",
        "name": "string",
        "entityType": "npc | creature | faction | location | item | deity",
        "editorialStatus": "canon | draft | invented-connective",
        "canonicalRole": "string",
        "storyMotive": "string"
      }
    ],
    "literaryArchitecture": {
      "storyArc": "string",
      "keyBeats": ["string"],
      "characterDevelopment": "string",
      "emotionalArc": "string",
      "concreteStakes": "string",
      "audienceWantsVsNeeds": "string"
    },
    "linearTrueStory": "string",
    "deeperTruthSummary": "string"
  }
}
```

---

## 6. API Endpoints
- `POST /api/jobs/:jobId/pass/2/generate` — Body: `{ mode: "generate" | "reroll" }`.
- `POST /api/jobs/:jobId/pass/2/lock` — Locks Pass 2 and advances `job.json` to Pass 3.
