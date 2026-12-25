# 05 — Sub-App 5: Scene Classification & Engine Match (Pass 5)

## 1. Purpose
Classify every locked Pass 4 Story Node using the Orenlone Encounter Archetypes taxonomy and route each scene strictly to **either** `Vanilla Foundry 5e` **or** `Agro Base Kit`—never mixing both in the same scene—while selecting exact compact capability/recipe tags that will trigger targeted, on-demand documentation loading in Pass 6.

---

## 2. Inputs & Data Sources
1. **Locked Pass 1–4 Outputs** (primary focus: Pass 4 `nodes[]`, `openingEntryPoint`, `convergenceAndReveal`).
2. **Pass 5 Encounter Strategy Docs (`/docs/encounter_strategy/`):**
   - `WHITE PAPER_ ENCOUNTER ARCHETYPES & GENERATION - v3.md` — The 9 Master Encounter Archetypes (*Puzzle/Hazard, Recovery/Dungeon, Defense, Social, Hazard/Environmental, Crime/Urban, Stealth, Salvage, Combat*) and authoring rules.
   - `AGRO_BASE_KIT_STORYTELLING_BRIEF.md` — Two-engine storytelling comparison, misunderstanding→reveal loop, clean handoff rules, and tone guardrails.
3. **Compact Agro Base Kit Capability Index (Derived from `/docs/field_matrix/`):**
   - Built automatically from `search-index.json`, `catalog/components.yaml`, `catalog/powerups.yaml`, and `catalog/basekit-manifest.yaml`.
   - **Automatic Compatibility Filtering:** Excludes the 10 `notCompatibleWithFoundryIds` (`[26,30,31,34,35,55,61,63,64,65]`) and 3 `supersededIds` (`[37,38,39]`) from `basekit-manifest.yaml` so the LLM only ever selects valid, Foundry-compatible Base Kit tags:
     - `recipe:<id>` (15 composite recipes, e.g., `recipe:hearing-guards`, `recipe:footsteps-around-corners`)
     - `powerup:<id>` (6 drop-in powerups, e.g., `powerup:pu-fear-scroll`, `powerup:pu-light-suck`)
     - `me:<id>` (108 Foundry-compatible micro-elements, compact ID + plain name + technicalName only)
4. **Compact Vanilla Foundry 5e Capability Index (Built-In Server Module):**
   - Standard Foundry VTT dnd5e capabilities curated cleanly (e.g., `f5e:social-inquiry`, `f5e:journal-handout`, `f5e:skill-challenge`, `f5e:tactical-combat`, `f5e:dynamic-lighting-exploration`, `f5e:moral-dilemma`, `f5e:ambient-audio-reveal`, `f5e:hazard-saves`).

---

## 3. Strict Routing & Guardrail Rules
- **Absolute Scene Separation:** Each Pass 4 `nodeId` MUST be assigned **one** engine: `"Vanilla Foundry 5e"` OR `"Agro Base Kit"`. They are incompatible inside the same scene and must NEVER be mixed.
  - **Vanilla Foundry 5e:** Opening premise, deliberate roleplay, NPC social/inquiry, ethical dilemmas, lore reveals, full tactical 5e combat, climactic confrontations.
  - **Agro Base Kit:** Fast real-time spatial exploration across multi-room wings, stealth/infiltrations, chases/escapes, timed defenses, active environmental puzzles, dramatic audio/VFX build-up, or cut scenes.
- **Tags Only (No Full Specs Yet):** Pass 5 outputs exact validated index tags only—deferring full technical specifications to Pass 6 to avoid context overload.
- **Server-Side Tag Validation:** After LLM output, the server verifies every selected tag exists in either the Foundry 5e Index (for 5e scenes) or the Foundry-compatible Field Matrix Index (for Base Kit scenes) and rejects cross-engine tag bleed.

---

## 4. UI & Gate Controls
- **Scene Routing Table / Card Grid:** One card per Pass 4 node showing:
  - `nodeId` & Title
  - Encounter Archetype classification (from the 9 Master Archetypes)
  - Clear Engine Assignment badge (**Vanilla Foundry 5e** vs. **Agro Base Kit**)
  - Routing Rationale
  - Selected Capability / Field Matrix Recipe Tags (with hover tooltips showing plain-English names)
- **Inline Human Override (Before Lock):** While Pass 5 is active, the user can flip a scene's assigned engine or add/remove tags from the matching engine's index picker without losing the rest of the manifest.
- **Handoff & Chapter Flow Summary:** Visual sequence confirming clean chapter transitions with zero scene overlap.
- **Buttons:**
  - **Classify & Route Scenes**
  - **Re-roll Routing**
  - **Approve & Lock** (locks `pass_5.json` and unlocks Pass 6)

---

## 5. Structured Output Schema (`pass_5.json`)
```json
{
  "status": "draft | locked",
  "lockedAt": "ISO-8601 | null",
  "result": {
    "sceneRoutingManifest": [
      {
        "nodeId": "N1",
        "title": "string",
        "encounterArchetype": "Social | Stealth | Puzzle/Hazard | Defense | Recovery/Dungeon | Hazard/Environmental | Crime/Urban | Salvage | Combat",
        "assignedEngine": "Vanilla Foundry 5e | Agro Base Kit",
        "routingRationale": "string",
        "selectedTags": [
          { "tagId": "recipe:hearing-guards", "label": "Sneak past hearing guards", "category": "recipe | powerup | micro-element | foundry5e" }
        ]
      }
    ],
    "handoffAndChapterFlow": "string"
  }
}
```

---

## 6. API Endpoints
- `GET /api/references/pass5` — Returns compact Foundry 5e Index + filtered Field Matrix tag list (for UI tag picker overrides).
- `POST /api/jobs/:jobId/pass/5/generate` — Body: `{ mode: "generate" | "reroll" }`.
- `POST /api/jobs/:jobId/pass/5/lock` — Body: `{ editedManifest? }`. Validates zero cross-engine tag mixing, locks Pass 5, and advances `job.json` to Pass 6.
