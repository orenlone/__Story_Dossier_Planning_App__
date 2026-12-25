# 06 — Sub-App 6: Technical Scene Spec (Pass 6)

## 1. Purpose
Translate every locked Pass 5 engine assignment and recipe tag into a concrete, story-level mechanical and presentation specification—loading **only** the full technical documentation for the exact tags approved in Pass 5 so the context stays focused and grounded in real capabilities without writing programming code.

---

## 2. Inputs & On-Demand Recipe Loader
1. **Locked Pass 1–5 Outputs:** Full preserved state anchored by Pass 4 Story Nodes and Pass 5 Scene Routing Manifest.
2. **Agro Base Kit Storytelling Brief (`/docs/encounter_strategy/AGRO_BASE_KIT_STORYTELLING_BRIEF.md`):** Enforces the 5 required story-level Base Kit inputs, clean 5e handoff states, and tone guardrails.
3. **On-Demand Full Documentation Loader (Targeted Fetch Only):**
   - Inspects `pass_5.json -> sceneRoutingManifest[].selectedTags[]`.
   - For each approved `Agro Base Kit` tag:
     - `recipe:<id>` → Loads its full entry from `/docs/field_matrix/catalog/components.yaml` PLUS the full YAML specs of its constituent `microElementIds` from `/docs/field_matrix/catalog/micro-elements/*.yaml` (summary, behavior, overlapGuide, foundry notes—stripping bulky TypeScript code blocks to keep prompt focus on story-level design).
     - `powerup:<id>` → Loads its full entry from `/docs/field_matrix/catalog/powerups.yaml`.
     - `me:<id>` → Loads its full YAML from `/docs/field_matrix/catalog/micro-elements/<paddedId>-*.yaml`.
   - For each approved `Vanilla Foundry 5e` tag:
     - Loads the detailed Foundry 5e feature specification from `src/server/data/foundry5eIndex.ts` plus the Orenlone Card format fields from the Encounter Archetypes White Paper.
   - Records the exact list of loaded reference files in `pass_6.json` for transparency and reproducibility.

---

## 3. Scene-Type Specification Formats
Because Base Kit and Foundry 5e scenes are strictly separated, Pass 6 generates the exact schema matching each node's locked `assignedEngine`:

### A. For `Vanilla Foundry 5e` Scenes
- **Read-Aloud / Opening Impression:** Sensory scene opener.
- **The Situation & Hidden Mechanic:** What is truly unfolding beneath the surface belief.
- **Turn-Based RPG Structure:** NPC dialogue/inquiry beats, skill/lore discovery paths (with concrete DCs/saves where appropriate), moral dilemmas, dramatic reveals, handout delivery, and full tactical 5e combat setup (if warranted).
- **Applied Foundry 5e Features:** Exact approved `f5e:*` tags used.
- **Outcomes & Entry/Exit Handoff State:** What enters the scene and concrete state changes (clues, items, reputation, world flags, next node leads) on Success / Failure / Escalation.

### B. For `Agro Base Kit` Scenes (Strict 5-Point Storytelling Brief Spec — No Code)
1. **Scene Role & Reveal Fragment:** What the party believes they are doing vs. the physical truth/clue exposed here.
2. **Connected Areas & Environmental Cues:** 1–3 linked rooms/wings, atmosphere, audio/VFX presentation cues, and 2–3 silent visual/scenery details.
3. **World Catalog NPCs & Physical Roles:** Locked catalog NPCs/creatures present, lore fit, and real-time behavior patterns (patrolling, guarding, avoiding a wing, reacting to noise/distractions).
4. **Objectives, Handouts & Hidden Discovery:** Primary goal matching surface belief, 1–2 discoverable handouts/props, and an optional flanking objective or proximity-revealed secret door holding a sharper piece of the truth.
5. **Outcomes Back to 5e:** Concrete handoff states returning to Foundry 5e for:
   - **Clean Success** (ghosted/unseen)
   - **Messy Success** (alarms raised or clue missed)
   - **Caught / Retreat** (captured, exposed, or forced into a subsequent 5e confrontation—never a dead-end TPK).

---

## 4. UI & Gate Controls
- Displays a collapsible **"Loaded On-Demand Recipes"** summary showing only the specific Field Matrix & Foundry 5e docs loaded for this run.
- Displays one expandable/readable spec card per scene, visually color-coded by engine (`Vanilla Foundry 5e` vs. `Agro Base Kit`), rendering either the Foundry 5e Spec layout or the 5-Point Base Kit Spec layout plus Entry/Exit Handoff badges.
- **Buttons:**
  - **Generate Technical Scene Specs**
  - **Re-roll Specs**
  - **Approve & Lock** (locks `pass_6.json`, updates `job.json` to `currentPass = 7`, unlocks Pass 7)

---

## 5. Structured Output Schema (`pass_6.json`)
```json
{
  "status": "draft | locked",
  "lockedAt": "ISO-8601 | null",
  "loadedRecipeRefs": ["string"],
  "result": {
    "sceneSpecs": [
      {
        "nodeId": "N1",
        "title": "string",
        "assignedEngine": "Vanilla Foundry 5e | Agro Base Kit",
        "appliedTags": ["string"],
        "foundry5eSpec": {
          "readAloud": "string",
          "situation": "string",
          "dialogueAndInquiryBeats": ["string"],
          "skillChecksAndHazards": ["string"],
          "handoutDelivery": ["string"],
          "tacticalCombatSetup": "string | null",
          "outcomes": { "success": "string", "failure": "string" }
        },
        "baseKitSpec": {
          "sceneRoleAndRevealFragment": "string",
          "connectedAreasAndEnvCues": {
            "areas": ["string"],
            "atmosphereAndAudioVfx": "string",
            "silentVisualCues": ["string"]
          },
          "catalogNpcsAndPhysicalRoles": [
            { "name": "string", "loreFit": "string", "realtimePattern": "string" }
          ],
          "objectivesHandoutsAndHiddenDiscovery": {
            "primaryGoal": "string",
            "handouts": ["string"],
            "flankingOrSecretDiscovery": "string"
          },
          "outcomesBackTo5e": {
            "cleanSuccess": "string",
            "messySuccess": "string",
            "caughtOrRetreat": "string"
          }
        },
        "entryState": "string",
        "exitHandoffState": "string"
      }
    ]
  }
}
```
*(Each `sceneSpec` populates `foundry5eSpec` when `assignedEngine === "Vanilla Foundry 5e"` OR `baseKitSpec` when `assignedEngine === "Agro Base Kit"`—never both.)*

---

## 6. API Endpoints
- `POST /api/jobs/:jobId/pass/6/generate` — Body: `{ mode: "generate" | "reroll" }`.
- `POST /api/jobs/:jobId/pass/6/lock` — Locks Pass 6 and advances `job.json` to Pass 7.
